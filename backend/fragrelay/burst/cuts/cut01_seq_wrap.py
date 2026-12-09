"""Cut 01: 分片号回绕 — 主链路「分片号回绕禁推进拼包窗」.

The stub is now wired to the real main ingest path via
:mod:`backend.fragrelay.burst.wrap_drill`. The selected on-duty policy is
**甲路径** (fixed for fragrelay-01): a wrap back-to-zero is rejected at
ingress, a durable 投喂回执 is written, the reassembly window left edge
freezes, the formal book grows by zero rows, and the bitmap never paints the
wrap hole as complete.

``POST /api/cuts/cut01`` with ``{"mode": "all"|"compact"|"canonical_v3"
|"full_cycle"|"contention"}`` runs the deterministic reproduction battery and
returns the three-surface verdict. Default (empty body) runs the full battery.
"""

from __future__ import annotations

from typing import Any

from backend.fragrelay.burst import wrap_drill


def handle(payload: dict[str, Any]) -> dict[str, Any]:
    payload = payload or {}
    mode = str(payload.get("mode") or "all")
    result = wrap_drill.run_drill(mode)
    # Flat compatibility fields for lightweight verifiers that read top-level
    # assertions without digging into the nested drill results.
    checks = result.get("checks")
    if checks is None and isinstance(result.get("checks"), dict):
        checks = result["checks"]
    flat: dict[str, Any] = {
        "status": "ok" if result.get("all_checks_passed") else "failed",
        "implemented": True,
        "cut": "cut01_seq_wrap",
        "policy": wrap_drill.POLICY,
        "mode": mode,
        "all_checks_passed": bool(result.get("all_checks_passed")),
    }
    if mode != "all":
        flat["checks"] = result.get("checks", {})
        flat["session_key"] = result.get("session_key")
        flat["window_edge_unchanged"] = bool(
            (result.get("checks") or {}).get("window_edge_unchanged")
        )
        flat["formal_book_zero_growth"] = bool(
            (result.get("checks") or {}).get("formal_book_zero_growth")
        )
        flat["wrap_receipt_written"] = bool(
            (result.get("checks") or {}).get("wrap_receipt_written")
        )
        flat["bitmap_hole_honest"] = bool(
            (result.get("checks") or {}).get("bitmap_hole_honest")
        )
    else:
        flat["checks"] = result.get("checks", {})
        flat["passed_count"] = result.get("passed_count")
        flat["check_count"] = result.get("check_count")
        flat["session_key"] = result.get("session_key")
    flat["result"] = result
    return flat
