"""Fragment burst ingress, ordering, and checksum validation."""

from __future__ import annotations

import base64
import hashlib
import json
import threading
from dataclasses import dataclass
from typing import Any

from backend.fragrelay import db
from backend.fragrelay.burst import bitmap, receipts, window
from backend.fragrelay.mesh import sessions as mesh_sessions
from backend.fragrelay.relay import promoter

#: Per-session serialization for the ingest write path. The ASGI app runs a
#: single uvicorn worker with sync endpoints in a thread pool; this lock makes
#: concurrent feeds to the same session (notably the cut12 dual-gateway
#: contention race) serialize the wrap decision and the promotion check.
_SESSION_LOCKS: dict[str, threading.Lock] = {}
_SESSION_LOCKS_GUARD = threading.Lock()


def _session_lock(session_key: str) -> threading.Lock:
    with _SESSION_LOCKS_GUARD:
        lock = _SESSION_LOCKS.get(session_key)
        if lock is None:
            lock = threading.Lock()
            _SESSION_LOCKS[session_key] = lock
        return lock


@dataclass
class FragmentPacket:
    session_key: str
    seq_no: int
    total: int
    payload_b64: str
    checksum_hex: str
    gateway_code: str
    version_tag: str

    def payload_bytes(self) -> bytes:
        return base64.b64decode(self.payload_b64.encode())

    def computed_checksum(self) -> str:
        h = hashlib.sha256()
        h.update(str(self.seq_no).encode())
        h.update(self.payload_bytes())
        return h.hexdigest()

    def payload_len_safe(self) -> int:
        return len(self.payload_bytes())


def _version_row(conn, tag: str):
    return db.fetch_one(conn, "SELECT * FROM protocol_versions WHERE version_tag=?", (tag,))


def ingest_fragment(packet: FragmentPacket) -> dict[str, Any]:
    """Mainline fragment ingest with wrap guard, bitmap update and promotion.

    Selected on-duty policy for fragrelay-01 (**甲路径**, fixed): a
    sequence-number wrap back to zero is a rejected ingress event carrying a
    durable receipt. The reassembly window left edge freezes, the formal
    message book gains no row, and the bitmap/preview never absorb the wrapped
    fragment. Concurrent feeds to one session are serialized.
    """
    with _session_lock(packet.session_key):
        return _ingest_fragment_locked(packet)


def _wrap_rejection_response(
    *,
    packet: FragmentPacket,
    conn: sqlite3.Connection,
    session_id: int,
    modulus: int,
    win_before: dict[str, Any],
    classification: str,
    counts_before: dict[str, int],
) -> dict[str, Any]:
    """Persist the wrap rejection receipt + journal and build the receipt body."""
    left_before = int(win_before.get("window_left") or 0)
    win_after = window.note_wrap_detected(conn, session_id, packet.seq_no)
    counts_after = window.book_counts(conn, session_id)
    receipt = receipts.record_receipt(
        conn,
        session_key=packet.session_key,
        session_id=session_id,
        seq_no=packet.seq_no,
        total=packet.total,
        gateway_code=packet.gateway_code,
        version_tag=packet.version_tag,
        outcome=receipts.OUTCOME_WRAP_REJECTED,
        decision="reject_wrap_freeze_window",
        wrap_detected=True,
        wrap_modulus=modulus,
        window_left_before=left_before,
        window_left_after=int(win_after.get("window_left") or 0),
        formal_count_before=counts_before["book_rows_total"],
        formal_count_after=counts_after["book_rows_total"],
        detail={
            "policy": "jia_reject_wrap_freeze_window",
            "classification": classification,
            "high_wire": win_before.get("high_wire"),
            "window_left_label": (
                f"第{int(win_before.get('anchor_cycle') or 0)}圈·"
                f"线序{int(win_before.get('anchor_seq') or 0)}·模数{modulus}"
            ),
            "rule": "序号绕回零不是新的一窗；窗沿停住，册子零增",
        },
    )
    db.journal_event(
        conn,
        session_id,
        "wrap_rejected",
        {
            "seq_no": packet.seq_no,
            "modulus": modulus,
            "classification": classification,
            "receipt_no": receipt["receipt_no"],
            "window_left_before": left_before,
            "window_left_after": int(win_after.get("window_left") or 0),
            "formal_book_before": counts_before["book_rows_total"],
            "formal_book_after": counts_after["book_rows_total"],
            "gateway_code": packet.gateway_code,
        },
    )
    preview = rebuild_preview(conn, session_id)
    snap = bitmap.snapshot(conn, session_id)
    wsnap = window.state_snapshot(conn, session_id)
    return {
        "status": receipts.OUTCOME_WRAP_REJECTED,
        "accepted": False,
        "decision": "reject_wrap_freeze_window",
        "policy": "jia_reject_wrap_freeze_window",
        "receipt_no": receipt["receipt_no"],
        "receipt": receipt,
        "session_id": session_id,
        "session_key": packet.session_key,
        "wrap": {
            "detected": True,
            "modulus": modulus,
            "classification": classification,
            "seq_no": packet.seq_no,
            "window_left_before": left_before,
            "window_left_after": int(win_after.get("window_left") or 0),
            "formal_count_before": counts_before["book_rows_total"],
            "formal_count_after": counts_after["book_rows_total"],
        },
        "window": wsnap.get("surfaces"),
        "consistent": wsnap.get("consistent"),
        "consistency_problems": wsnap.get("consistency_problems"),
        "preview": preview,
        "bitmap": snap,
        "promoted": None,
        "message": (
            f"检测到分片号按模数 {modulus} 回绕至 {packet.seq_no}（{classification}）；"
            "按当班甲口径，回绕片拒收并写入投喂回执，拼包窗左沿保持不动，"
            "正式报文册零增，位图未涂入回绕格。"
        ),
    }


def _ingest_fragment_locked(packet: FragmentPacket) -> dict[str, Any]:
    """Mainline fragment ingest with bitmap update and optional promotion."""
    with db.transaction() as conn:
        gw = db.fetch_one(conn, "SELECT * FROM mesh_gateways WHERE gateway_code=?", (packet.gateway_code,))
        if not gw:
            raise ValueError(f"未知网关 {packet.gateway_code}")
        ver = _version_row(conn, packet.version_tag)
        if not ver:
            raise ValueError(f"协议版本未登记 {packet.version_tag}")
        if packet.payload_len_safe() > int(ver["max_payload_bytes"]):
            raise ValueError("分片载荷超过登记上限")
        modulus = int(ver["seq_wrap"])
        if packet.seq_no < 0 or packet.seq_no >= modulus:
            raise ValueError("分片序号越界")
        if packet.computed_checksum() != packet.checksum_hex.lower():
            raise ValueError("分片校验和不匹配")

        session = mesh_sessions.open_or_get_session(
            conn,
            session_key=packet.session_key,
            gateway_id=int(gw["id"]),
            message_uid=packet.session_key,
            total_fragments=packet.total,
            version_tag=packet.version_tag,
        )
        session_id = int(session["id"])
        win_before = window.ensure_window(conn, session_id, modulus)
        counts_before = window.book_counts(conn, session_id)

        # Wrap detection takes precedence over same-seq dedupe: a wrapped
        # seq 0 belongs to the next modulus cycle and must never be mistaken
        # for the cycle-0 seq 0 duplicate nor advance the window.
        classification = window.classify_transition(
            packet.seq_no, win_before.get("high_wire"), modulus
        )
        if classification == "wrap_cross":
            return _wrap_rejection_response(
                packet=packet,
                conn=conn,
                session_id=session_id,
                modulus=modulus,
                win_before=win_before,
                classification=classification,
                counts_before=counts_before,
            )

        dup = db.fetch_one(
            conn,
            "SELECT id FROM fragment_ingress WHERE session_id=? AND seq_no=?",
            (session_id, packet.seq_no),
        )
        if dup:
            db.journal_event(
                conn,
                session_id,
                "duplicate_fragment",
                {"seq_no": packet.seq_no, "existing_id": int(dup["id"])},
            )
            preview = rebuild_preview(conn, session_id)
            snap = bitmap.snapshot(conn, session_id)
            receipt = receipts.record_receipt(
                conn,
                session_key=packet.session_key,
                session_id=session_id,
                seq_no=packet.seq_no,
                total=packet.total,
                gateway_code=packet.gateway_code,
                version_tag=packet.version_tag,
                outcome=receipts.OUTCOME_DUPLICATE,
                decision="dedupe_same_cycle_seq",
                wrap_detected=False,
                wrap_modulus=modulus,
                window_left_before=int(win_before.get("window_left") or 0),
                window_left_after=int(win_before.get("window_left") or 0),
                formal_count_before=counts_before["book_rows_total"],
                formal_count_after=counts_before["book_rows_total"],
                detail={"existing_id": int(dup["id"])},
            )
            return {
                "status": "duplicate",
                "session_id": session_id,
                "receipt_no": receipt["receipt_no"],
                "receipt": receipt,
                "window": window.state_snapshot(conn, session_id).get("surfaces"),
                "preview": preview,
                "bitmap": snap,
            }

        if packet.total < 1:
            raise ValueError("总片数非法")

        frag_id = db.execute(
            conn,
            """
            INSERT INTO fragment_ingress(
                session_id, seq_no, payload_b64, payload_len, checksum_hex, source_gateway_id
            ) VALUES (?,?,?,?,?,?)
            """,
            (
                session_id,
                packet.seq_no,
                packet.payload_b64,
                len(packet.payload_bytes()),
                packet.checksum_hex.lower(),
                int(gw["id"]),
            ),
        )
        bitmap.mark_received(conn, session_id, packet.seq_no, packet.total)
        window.note_accepted(conn, session_id, packet.seq_no)
        preview = rebuild_preview(conn, session_id)
        snap = bitmap.snapshot(conn, session_id)
        db.journal_event(
            conn,
            session_id,
            "fragment_accepted",
            {"frag_id": frag_id, "seq_no": packet.seq_no, "received_count": snap["received_count"]},
        )

        promoted = None
        if snap["is_complete"] and int(ver["is_promotable"]):
            promoted = promoter.try_promote_session(conn, session_id)

        counts_after = window.book_counts(conn, session_id)
        win_after = window.ensure_window(conn, session_id, modulus)
        receipt = receipts.record_receipt(
            conn,
            session_key=packet.session_key,
            session_id=session_id,
            seq_no=packet.seq_no,
            total=packet.total,
            gateway_code=packet.gateway_code,
            version_tag=packet.version_tag,
            outcome=receipts.OUTCOME_ACCEPTED,
            decision="accept_in_window",
            wrap_detected=False,
            wrap_modulus=modulus,
            window_left_before=int(win_before.get("window_left") or 0),
            window_left_after=int(win_after.get("window_left") or 0),
            formal_count_before=counts_before["book_rows_total"],
            formal_count_after=counts_after["book_rows_total"],
            detail={
                "frag_id": frag_id,
                "classification": classification,
                "received_count": snap["received_count"],
                "promoted": bool(promoted),
            },
        )

        return {
            "status": "accepted",
            "session_id": session_id,
            "fragment_id": frag_id,
            "receipt_no": receipt["receipt_no"],
            "receipt": receipt,
            "window": window.state_snapshot(conn, session_id).get("surfaces"),
            "preview": preview,
            "bitmap": snap,
            "promoted": promoted,
        }


def rebuild_preview(conn, session_id: int) -> dict[str, Any]:
    rows = db.fetch_all(
        conn,
        """
        SELECT seq_no, payload_b64 FROM fragment_ingress
        WHERE session_id=? ORDER BY seq_no ASC
        """,
        (session_id,),
    )
    parts: list[str] = []
    total_bytes = 0
    for row in rows:
        chunk = base64.b64decode(row["payload_b64"].encode()).decode("utf-8", errors="replace")
        parts.append(chunk)
        total_bytes += len(chunk.encode())
    assembled = "".join(parts)
    session = db.fetch_one(conn, "SELECT total_fragments FROM burst_sessions WHERE id=?", (session_id,))
    total = int(session["total_fragments"]) if session else 0
    snap = bitmap.snapshot(conn, session_id)
    is_complete = bool(snap and snap.get("is_complete"))
    existing = db.fetch_one(conn, "SELECT id FROM reassembly_preview WHERE session_id=?", (session_id,))
    if existing:
        db.execute(
            conn,
            """
            UPDATE reassembly_preview
            SET assembled_preview=?, preview_bytes=?, is_complete=?, last_seq=?, updated_at=datetime('now')
            WHERE session_id=?
            """,
            (assembled, total_bytes, int(is_complete), len(rows) - 1 if rows else None, session_id),
        )
    else:
        db.execute(
            conn,
            """
            INSERT INTO reassembly_preview(session_id, assembled_preview, preview_bytes, is_complete, last_seq)
            VALUES (?,?,?,?,?)
            """,
            (session_id, assembled, total_bytes, int(is_complete), len(rows) - 1 if rows else None),
        )
    return {
        "session_id": session_id,
        "text": assembled,
        "bytes": total_bytes,
        "parts": len(rows),
        "expected_total": total,
        "is_complete": is_complete,
    }


def list_recent_fragments(limit: int = 50) -> list[dict[str, Any]]:
    with db.transaction() as conn:
        rows = db.fetch_all(
            conn,
            """
            SELECT f.id, f.seq_no, f.payload_len, f.received_at, s.session_key, g.gateway_code
            FROM fragment_ingress f
            JOIN burst_sessions s ON s.id = f.session_id
            JOIN mesh_gateways g ON g.id = f.source_gateway_id
            ORDER BY f.id DESC LIMIT ?
            """,
            (limit,),
        )
        return db.rows_to_dicts(rows)


def burst_feed_from_json(body: dict[str, Any]) -> dict[str, Any]:
    packet = FragmentPacket(
        session_key=str(body["session_key"]),
        seq_no=int(body["seq_no"]),
        total=int(body["total"]),
        payload_b64=str(body["payload_b64"]),
        checksum_hex=str(body["checksum_hex"]),
        gateway_code=str(body["gateway_code"]),
        version_tag=str(body["version_tag"]),
    )
    return ingest_fragment(packet)


def export_session_fragments(session_key: str) -> dict[str, Any]:
    with db.transaction() as conn:
        sess = db.fetch_one(conn, "SELECT * FROM burst_sessions WHERE session_key=?", (session_key,))
        if not sess:
            raise ValueError("会话不存在")
        frags = db.fetch_all(
            conn,
            "SELECT seq_no, payload_b64, checksum_hex, received_at FROM fragment_ingress WHERE session_id=? ORDER BY seq_no",
            (int(sess["id"]),),
        )
        return {
            "session": db.row_to_dict(sess),
            "fragments": db.rows_to_dicts(frags),
            "bitmap": bitmap.snapshot(conn, int(sess["id"])),
            "window": window.state_snapshot(conn, int(sess["id"])),
            "receipts": receipts.list_receipts(limit=20, session_key=session_key),
        }


def simulate_burst(session_key: str, gateway_code: str, version_tag: str, chunks: list[str]) -> dict[str, Any]:
    """Helper used by tests and seed demos to push an entire burst."""
    results = []
    total = len(chunks)
    for idx, text in enumerate(chunks):
        raw = text.encode("utf-8")
        b64 = base64.b64encode(raw).decode()
        h = hashlib.sha256()
        h.update(str(idx).encode())
        h.update(raw)
        packet = FragmentPacket(
            session_key=session_key,
            seq_no=idx,
            total=total,
            payload_b64=b64,
            checksum_hex=h.hexdigest(),
            gateway_code=gateway_code,
            version_tag=version_tag,
        )
        results.append(ingest_fragment(packet))
    return {"session_key": session_key, "steps": results}