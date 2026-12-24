/* ================= NUSA AYO BERHITUNG v4 — MENU TEMATIK, PROGRES PER LEVEL, QUICK-JUMP & LOG AKTIVITAS ================= */

const LEVEL_KEYS = [
  "angka", "level1", "level2", "level3", "level4",
  "level5", "level6", "level7", "level8", "level9", "level10"
];

const LEVEL_META = {
  angka: {
    title: "Papan Angka 0–20",
    badge: "Dasar",
    short: "Papan Angka 0–20",
    sub: "Kenal angka, ejaan & titik",
    icon: "🔢",
    cat: "dasar",
    themeNum: 0,
    knownTotal: 21,
    unit: "Kartu",
    tags: ["0–20", "Ejaan & Audio"],
    previews: ["0", "10", "20"],
    file: "data/angka.json"
  },
  level1: {
    title: "Level 1: Hitung Benda 1–10",
    badge: "Level 1",
    short: "Hitung Benda 1–10",
    sub: "Ketuk benda sambil berhitung",
    icon: "🍎",
    cat: "dasar",
    themeNum: 1,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Tap-to-Count", "1–10"],
    previews: ["🍎", "3", "7"],
    file: "data/level1.json"
  },
  level2: {
    title: "Level 2: Hitung Benda 11–20",
    badge: "Level 2",
    short: "Hitung Benda 11–20",
    sub: "Kelompok 10 dan satuan",
    icon: "⭐",
    cat: "dasar",
    themeNum: 2,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Puluhan", "11–20"],
    previews: ["10+", "14", "19"],
    file: "data/level2.json"
  },
  level3: {
    title: "Level 3: Urutan & Angka Hilang",
    badge: "Level 3",
    short: "Urutan & Angka Hilang",
    sub: "Lengkapi urutan naik & mundur",
    icon: "🚂",
    cat: "urut",
    themeNum: 3,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Naik & Mundur", "Deret"],
    previews: ["2", "?", "4"],
    file: "data/level3.json"
  },
  level4: {
    title: "Level 4: Bandingkan Jumlah",
    badge: "Level 4",
    short: "Bandingkan Jumlah",
    sub: "Pilih tanda <, =, atau >",
    icon: "⚖️",
    cat: "urut",
    themeNum: 4,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Lebih / Kurang", "Visual"],
    previews: ["<", "=", ">"],
    file: "data/level4.json"
  },
  level5: {
    title: "Level 5: Penjumlahan ≤ 10",
    badge: "Level 5",
    short: "Penjumlahan ≤ 10",
    sub: "Gabungkan dua kelompok benda",
    icon: "➕",
    cat: "hitung",
    themeNum: 5,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Tambah", "≤ 10"],
    previews: ["3+2", "=", "5"],
    file: "data/level5.json"
  },
  level6: {
    title: "Level 6: Pengurangan ≤ 10",
    badge: "Level 6",
    short: "Pengurangan ≤ 10",
    sub: "Hitung sisa benda yang diambil",
    icon: "➖",
    cat: "hitung",
    themeNum: 6,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Kurang", "≤ 10"],
    previews: ["8−3", "=", "5"],
    file: "data/level6.json"
  },
  level7: {
    title: "Level 7: Penjumlahan 11–20",
    badge: "Level 7",
    short: "Penjumlahan 11–20",
    sub: "Maju dengan garis bilangan",
    icon: "🚀",
    cat: "hitung",
    themeNum: 7,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Tambah", "Garis Bilangan"],
    previews: ["9+4", "=", "13"],
    file: "data/level7.json"
  },
  level8: {
    title: "Level 8: Pengurangan 11–20",
    badge: "Level 8",
    short: "Pengurangan 11–20",
    sub: "Mundur dengan garis bilangan",
    icon: "🎈",
    cat: "hitung",
    themeNum: 8,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Kurang", "Garis Bilangan"],
    previews: ["15−4", "=", "11"],
    file: "data/level8.json"
  },
  level9: {
    title: "Level 9: Pola & Nilai Tempat",
    badge: "Level 9",
    short: "Pola & Nilai Tempat",
    sub: "Pola lompat & puluhan-satuan",
    icon: "🧩",
    cat: "tantangan",
    themeNum: 9,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Pola Lompat", "Puluhan"],
    previews: ["2,4", "1P", "3S"],
    file: "data/level9.json"
  },
  level10: {
    title: "Level 10: Campuran & Soal Cerita",
    badge: "Level 10",
    short: "Campuran & Soal Cerita",
    sub: "Tantangan akhir hingga 20",
    icon: "🎧",
    cat: "tantangan",
    themeNum: 10,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Soal Cerita", "Hingga 20"],
    previews: ["📖", "➕", "🏆"],
    file: "data/level10.json"
  }
};

const ANGKA_KATA = [
  "nol", "satu", "dua", "tiga", "empat", "lima",
  "enam", "tujuh", "delapan", "sembilan", "sepuluh",
  "sebelas", "dua belas", "tiga belas", "empat belas", "lima belas",
  "enam belas", "tujuh belas", "delapan belas", "sembilan belas", "dua puluh"
];

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Penghitung Pemula", desc: "Kumpulkan 1 bintang pertama", req: 1 },
  { id: "t2", icon: "🥈", name: "Penjelajah Angka", desc: "Kumpulkan 3 bintang", req: 3 },
  { id: "t3", icon: "🥇", name: "Jagoan Hitung", desc: "Kumpulkan 6 bintang", req: 6 },
  { id: "t4", icon: "🏅", name: "Bintang Matematika", desc: "Kumpulkan 9 bintang", req: 9 },
  { id: "t5", icon: "🏆", name: "Juara NUSA Berhitung", desc: "Selesaikan semua 11 modul", req: 11 }
];

const STORAGE_KEY = "nusa_ayo_berhitung_v3";
const META_KEY = "nusa_ayo_berhitung_meta_v1";
const ROUTE_KEY = "nusa_berhitung_route_v1";

const state = {
  done: {},
  sfxOn: localStorage.getItem("nusa_ayo_berhitung_sfx") !== "off",
  musicOn: false,
  menuFilter: "all", // all | dasar | urut | hitung | tantangan
  menuQuery: "",
  cache: {},
  currentLevel: null,
  questions: [],
  qIndex: 0,
  answered: false,
  tapCount: 0,
  angkaData: [],
  activeNumber: 0
};

let completeTimer = null;
const $ = (id) => document.getElementById(id);

function escapeHtml(str) {
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    state.done = saved && typeof saved.done === "object" && saved.done ? saved.done : {};
  } catch (e) {
    state.done = {};
  }
}

function saveState(activityDetail = "") {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ done: state.done }));
  } catch (e) {}
  if (window.syncNusaStar) {
    window.syncNusaStar("berhitung", getStarCount(), activityDetail || undefined);
  }
}

function loadMeta() {
  try {
    const raw = JSON.parse(localStorage.getItem(META_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        lastLevel: raw.lastLevel && LEVEL_META[raw.lastLevel] ? raw.lastLevel : "",
        lastQIndex: Math.max(0, Number(raw.lastQIndex) || 0),
        lastNumber: Math.max(0, Math.min(20, Number(raw.lastNumber) || 0)),
        lastTs: Number(raw.lastTs) || 0,
        totals: raw.totals && typeof raw.totals === "object" ? raw.totals : {},
        answeredOk: raw.answeredOk && typeof raw.answeredOk === "object" ? raw.answeredOk : {},
        visitedAngka: Array.isArray(raw.visitedAngka) ? raw.visitedAngka : []
      };
    }
  } catch (_) {}
  return { lastLevel: "", lastQIndex: 0, lastNumber: 0, lastTs: 0, totals: {}, answeredOk: {}, visitedAngka: [] };
}

function saveMeta(meta) {
  try {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch (_) {}
}

function markLevelVisited(levelKey, qIdx = 0, activeNum = 0, totalCount = 0) {
  if (!LEVEL_META[levelKey]) return;
  const meta = loadMeta();
  meta.lastLevel = levelKey;
  meta.lastQIndex = Math.max(0, Number(qIdx) || 0);
  if (levelKey === "angka") {
    meta.lastNumber = Math.max(0, Math.min(20, Number(activeNum) || 0));
  }
  meta.lastTs = Date.now();
  if (totalCount > 0) meta.totals[levelKey] = totalCount;
  saveMeta(meta);
}

function markQuestionCorrect(levelKey, qIdx) {
  if (!levelKey || levelKey === "angka" || !LEVEL_META[levelKey]) return;
  const meta = loadMeta();
  if (!Array.isArray(meta.answeredOk[levelKey])) meta.answeredOk[levelKey] = [];
  const idStr = String(qIdx);
  if (!meta.answeredOk[levelKey].includes(idStr)) {
    meta.answeredOk[levelKey].push(idStr);
  }
  meta.lastLevel = levelKey;
  meta.lastQIndex = Math.max(0, Number(qIdx) || 0);
  meta.lastTs = Date.now();
  saveMeta(meta);
}

function markAngkaVisited(n) {
  const meta = loadMeta();
  if (!Array.isArray(meta.visitedAngka)) meta.visitedAngka = [];
  const numStr = String(n);
  if (!meta.visitedAngka.includes(numStr)) {
    meta.visitedAngka.push(numStr);
  }
  meta.lastLevel = "angka";
  meta.lastNumber = n;
  meta.lastTs = Date.now();
  saveMeta(meta);
  return meta.visitedAngka.length;
}

function getLevelStats(levelKey, meta) {
  const info = LEVEL_META[levelKey];
  const isDone = Boolean(state.done[levelKey]);
  const total = Number((meta && meta.totals && meta.totals[levelKey]) || (info ? info.knownTotal : 0) || 0);
  let progressDone = 0;
  if (levelKey === "angka") {
    progressDone = Array.isArray(meta.visitedAngka) ? meta.visitedAngka.length : 0;
  } else {
    progressDone = Array.isArray(meta.answeredOk && meta.answeredOk[levelKey]) ? meta.answeredOk[levelKey].length : 0;
  }
  if (isDone && total > 0) progressDone = total;
  return { isDone, progressDone, total };
}

function getStarCount() {
  return Object.keys(state.done).filter((k) => state.done[k] && LEVEL_META[k]).length;
}

function updateStatsUI() {
  const stars = getStarCount();
  const total = LEVEL_KEYS.length;
  const unlocked = TROPHIES.filter((t) => stars >= t.req).length;

  $("starCount").textContent = stars;
  if ($("statStars")) $("statStars").textContent = stars;
  if ($("statTrophyUnlocked")) $("statTrophyUnlocked").textContent = `${unlocked}/${TROPHIES.length}`;
  if ($("homeProgressFill")) $("homeProgressFill").style.width = `${Math.round((stars / total) * 100)}%`;
  if ($("heroProgressLabel")) $("heroProgressLabel").textContent = `${stars} / ${total} ⭐`;
  if ($("bhHeroLevelsDone")) {
    $("bhHeroLevelsDone").textContent = `${stars} / ${total} Level Selesai · 🏆 ${unlocked}/${TROPHIES.length}`;
  }
}

// Audio & Speech
let audioCtx = null;
function playTone(freq = 520, dur = 0.12, type = "triangle", vol = 0.12) {
  if (!state.sfxOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type;
    o.frequency.value = freq;
    g.gain.setValueAtTime(vol, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    o.connect(g);
    g.connect(audioCtx.destination);
    o.start();
    o.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function sfxClick() { playTone(620, 0.07, "triangle", 0.09); }
function sfxOk() {
  playTone(523, 0.12, "triangle", 0.13);
  setTimeout(() => playTone(659, 0.12, "triangle", 0.13), 100);
  setTimeout(() => playTone(784, 0.2, "triangle", 0.13), 200);
}
function sfxNo() {
  playTone(250, 0.15, "sawtooth", 0.07);
  setTimeout(() => playTone(200, 0.18, "sawtooth", 0.07), 120);
}
function sfxFanfare() {
  playTone(523, 0.12, "triangle", 0.14);
  setTimeout(() => playTone(659, 0.12, "triangle", 0.14), 90);
  setTimeout(() => playTone(784, 0.12, "triangle", 0.14), 180);
  setTimeout(() => playTone(1046, 0.3, "triangle", 0.16), 270);
}

function stopAudio() {
  if (window.hentikanSuaraNusa) window.hentikanSuaraNusa();
  window.speechSynthesis?.cancel();
}

function speak(text) {
  if (!state.sfxOn || !("speechSynthesis" in window) || !text) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "id-ID";
  u.rate = 0.92;
  u.pitch = 1.05;
  window.speechSynthesis.speak(u);
}

function updateSfxUI() {
  const btn = $("btnSfx");
  if (!btn) return;
  btn.classList.toggle("muted", !state.sfxOn);
  btn.textContent = state.sfxOn ? "🔊" : "🔇";
}

function showToast(msg) {
  const el = $("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 2300);
}

function launchConfetti(count = 42) {
  const layer = $("confettiLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const colors = ["#22c55e", "#f59e0b", "#2563eb", "#ec4899", "#9333ea", "#fde047"];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * 0.35}s`;
    layer.appendChild(p);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1900);
}

/* ================= MENU LEVEL PREMIUM (v4) ================= */
function renderResumeBanner(meta) {
  const wrap = $("bhResumeBanner");
  if (!wrap) return;
  const key = meta.lastLevel;
  if (!key || !LEVEL_META[key]) {
    wrap.classList.add("hidden");
    wrap.innerHTML = "";
    return;
  }
  const lv = LEVEL_META[key];
  const st = getLevelStats(key, meta);
  let subText = "";
  if (st.isDone) {
    subText = `${lv.badge} · Selesai 🏆 · Ketuk untuk mengulang`;
  } else if (st.total > 0) {
    const pct = Math.min(100, Math.round((st.progressDone / st.total) * 100));
    subText = `${lv.badge} · ${st.progressDone}/${st.total} ${key === "angka" ? "kartu dikenali" : "soal benar"} (${pct}%)`;
  } else {
    subText = `${lv.badge} · Yuk lanjutkan latihanmu!`;
  }

  wrap.classList.remove("hidden");
  wrap.innerHTML = `
    <div class="bh-resume-card bh-theme-${lv.themeNum}" role="button" tabindex="0" aria-label="Lanjutkan ${escapeHtml(lv.short)}">
      <div class="bh-resume-thumb">${escapeHtml(lv.icon)}</div>
      <div class="bh-resume-info">
        <span class="bh-resume-pill">🔢 Lanjutkan Berhitung</span>
        <div class="bh-resume-title">${escapeHtml(lv.short)}</div>
        <div class="bh-resume-sub">${escapeHtml(subText)}</div>
      </div>
      <span class="bh-resume-btn">Lanjutkan →</span>
    </div>
  `;

  const card = wrap.querySelector(".bh-resume-card");
  const go = () => {
    sfxClick();
    openLevel(key, { resume: true });
  };
  card.addEventListener("click", go);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
  });
}

function updateFilterChipsUI() {
  const wrap = $("bhFilterChips");
  if (!wrap) return;
  const counts = {
    all: LEVEL_KEYS.length,
    dasar: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "dasar").length,
    urut: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "urut").length,
    hitung: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "hitung").length,
    tantangan: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "tantangan").length
  };
  const defs = [
    { id: "all", label: "Semua", count: counts.all },
    { id: "dasar", label: "Dasar", count: counts.dasar },
    { id: "urut", label: "Urutan & Banding", count: counts.urut },
    { id: "hitung", label: "Tambah & Kurang", count: counts.hitung },
    { id: "tantangan", label: "Tantangan", count: counts.tantangan }
  ];
  wrap.innerHTML = defs.map((d) => `
    <button type="button" class="bh-filter-chip${state.menuFilter === d.id ? " is-active" : ""}" data-bh-cat="${d.id}">
      ${d.label} <b>${d.count}</b>
    </button>
  `).join("");
  wrap.querySelectorAll("[data-bh-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxClick();
      state.menuFilter = btn.dataset.bhCat;
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
  });
}

function ensureFilterBar() {
  const bar = $("bhFilterBar");
  if (!bar) return;
  if (bar.dataset.ready === "1") {
    updateFilterChipsUI();
    return;
  }
  bar.dataset.ready = "1";
  bar.innerHTML = `
    <div class="bh-filter-group" id="bhFilterChips"></div>
    <div class="bh-search-wrap">
      <span class="bh-search-ico" aria-hidden="true">🔍</span>
      <input id="bhSearchInput" class="bh-search-input" type="search" placeholder="Cari materi berhitung..." autocomplete="off" />
    </div>
  `;
  const input = $("bhSearchInput");
  if (input) {
    input.addEventListener("input", (e) => {
      state.menuQuery = (e.target.value || "").trim().toLowerCase();
      renderMenuGridOnly();
    });
  }
  updateFilterChipsUI();
}

function renderMenuGridOnly() {
  const grid = $("bhMenuGrid");
  if (!grid) return;
  const meta = loadMeta();
  const filtered = LEVEL_KEYS.filter((k) => {
    const lv = LEVEL_META[k];
    if (state.menuFilter !== "all" && lv.cat !== state.menuFilter) return false;
    if (state.menuQuery) {
      const hay = `${lv.badge} ${lv.short} ${lv.sub} ${(lv.tags || []).join(" ")}`.toLowerCase();
      if (!hay.includes(state.menuQuery)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div class="bh-empty-state">
        <div class="bh-empty-ico">🔢</div>
        <div class="bh-empty-title">Materi tidak ditemukan</div>
        <p class="bh-empty-sub">Coba ganti kata pencarian atau pilih tab "Semua".</p>
        <button type="button" class="bh-reset-btn" id="bhResetFilter">Tampilkan Semua</button>
      </div>
    `;
    $("bhResetFilter")?.addEventListener("click", () => {
      state.menuFilter = "all";
      state.menuQuery = "";
      const s = $("bhSearchInput");
      if (s) s.value = "";
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
    return;
  }

  grid.innerHTML = filtered.map((key) => {
    const lv = LEVEL_META[key];
    const st = getLevelStats(key, meta);
    const hasTotal = st.total > 0;
    const pct = st.isDone
      ? 100
      : (hasTotal ? Math.min(99, Math.round((st.progressDone / st.total) * 100)) : 0);
    const countChip = hasTotal ? `${st.total} ${lv.unit}` : "Latihan Interaktif";
    const starPill = st.isDone ? "🏆 Lulus!" : (st.progressDone > 0 ? `🎯 ${st.progressDone}` : "⭐ 0");
    const progLeft = st.isDone
      ? (hasTotal ? `${st.total} / ${st.total} Selesai` : "Level selesai!")
      : (hasTotal
        ? `${st.progressDone} / ${st.total} ${key === "angka" ? "Dikenali" : "Benar"}`
        : "Belum dimulai");
    const progRight = st.isDone ? "100%" : (hasTotal ? `${pct}%` : "Baru");
    const ctaText = st.isDone ? "Ulangi →" : (st.progressDone > 0 ? "Lanjut →" : "Mulai →");
    const extraCount = hasTotal && st.total > lv.previews.length ? st.total - lv.previews.length : 0;

    return `
      <button type="button" class="bh-card bh-theme-${lv.themeNum}${st.isDone ? " is-complete" : ""}" data-level="${key}">
        <div class="bh-deco" aria-hidden="true"></div>
        <div class="bh-top">
          <div class="bh-top-left">
            <span class="bh-badge">${escapeHtml(lv.badge)}</span>
            <span class="bh-count-chip">${escapeHtml(countChip)}</span>
          </div>
          <span class="bh-star-pill">${starPill}</span>
        </div>
        <div class="bh-body">
          <div class="bh-icon">${escapeHtml(lv.icon)}</div>
          <div class="bh-text">
            <h3 class="bh-title">${escapeHtml(lv.short)}</h3>
            <p class="bh-sub">${escapeHtml(lv.sub)}</p>
            <div class="bh-tags">
              ${(lv.tags || []).map((tg) => `<span class="bh-tag">${escapeHtml(tg)}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="bh-preview-strip" aria-hidden="true">
          ${(lv.previews || []).map((pv, i) => `
            <span class="bh-mini-chip mc-${i}">${escapeHtml(pv)}</span>
          `).join("")}
          ${extraCount > 0 ? `<span class="bh-mini-more">+${extraCount}</span>` : ""}
          ${meta.lastLevel === key ? `<span class="bh-last-tag">Terakhir</span>` : ""}
        </div>
        <div class="bh-footer">
          <div class="bh-prog-wrap">
            <div class="bh-prog-row">
              <span class="bh-prog-text">${escapeHtml(progLeft)}</span>
              <span class="bh-prog-pct">${escapeHtml(progRight)}</span>
            </div>
            <div class="bh-prog-track"><span style="width:${pct}%"></span></div>
          </div>
          <span class="bh-cta">${ctaText}</span>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".bh-card").forEach((card) => {
    card.addEventListener("click", () => {
      sfxClick();
      openLevel(card.dataset.level);
    });
  });
}

function renderMenuCards() {
  const meta = loadMeta();
  renderResumeBanner(meta);
  ensureFilterBar();
  renderMenuGridOnly();
  updateStatsUI();
}

function renderLevelPills(containerId, activeKey) {
  const nav = $(containerId);
  if (!nav) return;
  nav.innerHTML = LEVEL_KEYS.map((key) => {
    const lv = LEVEL_META[key];
    const activeCls = key === activeKey ? " is-active" : "";
    const doneDot = state.done[key] && key !== activeKey ? " ✓" : "";
    return `
      <button type="button" class="bh-lv-pill bh-pill-${lv.themeNum}${activeCls}" data-lv-jump="${key}">
        <span>${escapeHtml(lv.icon)}</span>
        <span>${escapeHtml(lv.badge)}${doneDot}</span>
      </button>
    `;
  }).join("");

  nav.querySelectorAll("[data-lv-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lvJump;
      if (target && target !== state.currentLevel) {
        sfxClick();
        openLevel(target);
      }
    });
  });

  const activePill = nav.querySelector(".is-active");
  if (activePill && typeof activePill.scrollIntoView === "function") {
    activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

// Navigation
let currentView = "homeView";
function saveRoute(viewId, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: viewId, level: levelKey }));
  } catch (_) {}
  const hash = (viewId === "levelView" || viewId === "boardView") && levelKey
    ? `#level/${levelKey}`
    : viewId === "menuView"
      ? "#menu"
      : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

function showView(viewId) {
  clearTimeout(completeTimer);
  completeTimer = null;
  if (viewId === "homeView") viewId = "menuView";
  currentView = viewId;
  ["homeView", "menuView", "boardView", "levelView"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== viewId);
  });
  $("btnBack").classList.toggle("hidden", viewId === "menuView");

  const headerTitle = $("headerTitle");
  if (headerTitle) {
    headerTitle.textContent = (viewId === "boardView" || viewId === "levelView") && state.currentLevel && LEVEL_META[state.currentLevel]
      ? LEVEL_META[state.currentLevel].short
      : "NUSA Ayo Berhitung";
  }

  if (viewId === "menuView") {
    renderMenuCards();
  }
  saveRoute(viewId, (viewId === "levelView" || viewId === "boardView") ? (state.currentLevel || "") : "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goBack() {
  stopAudio();
  if (currentView === "boardView" || currentView === "levelView") {
    showView("menuView");
  } else {
    showView("homeView");
  }
}

async function openLevel(levelKey, opts = {}) {
  const metaInfo = LEVEL_META[levelKey];
  if (!metaInfo) return;
  stopAudio();
  clearTimeout(completeTimer);
  state.currentLevel = levelKey;

  try {
    let data = state.cache[levelKey];
    if (!data) {
      const res = await fetch(metaInfo.file);
      if (!res.ok) throw new Error("Gagal memuat file");
      data = await res.json();
      state.cache[levelKey] = data;
    }

    const total = Array.isArray(data) ? data.length : 0;
    const savedMeta = loadMeta();

    if (levelKey === "angka") {
      state.angkaData = Array.isArray(data) ? data : [];
      const startNum = opts.resume && savedMeta.lastLevel === "angka"
        ? savedMeta.lastNumber
        : 0;
      markLevelVisited("angka", 0, startNum, state.angkaData.length || 21);
      renderNumberBoard();
      showView("boardView");
      renderLevelPills("bhBoardLevelPills", "angka");
      selectNumberCard(startNum);
    } else {
      state.questions = Array.isArray(data) ? data : [];
      state.qIndex = opts.resume && savedMeta.lastLevel === levelKey && savedMeta.lastQIndex < state.questions.length
        ? savedMeta.lastQIndex
        : 0;
      $("currentLevelTitle").textContent = metaInfo.title;
      markLevelVisited(levelKey, state.qIndex, 0, state.questions.length);
      showView("levelView");
      renderLevelPills("bhLevelPills", levelKey);
      renderQuestion();
    }
  } catch (e) {
    showToast("Gagal memuat data level. Pastikan folder data/ tersedia.");
  }
}

// Papan Angka 0-20
function updateBoardVisitedHint(count) {
  const el = $("boardVisitedLabel");
  if (el) {
    const tot = state.angkaData.length || 21;
    el.textContent = `${tot} Kartu · ${count}/${tot} dikenali`;
  }
}

function renderNumberBoard() {
  const grid = $("angkaGrid");
  const savedMeta = loadMeta();
  const visitedSet = new Set(Array.isArray(savedMeta.visitedAngka) ? savedMeta.visitedAngka : []);
  grid.innerHTML = "";
  state.angkaData.forEach((item) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "angka-tile" + (visitedSet.has(String(item.angka)) ? " is-visited" : "");
    b.dataset.num = item.angka;
    b.innerHTML = `
      <div class="angka-num" style="color:${escapeHtml(item.warna)}">${item.angka}</div>
      <div class="angka-word">${escapeHtml(item.ejaan)}</div>
    `;
    b.addEventListener("click", () => {
      sfxClick();
      selectNumberCard(item.angka);
    });
    grid.appendChild(b);
  });
  updateBoardVisitedHint(visitedSet.size);
}

function selectNumberCard(n) {
  const item = state.angkaData.find((x) => x.angka === n) || state.angkaData[0];
  if (!item) return;
  state.activeNumber = item.angka;
  document.querySelectorAll(".angka-tile").forEach((t) => {
    const match = Number(t.dataset.num) === item.angka;
    t.classList.toggle("active", match);
    if (match) t.classList.add("is-visited");
  });
  const count = markAngkaVisited(item.angka);
  updateBoardVisitedHint(count);

  $("detailNum").textContent = item.angka;
  $("detailNum").style.background = item.warna;
  $("detailWord").textContent = item.ejaan;
  $("detailPlace").textContent = `${item.puluhan} puluhan • ${item.satuan} satuan`;
  $("detailItems").innerHTML = item.angka === 0 ? "<span>(kosong)</span>" : escapeHtml(item.ikon).repeat(item.angka);
  speak(item.suara);
}

// Quiz Level 1-10
function renderQuestion() {
  const q = state.questions[state.qIndex];
  if (!q) return;
  state.answered = false;
  state.tapCount = 0;

  const total = state.questions.length;
  const savedMeta = loadMeta();
  const okList = Array.isArray(savedMeta.answeredOk[state.currentLevel]) ? savedMeta.answeredOk[state.currentLevel] : [];
  const isOkBefore = okList.includes(String(state.qIndex));

  $("progressText").textContent = `${state.qIndex + 1} / ${total}`;
  $("stageProgressFill").style.width = `${((state.qIndex + 1) / total) * 100}%`;
  $("questionText").textContent = q.tanya;
  const pill = $("questionDonePill");
  if (pill) pill.classList.toggle("hidden", !isOkBefore);
  $("statusHint").textContent = q.tipe === "hitung"
    ? "Ketuk gambar benda untuk menghitung, lalu pilih angkanya!"
    : "Pilih jawaban yang paling tepat ya!";
  $("btnPrev").disabled = state.qIndex === 0;
  $("btnNext").textContent = state.qIndex + 1 < total ? "Lanjut ➜" : "Selesai 🎉";

  markLevelVisited(state.currentLevel, state.qIndex, 0, total);
  renderStage(q);
  renderOptions(q);
  if (window.bacaSoalNusa) {
    window.bacaSoalNusa(q.tanya, q.opsi || [], {
      aktif: state.sfxOn,
      tombolElements: document.querySelectorAll("#optionsArea .quiz-opt")
    });
  } else {
    speak(q.tanya);
  }
}

function renderStage(q) {
  const stage = $("stageArea");
  stage.innerHTML = "";

  if (q.tipe === "hitung") {
    const hint = document.createElement("div");
    hint.className = "count-hint";
    hint.id = "tapHint";
    hint.textContent = "Terhitung: 0";
    stage.appendChild(hint);

    const wrap = document.createElement("div");
    wrap.className = "items-wrap";

    const mk = () => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "tap-item";
      b.textContent = q.ikon;
      b.setAttribute("aria-label", `Hitung ${q.nama || "benda"}`);
      b.addEventListener("click", () => {
        if (b.classList.contains("counted")) return;
        state.tapCount++;
        b.classList.add("counted");
        const badge = document.createElement("span");
        badge.className = "tap-badge";
        badge.textContent = state.tapCount;
        b.appendChild(badge);
        $("tapHint").textContent = `Terhitung: ${state.tapCount} ${q.nama || "benda"}`;
        playTone(430 + state.tapCount * 28, 0.08, "triangle", 0.1);
        speak(ANGKA_KATA[state.tapCount] || String(state.tapCount));
      });
      return b;
    };

    if (q.jumlah > 10) {
      const g1 = document.createElement("div");
      g1.className = "ten-group";
      for (let i = 0; i < 10; i++) g1.appendChild(mk());
      const g2 = document.createElement("div");
      g2.className = "ten-group";
      for (let i = 10; i < q.jumlah; i++) g2.appendChild(mk());
      wrap.appendChild(g1);
      wrap.appendChild(g2);
    } else {
      for (let i = 0; i < q.jumlah; i++) wrap.appendChild(mk());
    }
    stage.appendChild(wrap);
  } else if (q.tipe === "urutan" || q.tipe === "pola") {
    if (q.ket) {
      const pill = document.createElement("div");
      pill.className = "count-hint";
      pill.textContent = q.ket;
      stage.appendChild(pill);
    }
    const row = document.createElement("div");
    row.className = "seq-row";
    (q.deret || []).forEach((v) => {
      const t = document.createElement("div");
      t.className = "seq-tile" + (v === null ? " blank" : "");
      t.textContent = v === null ? "?" : v;
      row.appendChild(t);
    });
    stage.appendChild(row);
  } else if (q.tipe === "banding") {
    const aIcon = escapeHtml(q.ikon);
    const aExtra = Math.max(0, Number(q.a) - 10);
    const bExtra = Math.max(0, Number(q.b) - 10);
    const row = document.createElement("div");
    row.className = "math-row";
    row.innerHTML = `
      <div class="math-box"><div class="math-num">${escapeHtml(q.a)}</div><div class="math-icons">${aIcon.repeat(Math.min(Number(q.a) || 0, 10))}${aExtra > 0 ? "<br>" + aIcon.repeat(aExtra) : ""}</div></div>
      <div class="seq-tile blank">?</div>
      <div class="math-box"><div class="math-num">${escapeHtml(q.b)}</div><div class="math-icons">${aIcon.repeat(Math.min(Number(q.b) || 0, 10))}${bExtra > 0 ? "<br>" + aIcon.repeat(bExtra) : ""}</div></div>
    `;
    stage.appendChild(row);
  } else if (q.tipe === "tambah") {
    const icon = escapeHtml(q.ikon);
    const row = document.createElement("div");
    row.className = "math-row";
    row.innerHTML = `
      <div class="math-box"><div class="math-num">${escapeHtml(q.a)}</div><div class="math-icons">${icon.repeat(Math.max(0, Number(q.a) || 0))}</div></div>
      <div class="math-op">+</div>
      <div class="math-box"><div class="math-num">${escapeHtml(q.b)}</div><div class="math-icons">${icon.repeat(Math.max(0, Number(q.b) || 0))}</div></div>
      <div class="math-op">=</div>
      <div class="seq-tile blank">?</div>
    `;
    stage.appendChild(row);
  } else if (q.tipe === "kurang") {
    const remain = Math.max(0, (Number(q.a) || 0) - (Number(q.b) || 0));
    const icon = escapeHtml(q.ikon);
    stage.innerHTML = `
      <div class="math-box">
        <div class="math-num">${escapeHtml(q.a)} - ${escapeHtml(q.b)} = ?</div>
        <div class="math-icons"><span>${icon.repeat(remain)}</span><span class="crossed">${icon.repeat(Math.max(0, Number(q.b) || 0))}</span></div>
      </div>
    `;
  } else if (q.tipe === "tambah_garis" || q.tipe === "kurang_garis") {
    const op = q.tipe === "tambah_garis" ? "+" : "-";
    const box = document.createElement("div");
    box.className = "math-box";
    box.innerHTML = `<div class="math-num">${escapeHtml(q.a)} ${op} ${escapeHtml(q.b)} = ?</div>`;
    stage.appendChild(box);
    const line = document.createElement("div");
    line.className = "number-line";
    for (let i = 0; i <= 20; i++) {
      const n = document.createElement("div");
      n.className = "nl-node" + (i === q.a ? " start" : "");
      n.textContent = i;
      line.appendChild(n);
    }
    stage.appendChild(line);
  } else if (q.tipe === "nilai_tempat") {
    stage.innerHTML = `<div class="math-box"><div class="math-num">${escapeHtml(q.rumus)}</div></div>`;
  } else {
    stage.innerHTML = `<div class="math-box"><div style="font-size:2.4rem;">${escapeHtml(q.ikon)}</div><div class="math-num">${escapeHtml(q.ekspresi)} = ?</div></div>`;
  }
}

function renderOptions(q) {
  const area = $("optionsArea");
  area.innerHTML = "";
  (q.opsi || []).forEach((opt) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "quiz-opt";
    b.textContent = opt;
    b.addEventListener("click", () => checkAnswer(opt, b, q));
    area.appendChild(b);
  });
}

function checkAnswer(chosen, btn, q) {
  if (state.answered) return;
  stopAudio();
  state.answered = true;
  const ok = String(chosen) === String(q.jawaban);

  document.querySelectorAll(".quiz-opt").forEach((b) => {
    b.disabled = true;
    if (String(b.textContent) === String(q.jawaban)) b.classList.add("correct");
  });

  if (ok) {
    btn.classList.add("correct");
    markQuestionCorrect(state.currentLevel, state.qIndex);
    const pill = $("questionDonePill");
    if (pill) pill.classList.remove("hidden");
    $("statusHint").textContent = `🎉 Pintar sekali! Jawabannya ${q.jawaban}.`;
    sfxOk();
    speak(`Benar! Jawabannya ${q.jawaban}.`);
  } else {
    btn.classList.add("wrong");
    $("statusHint").textContent = `😊 Hampir tepat! Jawaban yang benar ${q.jawaban}.`;
    sfxNo();
    speak(`Belum tepat. Jawaban yang benar ${q.jawaban}.`);
  }
}

function completeCurrentLevel() {
  const key = state.currentLevel;
  if (!key || !LEVEL_META[key]) return;
  const prevStars = getStarCount();
  const alreadyDone = Boolean(state.done[key]);
  state.done[key] = true;
  saveState(alreadyDone ? `Mengulang "${LEVEL_META[key].title}"` : `Menyelesaikan "${LEVEL_META[key].title}"`);
  updateStatsUI();

  const newStars = getStarCount();
  const newlyUnlocked = TROPHIES.find((t) => prevStars < t.req && newStars >= t.req);
  if (newlyUnlocked) {
    sfxFanfare();
    launchConfetti(54);
    showToast(`🎉 Piala Baru: ${newlyUnlocked.icon} ${newlyUnlocked.name}!`);
    speak(`Selamat! Kamu membuka piala ${newlyUnlocked.name}!`);
  } else {
    sfxOk();
    launchConfetti(42);
    showToast(alreadyDone
      ? `🎉 Hebat! ${LEVEL_META[key].title} selesai diulang!`
      : `⭐ Hebat! ${LEVEL_META[key].title} selesai!`);
    speak(alreadyDone ? "Hebat sekali! Latihan selesai!" : "Hebat sekali! Kamu mendapatkan bintang!");
  }
  clearTimeout(completeTimer);
  completeTimer = setTimeout(() => {
    if (currentView === "boardView" || currentView === "levelView") {
      showView("menuView");
    }
  }, 1200);
}

// Modal Piala
function openTrophyModal() {
  const stars = getStarCount();
  const grid = $("trophyGrid");
  grid.innerHTML = "";
  TROPHIES.forEach((t) => {
    const unlocked = stars >= t.req;
    const item = document.createElement("div");
    item.className = "trophy-item " + (unlocked ? "unlocked" : "locked");
    item.innerHTML = `
      <div class="trophy-icon">${t.icon}</div>
      <div class="trophy-info">
        <h4>${escapeHtml(t.name)}</h4>
        <p>${escapeHtml(t.desc)}</p>
      </div>
      <span class="trophy-status">${unlocked ? "Terbuka" : `${t.req} ⭐`}</span>
    `;
    grid.appendChild(item);
  });
  $("trophyModal").classList.remove("hidden");
}

// Bindings
$("btnBack").addEventListener("click", goBack);
$("brandHome").addEventListener("click", () => {
  stopAudio();
  if (currentView !== "menuView") showView("menuView");
  else window.location.href = "../../index.html";
});
$("btnStartLearn")?.addEventListener("click", () => { sfxClick(); showView("menuView"); });
$("btnStartBottom")?.addEventListener("click", () => { sfxClick(); showView("menuView"); });
$("btnScrollProfile")?.addEventListener("click", () => {
  $("profileSection")?.scrollIntoView({ behavior: "smooth" });
});

$("btnDetailSpeak").addEventListener("click", () => {
  const n = Number($("detailNum").textContent);
  const item = state.angkaData.find((x) => x.angka === n);
  if (item) speak(item.suara);
});

$("btnBoardFinish").addEventListener("click", completeCurrentLevel);

$("btnSpeak").addEventListener("click", () => {
  const q = state.questions[state.qIndex];
  if (q) {
    if (window.bacaSoalNusa) {
      window.bacaSoalNusa(q.tanya, q.opsi || [], {
        aktif: state.sfxOn,
        tombolElements: document.querySelectorAll("#optionsArea .quiz-opt")
      });
    } else {
      speak(q.tanya);
    }
  }
});

$("btnPrev").addEventListener("click", () => {
  stopAudio();
  if (state.qIndex > 0) {
    sfxClick();
    state.qIndex--;
    renderQuestion();
  }
});

$("btnNext").addEventListener("click", () => {
  stopAudio();
  sfxClick();
  if (state.qIndex + 1 < state.questions.length) {
    state.qIndex++;
    renderQuestion();
  } else {
    completeCurrentLevel();
  }
});

$("btnTrophy").addEventListener("click", () => { sfxClick(); openTrophyModal(); });
$("btnCloseTrophy").addEventListener("click", () => $("trophyModal").classList.add("hidden"));
$("trophyModal").addEventListener("click", (e) => {
  if (e.target === $("trophyModal")) $("trophyModal").classList.add("hidden");
});

$("btnSfx").addEventListener("click", () => {
  state.sfxOn = !state.sfxOn;
  localStorage.setItem("nusa_ayo_berhitung_sfx", state.sfxOn ? "on" : "off");
  updateSfxUI();
  if (!state.sfxOn) stopAudio();
  else sfxClick();
});

$("btnMusic").addEventListener("click", () => {
  const bgm = $("bgmHome");
  state.musicOn = !state.musicOn;
  if (state.musicOn) {
    bgm.volume = 0.25;
    bgm.play().then(() => {
      $("btnMusic").classList.remove("muted");
      showToast("🎵 Musik beranda aktif");
    }).catch(() => {
      state.musicOn = false;
      $("btnMusic").classList.add("muted");
      showToast("Ketuk tombol 🎵 sekali lagi untuk memutar lagu");
    });
  } else {
    bgm.pause();
    $("btnMusic").classList.add("muted");
  }
});

loadState();
updateSfxUI();
updateStatsUI();
(function restoreRoute() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (h.startsWith("level/")) {
    const lk = h.slice(6);
    if (LEVEL_META[lk]) { openLevel(lk); return; }
  } else if (h === "menu") {
    showView("menuView");
    return;
  }
  try {
    const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
    if (r && (r.view === "levelView" || r.view === "boardView") && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
      return;
    } else if (r && r.view === "menuView") {
      showView("menuView");
      return;
    }
  } catch (_) {}
  showView("menuView");
})();
