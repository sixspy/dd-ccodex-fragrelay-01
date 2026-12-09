const { createApp, ref, computed, onMounted, watch } = Vue;

function useApi(tokenRef) {
  async function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', ...(opts.headers || {}) };
    if (tokenRef.value) headers['Authorization'] = 'Bearer ' + tokenRef.value;
    const res = await fetch(path, { ...opts, headers });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || res.statusText || '请求失败');
    return data;
  }
  return { api };
}

const PAGE_META = [
  { id: 'login', title: '登录' },
  { id: 'burst', title: '突发片投喂' },
  { id: 'preview', title: '拼包预览' },
  { id: 'formal', title: '正式报文册' },
  { id: 'cold', title: '残片冷库' },
  { id: 'airperf', title: '空口时延板' },
];


function fmtLatency_0(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_1(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_2(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_3(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_4(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_5(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_6(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_7(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_8(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_9(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_10(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_11(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_12(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_13(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_14(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_15(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_16(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_17(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_18(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_19(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_20(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_21(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_22(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_23(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_24(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_25(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_26(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_27(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_28(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_29(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_30(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_31(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_32(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_33(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_34(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_35(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_36(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_37(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_38(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


function fmtLatency_39(ms) {
  if (ms == null) return '—';
  const n = Number(ms);
  if (n > 120) return n.toFixed(1) + ' ms (越阈)';
  if (n > 80) return n.toFixed(1) + ' ms (偏高)';
  return n.toFixed(1) + ' ms';
}


createApp({
  setup() {
    const token = ref(localStorage.getItem('fragrelay_token') || '');
    const page = ref(token.value ? 'burst' : 'login');
    const operator = ref(null);
    const error = ref('');
    const loading = ref(false);
    const { api } = useApi(token);

    const loginForm = ref({ username: 'mesh01', password: 'mesh01' });
    const gateways = ref([]);
    const recentFrags = ref([]);
    const openSessions = ref([]);
    const bitmapBoard = ref([]);
    const formalList = ref([]);
    const coldData = ref({ items: [], summary: {} });
    const airRows = ref([]);
    const previewKey = ref('MSG-SEED-001');
    const previewData = ref(null);
    const receipts = ref([]);
    const lastReceipt = ref(null);
    const drillResult = ref(null);
    const drilling = ref(false);

    const wrapReceipts = computed(() =>
      receipts.value.filter((r) => r.outcome === 'wrap_rejected')
    );
    const latestWrapReceipt = computed(() => wrapReceipts.value[0] || null);

    const burstForm = ref({
      session_key: 'MSG-LIVE-' + Date.now(),
      seq_no: 0,
      total: 3,
      payload_b64: '',
      checksum_hex: '',
      gateway_code: 'GW-NORTH-01',
      version_tag: 'mesh-burst-v3',
      payload_text: '第一片载荷',
    });

    async function doLogin() {
      error.value = '';
      loading.value = true;
      try {
        const data = await api('/api/auth/login', {
          method: 'POST',
          body: JSON.stringify(loginForm.value),
        });
        token.value = data.token;
        localStorage.setItem('fragrelay_token', data.token);
        operator.value = data;
        page.value = 'burst';
        await refreshAll();
      } catch (e) {
        error.value = e.message;
      } finally {
        loading.value = false;
      }
    }

    function logout() {
      token.value = '';
      localStorage.removeItem('fragrelay_token');
      operator.value = null;
      page.value = 'login';
    }

    async function refreshGateways() {
      gateways.value = await api('/api/mesh/gateways');
    }

    async function refreshBurst() {
      recentFrags.value = await api('/api/burst/recent');
      openSessions.value = await api('/api/mesh/sessions/open');
      bitmapBoard.value = await api('/api/bitmap/board');
      receipts.value = await api('/api/burst/receipts?limit=40');
    }

    async function refreshReceipts() {
      receipts.value = await api('/api/burst/receipts?limit=80');
    }

    async function refreshFormal() {
      formalList.value = await api('/api/formal/messages');
    }

    async function refreshCold() {
      coldData.value = await api('/api/cold/list');
      await refreshReceipts();
    }

    async function refreshAir() {
      airRows.value = await api('/api/airperf/board');
    }

    function decodePayloadB64(b64) {
      if (!b64) return '';
      try {
        const bin = atob(String(b64).replace(/\s+/g, ''));
        const bytes = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        return new TextDecoder('utf-8', { fatal: false }).decode(bytes);
      } catch (e) {
        return '[载荷无法解码]';
      }
    }

    function previewAssembledText(data) {
      if (!data || !Array.isArray(data.fragments)) return '';
      return data.fragments
        .slice()
        .sort((a, b) => (a.seq_no || 0) - (b.seq_no || 0))
        .map((f) => decodePayloadB64(f.payload_b64))
        .join('');
    }

    function bitmapLabel(bm) {
      if (!bm) return '—/—';
      return (bm.received_count ?? 0) + '/' + (bm.total_fragments ?? 0);
    }

    function missingLabel(bm) {
      if (!bm || !Array.isArray(bm.missing) || !bm.missing.length) return '无';
      return bm.missing.join(',');
    }

    async function loadPreview() {
      error.value = '';
      try {
        previewData.value = await api('/api/preview/' + encodeURIComponent(previewKey.value));
      } catch (e) {
        previewData.value = null;
        error.value = e.message || '预览加载失败';
      }
    }

    async function refreshAll() {
      if (!token.value) return;
      await Promise.all([
        refreshGateways(),
        refreshBurst(),
        refreshFormal(),
        refreshCold(),
        refreshAir(),
      ]);
    }

    async function submitBurst() {
      error.value = '';
      const text = burstForm.value.payload_text || '';
      const b64 = btoa(unescape(encodeURIComponent(text)));
      burstForm.value.payload_b64 = b64;
      const enc = new TextEncoder();
      const raw = enc.encode(text);
      const seqBytes = enc.encode(String(burstForm.value.seq_no));
      const buf = new Uint8Array(seqBytes.length + raw.length);
      buf.set(seqBytes, 0);
      buf.set(raw, seqBytes.length);
      const hash = await crypto.subtle.digest('SHA-256', buf);
      burstForm.value.checksum_hex = Array.from(new Uint8Array(hash))
        .map((b) => b.toString(16).padStart(2, '0')).join('');
      const body = { ...burstForm.value };
      delete body.payload_text;
      loading.value = true;
      try {
        const res = await api('/api/burst/ingest', { method: 'POST', body: JSON.stringify(body) });
        lastReceipt.value = res;
        if (res.status === 'accepted' || res.status === 'duplicate') {
          burstForm.value.seq_no += 1;
        }
        if (res.promoted) await refreshFormal();
        await refreshBurst();
        if (res.status === 'wrap_rejected' && res.session_key) {
          previewKey.value = res.session_key;
        }
      } catch (e) {
        error.value = e.message;
      } finally {
        loading.value = false;
      }
    }

    async function runWrapDrill() {
      error.value = '';
      drilling.value = true;
      try {
        const res = await api('/api/burst/wrap-drill', {
          method: 'POST',
          body: JSON.stringify({ mode: 'compact' }),
        });
        drillResult.value = res;
        if (res.session_key) previewKey.value = res.session_key;
        await Promise.all([refreshBurst(), refreshFormal(), refreshCold()]);
        page.value = 'preview';
        await loadPreview();
      } catch (e) {
        error.value = e.message || '回绕演练失败';
      } finally {
        drilling.value = false;
      }
    }

    function receiptOutcomeLabel(outcome) {
      return {
        accepted: '已接纳',
        duplicate: '重复片',
        wrap_rejected: '回绕拒收',
        rejected: '已拒收',
      }[outcome] || outcome;
    }

    function receiptOutcomeClass(outcome) {
      if (outcome === 'wrap_rejected' || outcome === 'rejected') return 'bad';
      if (outcome === 'duplicate') return 'warn';
      return 'ok';
    }

    function fmtTime(ts) {
      return ts ? String(ts).replace('T', ' ').slice(0, 19) : '—';
    }

    function goPreviewFor(key) {
      if (key) previewKey.value = key;
      page.value = 'preview';
      loadPreview();
    }

    const navItems = computed(() =>
      PAGE_META.filter((p) => p.id !== 'login' || !token.value)
    );

    watch(page, async (p) => {
      if (!token.value && p !== 'login') page.value = 'login';
      if (p === 'preview' && token.value) await loadPreview();
    });

    onMounted(async () => {
      if (token.value) {
        try {
          await refreshAll();
        } catch (e) {
          logout();
        }
      }
    });

    return {
      token, page, operator, error, loading, loginForm, gateways,
      recentFrags, openSessions, bitmapBoard, formalList, coldData, airRows,
      previewKey, previewData, burstForm, navItems,
      receipts, wrapReceipts, latestWrapReceipt, lastReceipt, drillResult, drilling,
      doLogin, logout, submitBurst, runWrapDrill, refreshAll, loadPreview, goPreviewFor,
      receiptOutcomeLabel, receiptOutcomeClass, fmtTime, PAGE_META,
      previewAssembledText, bitmapLabel, missingLabel,
      fmtLatency_0, fmtLatency_1, fmtLatency_2,
    };
  },
  template: `
    <div>
      <header class="top-band" v-if="token">
        <div>
          <h1>FragRelay 应急 Mesh 网关</h1>
          <div class="sub">分片突发 · 位图齐套重装 · 非 TLV / 非 COBS</div>
        </div>
        <div>
          <span class="sub">{{ operator && operator.display_name }}</span>
          <button class="primary" style="margin-left:12px" @click="logout">退出</button>
        </div>
      </header>
      <nav class="nav-rail" v-if="token">
        <button v-for="p in PAGE_META.filter(x=>x.id!=='login')" :key="p.id"
          :class="{ active: page === p.id }" @click="page = p.id">{{ p.title }}</button>
        <button @click="refreshAll">刷新</button>
      </nav>
      <main class="main-stage">
        <p v-if="error" class="tag bad">{{ error }}</p>

        <section v-if="page === 'login'" class="card login-hero">
          <h2>Mesh 操作员登录</h2>
          <label>用户名</label>
          <input v-model="loginForm.username" autocomplete="username" />
          <label>口令</label>
          <input v-model="loginForm.password" type="password" autocomplete="current-password" />
          <button class="primary" :disabled="loading" @click="doLogin">进入控制台</button>
        </section>

        <section v-if="page === 'burst' && token" class="grid-2">
          <div class="card">
            <h2>突发片投喂</h2>
            <label>会话键</label>
            <input v-model="burstForm.session_key" />
            <label>网关</label>
            <select v-model="burstForm.gateway_code">
              <option v-for="g in gateways" :key="g.gateway_code" :value="g.gateway_code">
                {{ g.callsign }} ({{ g.gateway_code }})
              </option>
            </select>
            <label>协议版本</label>
            <input v-model="burstForm.version_tag" />
            <label>片序号 / 总片数</label>
            <div style="display:flex;gap:8px">
              <input type="number" v-model.number="burstForm.seq_no" />
              <input type="number" v-model.number="burstForm.total" />
            </div>
            <label>载荷明文</label>
            <textarea v-model="burstForm.payload_text" rows="3"></textarea>
            <button class="primary" :disabled="loading" @click="submitBurst">投喂本片</button>
            <button class="primary wrap-drill-btn" :disabled="drilling || loading" @click="runWrapDrill">
              {{ drilling ? '北风回绕演练中…' : '北风中继回绕演练（高位 → 零 · 甲口径拒收）' }}
            </button>
            <p class="policy-hint">
              当班口径（fragrelay-01 · 甲路径，不改口）：序号按版本模数绕回零时，
              <strong>拼包窗左沿停住、正式报文册零增</strong>，回绕片只写投喂回执、
              不进位图/预览/正式册；序号绕回零不是新的一窗。
            </p>
            <div v-if="lastReceipt && lastReceipt.status === 'wrap_rejected'" class="receipt-banner wrap">
              <div class="receipt-title">⛔ 回绕拒收回执 {{ lastReceipt.receipt_no }}</div>
              <div>{{ lastReceipt.message }}</div>
              <div class="surface-triple">
                <span>窗沿：{{ lastReceipt.wrap.window_left_before }} → {{ lastReceipt.wrap.window_left_after }}</span>
                <span>正式册行数：{{ lastReceipt.wrap.formal_count_before }} → {{ lastReceipt.wrap.formal_count_after }}</span>
                <span>模数：{{ lastReceipt.wrap.modulus }}｜绕回号：{{ lastReceipt.wrap.seq_no }}</span>
              </div>
              <button class="link-btn" @click="goPreviewFor(lastReceipt.session_key)">去拼包预览对窗沿 →</button>
            </div>
            <div v-else-if="lastReceipt" class="receipt-banner" :class="lastReceipt.status">
              <div class="receipt-title">投喂回执：{{ receiptOutcomeLabel(lastReceipt.status) }} {{ lastReceipt.receipt_no || '' }}</div>
              <div v-if="lastReceipt.bitmap">位图 {{ bitmapLabel(lastReceipt.bitmap) }}，齐套={{ lastReceipt.bitmap.is_complete ? '是' : '否' }}</div>
            </div>
          </div>
          <div class="card">
            <h2>最近入站片</h2>
            <div class="table-wrap">
              <table class="data">
                <thead><tr><th>会话</th><th>序</th><th>网关</th><th>字节</th></tr></thead>
                <tbody>
                  <tr v-for="f in recentFrags" :key="f.id">
                    <td>{{ f.session_key }}</td><td>{{ f.seq_no }}</td>
                    <td>{{ f.gateway_code }}</td><td>{{ f.payload_len }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section v-if="page === 'burst' && token" class="card">
          <h2>投喂回执 · 回绕拒收留痕</h2>
          <p class="sub">
            每一次投喂都落回执；<span class="tag bad">回绕拒收</span> 行携带绕回前后的窗沿与正式册行数，
            是甲路径「回绕拒写写在投喂回执上」的对账凭证。
          </p>
          <div class="table-wrap">
            <table class="data">
              <thead><tr>
                <th>时间</th><th>回执号</th><th>会话</th><th>序</th><th>网关</th>
                <th>结果</th><th>窗沿 前→后</th><th>册子行 前→后</th>
              </tr></thead>
              <tbody>
                <tr v-for="r in receipts" :key="r.id">
                  <td>{{ fmtTime(r.created_at) }}</td>
                  <td class="mono">{{ r.receipt_no }}</td>
                  <td>{{ r.session_key }}</td>
                  <td>{{ r.seq_no }}</td>
                  <td>{{ r.gateway_code }}</td>
                  <td><span :class="['tag', receiptOutcomeClass(r.outcome)]">{{ receiptOutcomeLabel(r.outcome) }}</span></td>
                  <td>{{ r.window_left_before ?? '—' }} → {{ r.window_left_after ?? '—' }}</td>
                  <td>{{ r.formal_count_before ?? '—' }} → {{ r.formal_count_after ?? '—' }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section v-if="page === 'preview' && token">
          <div v-if="drillResult && drillResult.all_checks_passed" class="card drill-verdict">
            <h2>cut01 回绕演练裁决：{{ drillResult.mode === 'all' ? '全量电池' : '单模式' }} 全部断言通过 ✅</h2>
            <div class="check-grid">
              <span v-for="(ok, name) in drillResult.checks" :key="name" :class="['check-item', ok ? 'pass' : 'fail']">
                {{ ok ? '✓' : '✗' }} {{ name }}
              </span>
            </div>
            <p class="sub" v-if="drillResult.session_key">主演练会话：{{ drillResult.session_key }}（已载入下方拼包预览与窗沿对账）</p>
          </div>
          <div v-else-if="drillResult && !drillResult.all_checks_passed" class="card drill-verdict fail">
            <h2>cut01 回绕演练存在未过断言 ❌</h2>
            <div class="check-grid">
              <span v-for="(ok, name) in drillResult.checks" :key="name" :class="['check-item', ok ? 'pass' : 'fail']">
                {{ ok ? '✓' : '✗' }} {{ name }}
              </span>
            </div>
          </div>

          <div class="card">
            <h2>拼包窗沿 · 三面对账（同源一致）</h2>
            <label>会话键</label>
            <input v-model="previewKey" />
            <button class="primary" @click="loadPreview">加载预览</button>
            <div v-if="previewData && previewData.window" class="window-reconcile">
              <div class="window-head">
                <span class="tag" :class="previewData.window.consistent ? 'ok' : 'bad'">
                  {{ previewData.window.consistent ? '三源一致' : '三面对账异常' }}
                </span>
                <span class="window-edge-value">拼包窗左沿 window_left = {{ previewData.window.surfaces.window_left }}</span>
                <span class="sub">{{ previewData.window.surfaces.window_left_label }}</span>
              </div>
              <div class="surface-grid">
                <div class="surface-cell">
                  <div class="surface-name">① 窗沿位移</div>
                  <div class="surface-value">{{ previewData.window.surfaces.window_left }}</div>
                  <div class="sub">回绕前后必须相等（绕回零不推进）</div>
                </div>
                <div class="surface-cell">
                  <div class="surface-name">② 正式报文册行数</div>
                  <div class="surface-value">{{ previewData.window.surfaces.book_rows_total }}</div>
                  <div class="sub">本会话升册 {{ previewData.window.surfaces.book_rows_for_session }} 行</div>
                </div>
                <div class="surface-cell">
                  <div class="surface-name">③ 位图涂格</div>
                  <div class="surface-value">
                    {{ previewData.window.surfaces.bitmap_received }}/{{ previewData.window.surfaces.bitmap_total }}
                    <span :class="['tag', previewData.window.surfaces.bitmap_complete ? 'ok' : 'warn']">
                      {{ previewData.window.surfaces.bitmap_complete ? '已齐' : '未齐' }}
                    </span>
                  </div>
                  <div class="sub">空洞：{{ missingLabel(previewData.window.bitmap) }}</div>
                </div>
                <div class="surface-cell">
                  <div class="surface-name">回绕观测</div>
                  <div class="surface-value">{{ previewData.window.surfaces.wrap_turns }} 次</div>
                  <div class="sub">高位线序 {{ previewData.window.surfaces.high_wire ?? '—' }}｜末次绕回号 {{ previewData.window.surfaces.last_wrap_seq ?? '—' }}</div>
                </div>
              </div>
              <p v-if="previewData.window.consistency_problems && previewData.window.consistency_problems.length" class="tag bad">
                {{ previewData.window.consistency_problems.join('；') }}
              </p>
            </div>
          </div>

          <div class="card">
            <h2>拼包预览</h2>
            <div v-if="previewData" style="margin-top:16px">
              <p>位图齐套： <span :class="['tag', (previewData.bitmap && previewData.bitmap.is_complete) ? 'ok' : 'warn']">
                {{ bitmapLabel(previewData.bitmap) }}
              </span></p>
              <div class="bitmap-bar">{{ (previewData.bitmap && previewData.bitmap.mask_hex) || '—' }}</div>
              <div class="preview-box">{{ previewAssembledText(previewData) }}</div>
            </div>
          </div>
          <div class="card">
            <h2>开窗会话</h2>
            <table class="data">
              <thead><tr><th>会话</th><th>网关呼号</th><th>位图</th><th>缺失</th></tr></thead>
              <tbody>
                <tr v-for="s in openSessions" :key="s.id">
                  <td>{{ s.session_key }}</td>
                  <td>{{ s.callsign }}</td>
                  <td>{{ bitmapLabel(s.bitmap) }}</td>
                  <td>{{ missingLabel(s.bitmap) }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section v-if="page === 'formal' && token" class="card">
          <h2>正式报文册</h2>
          <table class="data">
            <thead><tr><th>报文 UID</th><th>网关</th><th>字节</th><th>升册时间</th></tr></thead>
            <tbody>
              <tr v-for="m in formalList" :key="m.id">
                <td>{{ m.message_uid }}</td>
                <td>{{ m.callsign }}</td>
                <td>{{ m.body_bytes }}</td>
                <td>{{ m.promoted_at }}</td>
              </tr>
            </tbody>
          </table>
          <div v-for="m in formalList" :key="'b'+m.id" class="preview-box" style="margin-top:12px">
            {{ m.body_text }}
          </div>
        </section>

        <section v-if="page === 'cold' && token">
          <div class="card">
            <h2>残片冷库</h2>
            <p>存量 {{ coldData.summary.total }} 片（仅收真实超时 / 手工隔离残片；甲口径下回绕片不混存冷库）</p>
            <div class="table-wrap">
              <table class="data">
                <thead><tr><th>会话</th><th>序</th><th>网关</th><th>原因</th></tr></thead>
                <tbody>
                  <tr v-for="c in coldData.items" :key="c.id">
                    <td>{{ c.session_key }}</td><td>{{ c.seq_no }}</td>
                    <td>{{ c.gateway_code }}</td><td>{{ c.reason }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div class="card">
            <h2>回绕拒收对账（残片冷库 × 投喂回执）</h2>
            <p class="sub">
              核对口径：绕回零片被主路径拒收后<strong>不进入冷库、不进位图、不升正式册</strong>，
              其拒收凭证在投喂回执中可查；下表与「突发片投喂 → 投喂回执」同源。
            </p>
            <div v-if="wrapReceipts.length === 0" class="tag warn">暂无回绕拒收记录 — 可在「突发片投喂」页点击北风回绕演练生成</div>
            <div class="table-wrap" v-else>
              <table class="data">
                <thead><tr>
                  <th>时间</th><th>回执号</th><th>会话</th><th>绕回号</th><th>模数</th>
                  <th>网关</th><th>窗沿 前→后</th><th>册子行 前→后</th><th></th>
                </tr></thead>
                <tbody>
                  <tr v-for="r in wrapReceipts" :key="r.id">
                    <td>{{ fmtTime(r.created_at) }}</td>
                    <td class="mono">{{ r.receipt_no }}</td>
                    <td>{{ r.session_key }}</td>
                    <td><span class="tag bad">seq {{ r.seq_no }}</span></td>
                    <td>{{ r.wrap_modulus }}</td>
                    <td>{{ r.gateway_code }}</td>
                    <td>{{ r.window_left_before }} → {{ r.window_left_after }}</td>
                    <td>{{ r.formal_count_before }} → {{ r.formal_count_after }}</td>
                    <td><button class="link-btn" @click="goPreviewFor(r.session_key)">对窗沿</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section v-if="page === 'airperf' && token" class="card">
          <h2>空口时延板</h2>
          <table class="data">
            <thead><tr><th>网关</th><th>样本 ms</th><th>阈值</th><th>预算内</th></tr></thead>
            <tbody>
              <tr v-for="(a, idx) in airRows" :key="a.id">
                <td>{{ a.callsign }}</td>
                <td>{{ fmtLatency_0(a.sample_ms) }}</td>
                <td>{{ a.threshold_ms }}</td>
                <td><span :class="['tag', a.within_budget ? 'ok' : 'bad']">{{ a.within_budget ? '是' : '否' }}</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      </main>
    </div>
  `,
}).mount('#app');
