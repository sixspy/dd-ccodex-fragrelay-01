# FragRelay（46-fragrelay）

**所属领域**：系统与存储  
**子方向**：畸形字节流对抗编解码 — 应急 Mesh 通信行业  
**帧机理**：分片突发 + 齐套位图重装（非 TLV、非 COBS/SLIP、非定宽 XOR 梳）

## 产品页面

登录 · 突发片投喂 · 拼包预览（窗沿三面对账） · 正式报文册 · 残片冷库（回绕拒收对账） · 空口时延板

## 一键起栈（交付）

```bash
docker compose up -d --build
```

浏览器访问：<http://localhost:15011>  
默认操作员：`mesh01` / `mesh01`（显示名「应急网格一号台」）  
SQLite 路径：环境变量 `FRAGRELAY_DB`（默认 `data/fragrelay.sqlite`）

## 本地开发

```bash
pip install -r requirements.txt
# Windows: set FRAGRELAY_DB=data/fragrelay.sqlite
python -m uvicorn backend.fragrelay.app:app --reload --port 15011
pytest
```

## 主链路

1. 操作员登录 Mesh 控制台  
2. 向网关投喂分片（序号 + 总片数 + 载荷 + 校验和）  
3. 位图累计齐套后在《正式报文册》升册（种子演示会话 `MSG-SEED-001`，北风中继 `GW-NORTH-01`，版本 `mesh-burst-v3` 回绕模数 65536）  
4. 超时残片进入《残片冷库》；空口样本记入《空口时延板》

## fragrelay-01 / cut01：分片号回绕禁推进拼包窗（已交付，甲路径）

**当班选定口径固定为甲路径，全程不与乙路径混用**：序号按协议版本 `seq_wrap`
模数从高位（`M-1`）一下子绕回零（`0`）时，回绕片在投喂主路径被拒收并写入
持久化《投喂回执》（`ingest_receipts`）；拼包窗左沿（`reassembly_windows.window_left`）
原地停住，正式报文册行数零增，位图只反映当前窗内真实收到的片、绝不把绕出的
空洞涂成齐套，拼包预览不显示收齐、不拼接回绕句。**序号绕回零不是新的一窗。**

关键实现：

- `backend/fragrelay/burst/window.py`：回绕签名判定（高位带 → 低区， canonical
  `high=M-1 & seq=0`）、窗状态持久化、三面对账快照 `state_snapshot()`
  （窗沿 / 册子行数 / 位图涂格同源）。
- `backend/fragrelay/burst/receipts.py` + 表 `ingest_receipts`：每次投喂落回执，
  回绕回执携带绕前/绕后 `window_left` 与 `formal_count`。
- `backend/fragrelay/burst/fragment.py`：主写路径在去重之前先做回绕判定；
  每会话线程锁串行化同会话并发；回绕分支不写 `fragment_ingress/bitmap/preview/formal`。
- `backend/fragrelay/burst/wrap_drill.py`：确定性复现电池
  （`compact` M=8、`canonical_v3` M=65536、`full_cycle` 整圈一次成型、
  `contention` 北风+江河同绕回号争用），由 `POST /api/cuts/cut01` 与
  `POST /api/burst/wrap-drill` 驱动。
- 新接口：`GET /api/burst/receipts`、`GET /api/burst/window/{session_key}`、
  `POST /api/burst/wrap-drill`；`GET /api/preview/{key}` 附带 `window` 与 `receipts`。
- 前端：突发页「北风中继回绕演练」按钮 + 回绕回执横幅 + 投喂回执台账；
  拼包预览页「拼包窗沿 · 三面对账」面板与 cut01 裁决清单；
  残片冷库页「回绕拒收对账」表。

争用护栏：北风 `GW-NORTH-01` 与江河 `GW-RIVER-02` 并发塞同一绕回号时，
各自会话的回绕均被拒收（无窗沿推进、无正式行）；同一会话跨网关投喂由
「会话已绑定其它网关」护栏拒绝；DB `UNIQUE` 约束 + `busy_timeout` + 路由
`IntegrityError → 409` 兜底，压测无 5xx、进程不崩。

### 验收与压测（均已实跑，证据在 `verification/`）

```bash
pytest -q                                          # 21 passed（含 tests/test_fragrelay01_wrap.py 7 项）
python scripts/verify_fragrelay01.py               # 对 LIVE :15011 的 31 项可见流程断言 → verification/functional_report.json
node scripts/frontend_dom_check.cjs                 # jsdom 加载真实 Vue bundle/app.js 走完整页面旅程 20/20 → verification/frontend_dom_report.json
python scripts/stress_load.py --base-url http://127.0.0.1:15012   # 2490 请求压测 → verification/stress_report.json
```

最近一次压测（2490 请求，8/16/8 并发）：ingest p95 ≈ 468ms（预算 600）、
read p95 ≈ 568ms（预算 1200）、RSS 尖峰 ≈ 68MB（预算 256）、5xx=0、
错误率=0、进程存活。容器内无 Chromium/系统库，页面层以 jsdom 执行真实
Vue 3.5 生产包 + `app.js` 驱动（登录、真实校验和投喂、演练、四页对账）验证；
起栈后可用浏览器直接打开 <http://localhost:15011> 复测。

## 十五刀切口

见根目录 `CUTS.md`。**cut01 已按上述甲路径落地并接入主写路径与页面**；
cut02 … cut15 的 `POST /api/cuts/cutNN` 仍返回 `pending`。

## 后端布局

`backend/fragrelay/`：`app.py`、`db.py`、`auth.py`、`seed.py`、`console_catalog.py`、
`burst/`（`fragment.py`、`bitmap.py`、`window.py`、`receipts.py`、`wrap_drill.py`、
`window_policy.py` + 15 cuts）、`mesh/`、`coldfrag/`、`airperf/`、`relay/`、
`routes/`、`cut_registry.py`

## 端口与 compose

- 宿主机与容器均暴露 **15011**
- compose 将命名卷挂载到 `/app/data`，与 `FRAGRELAY_DB` 默认路径一致
