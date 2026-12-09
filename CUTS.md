# FragRelay 十五刀（分片突发 / 位图重装）

| # | 切口 | 模块 | 状态 |
| --- | --- | --- | --- |
| 1 | 分片号回绕（禁推进拼包窗） | `burst/cuts/cut01_seq_wrap.py` + `burst/window.py`、`receipts.py`、`wrap_drill.py` | ✅ 已落地（甲路径：回绕拒收+回执+窗沿冻结+三面对账+争用护栏），`POST /api/cuts/cut01` 跑全量裁决 |
| 2 | 位图谎称齐套 | `cut02_bitmap_false_complete.py` | 空桩 `pending` |
| 3 | 晚到残片顶正式 | `cut03_late_over_formal.py` | 空桩 `pending` |
| 4 | 重复片双计 | `cut04_duplicate_double_count.py` | 空桩 `pending` |
| 5 | 总片数小于已收 | `cut05_total_lt_received.py` | 空桩 `pending` |
| 6 | 突发窗超时残片 | `cut06_burst_window_timeout.py` | 空桩 `pending` |
| 7 | 会话错绑网关 | `cut07_session_wrong_gateway.py` | 空桩 `pending`（主路径已有网关绑定护栏，cut01 争用校验引用） |
| 8 | 校验和覆盖错位 | `cut08_checksum_misaligned.py` | 空桩 `pending` |
| 9 | 分片载荷过长 | `cut09_oversize_payload.py` | 空桩 `pending` |
| 10 | 版本未登记 | `cut10_version_unregistered.py` | 空桩 `pending` |
| 11 | 乱序超窗 | `cut11_reorder_beyond_window.py` | 空桩 `pending` |
| 12 | 双网关争用 | `cut12_dual_gateway_contention.py` | 空桩 `pending`（cut01 演练已覆盖同绕回号北风/江河争用） |
| 13 | 拼包日志半写 | `cut13_journal_half_write.py` | 空桩 `pending` |
| 14 | 空口时延越阈齐套绿 | `cut14_latency_green_bypass.py` | 空桩 `pending` |
| 15 | 残片冷库混读假绿 | `cut15_cold_mixed_read_green.py` | 空桩 `pending` |

cut02 … cut15 的 `POST /api/cuts/cutNN` 仍返回 `status: pending`，不写正式报文册。
cut01 不再是桩：空体 `POST /api/cuts/cut01` 执行 compact / canonical_v3（模数 65536）/
full_cycle / contention 四组复现并返回逐项断言（最近一次 39/39 通过）。
任务卡口径：fragrelay-01 当班选定 **甲路径**（回绕拒写写在投喂回执上），
与乙路径（冷库隔离+重新确认）只择一，未混用。