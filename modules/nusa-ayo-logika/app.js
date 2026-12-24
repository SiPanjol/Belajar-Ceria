/* ================= NUSA AYO LOGIKA v4 — MENU TEMATIK, PROGRES PER LEVEL, QUICK-JUMP & LOG AKTIVITAS ================= */

const LEVEL_KEYS = [
  "dasar", "level1", "level2", "level3", "level4",
  "level5", "level6", "level7", "level8", "level9", "level10"
];

const LEVEL_META = {
  dasar: {
    title: "Dasar: Pasangan Mini",
    badge: "Dasar",
    short: "Pasangan Mini",
    sub: "Ingat & buka 3 pasang kartu",
    icon: "🃏",
    cat: "memori",
    themeNum: 0,
    knownTotal: 3,
    unit: "Pasang",
    isMemory: true,
    tags: ["Memori", "3 Pasang"],
    previews: ["🃏", "❓", "✨"],
    file: "data/dasar.json"
  },
  level1: {
    title: "Level 1: Cari yang Berbeda",
    badge: "Level 1",
    short: "Cari yang Berbeda",
    sub: "Temukan 1 gambar yang beda",
    icon: "🔍",
    cat: "amati",
    themeNum: 1,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Visual", "Teliti"],
    previews: ["🍎", "🍎", "🍌"],
    file: "data/level1.json"
  },
  level2: {
    title: "Level 2: Cocokkan Bayangan",
    badge: "Level 2",
    short: "Cocokkan Bayangan",
    sub: "Tebak bentuk dari siluet hitam",
    icon: "👤",
    cat: "amati",
    themeNum: 2,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Siluet", "Bentuk"],
    previews: ["🐱", "👤", "✓"],
    file: "data/level2.json"
  },
  level3: {
    title: "Level 3: Lanjutkan Pola",
    badge: "Level 3",
    short: "Lanjutkan Pola",
    sub: "Lengkapi urutan ABAB & ABC",
    icon: "🔁",
    cat: "pola",
    themeNum: 3,
    knownTotal: 0,
    unit: "Soal",
    tags: ["ABAB", "ABC"],
    previews: ["🔴", "🔵", "?"],
    file: "data/level3.json"
  },
  level4: {
    title: "Level 4: Ukuran & Berat",
    badge: "Level 4",
    short: "Ukuran & Berat",
    sub: "Besar, kecil, tinggi & panjang",
    icon: "📏",
    cat: "pola",
    themeNum: 4,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Besar–Kecil", "Berat"],
    previews: ["🐘", "⚖️", "🐜"],
    file: "data/level4.json"
  },
  level5: {
    title: "Level 5: Kelompok Benda",
    badge: "Level 5",
    short: "Kelompok Benda",
    sub: "Buah, hewan, kendaraan & alam",
    icon: "🧺",
    cat: "konsep",
    themeNum: 5,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Kategori", "Alam"],
    previews: ["🍎", "🐶", "🚗"],
    file: "data/level5.json"
  },
  level6: {
    title: "Level 6: Pasangan Benda",
    badge: "Level 6",
    short: "Pasangan Benda",
    sub: "Hubungkan benda & fungsinya",
    icon: "🔗",
    cat: "konsep",
    themeNum: 6,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Fungsi", "Pasangan"],
    previews: ["☔", "🔗", "🌧️"],
    file: "data/level6.json"
  },
  level7: {
    title: "Level 7: Posisi & Arah",
    badge: "Level 7",
    short: "Posisi & Arah",
    sub: "Atas, bawah, kiri, kanan & dalam",
    icon: "🧭",
    cat: "pola",
    themeNum: 7,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Atas–Bawah", "Arah"],
    previews: ["⬆️", "⬅️", "➡️"],
    file: "data/level7.json"
  },
  level8: {
    title: "Level 8: Ingat Gambar (4x2)",
    badge: "Level 8",
    short: "Ingat Gambar (4x2)",
    sub: "Buka 4 pasang kartu memori",
    icon: "🧠",
    cat: "memori",
    themeNum: 8,
    knownTotal: 4,
    unit: "Pasang",
    isMemory: true,
    tags: ["Memori", "4 Pasang"],
    previews: ["🧠", "4×2", "🃏"],
    file: "data/level8.json"
  },
  level9: {
    title: "Level 9: Sebab & Akibat",
    badge: "Level 9",
    short: "Sebab & Akibat",
    sub: "Apa yang terjadi selanjutnya?",
    icon: "💡",
    cat: "konsep",
    themeNum: 9,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Alasan", "Logika"],
    previews: ["☁️", "➜", "☔"],
    file: "data/level9.json"
  },
  level10: {
    title: "Level 10: Tantangan Akhir",
    badge: "Level 10",
    short: "Tantangan Akhir",
    sub: "Campuran semua teka-teki logika",
    icon: "🏆",
    cat: "konsep",
    themeNum: 10,
    knownTotal: 0,
    unit: "Soal",
    tags: ["Campuran", "Juara"],
    previews: ["🧩", "💡", "🏆"],
    file: "data/level10.json"
  }
};

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Detektif Pemula", desc: "Selesaikan 1 level pertama", req: 1 },
  { id: "t2", icon: "🥈", name: "Pemikir Ceria", desc: "Selesaikan 3 level", req: 3 },
  { id: "t3", icon: "🥇", name: "Jagoan Pola", desc: "Selesaikan 6 level", req: 6 },
  { id: "t4", icon: "🏅", name: "Master Puzzle", desc: "Selesaikan 9 level", req: 9 },
  { id: "t5", icon: "🏆", name: "Juara Logika NUSA", desc: "Selesaikan semua 11 level", req: 11 }
];

const STORAGE_KEY = "nusa_ayo_logika_v1";
const META_KEY = "nusa_ayo_logika_meta_v1";
const SFX_KEY = "nusa_ayo_logika_sfx";
const ROUTE_KEY = "nusa_logika_route_v1";

const state = {
  done: {},
  sfxOn: localStorage.getItem(SFX_KEY) !== "off",
  musicOn: false,
  menuFilter: "all", // all | memori | amati | pola | konsep
  menuQuery: "",
  cache: {},
  currentLevel: null,
  currentIsMemory: false,
  questions: [],
  qIndex: 0,
  answered: false,
  memFlipped: [],
  memMatched: 0,
  memLocked: false,
  memTotal: 0
};

let completeTimer = null;
let memFlipTimer = null;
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
    window.syncNusaStar("logika", getStarCount(), activityDetail || undefined);
  }
}

function loadMeta() {
  try {
    const raw = JSON.parse(localStorage.getItem(META_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        lastLevel: raw.lastLevel && LEVEL_META[raw.lastLevel] ? raw.lastLevel : "",
        lastQIndex: Math.max(0, Number(raw.lastQIndex) || 0),
        lastTs: Number(raw.lastTs) || 0,
        totals: raw.totals && typeof raw.totals === "object" ? raw.totals : {},
        answeredOk: raw.answeredOk && typeof raw.answeredOk === "object" ? raw.answeredOk : {},
        bestMemMatched: raw.bestMemMatched && typeof raw.bestMemMatched === "object" ? raw.bestMemMatched : {}
      };
    }
  } catch (_) {}
  return { lastLevel: "", lastQIndex: 0, lastTs: 0, totals: {}, answeredOk: {}, bestMemMatched: {} };
}

function saveMeta(meta) {
  try {
    localStorage.setItem(META_KEY, JSON.stringify(meta));
  } catch (_) {}
}

function markLevelVisited(levelKey, qIdx = 0, totalCount = 0) {
  if (!LEVEL_META[levelKey]) return;
  const meta = loadMeta();
  meta.lastLevel = levelKey;
  meta.lastQIndex = Math.max(0, Number(qIdx) || 0);
  meta.lastTs = Date.now();
  if (totalCount > 0) meta.totals[levelKey] = totalCount;
  saveMeta(meta);
}

function markQuestionCorrect(levelKey, qIdx) {
  if (!levelKey || !LEVEL_META[levelKey]) return;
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

function markMemProgress(levelKey, matched, total) {
  if (!levelKey || !LEVEL_META[levelKey]) return;
  const meta = loadMeta();
  const prev = Number(meta.bestMemMatched[levelKey]) || 0;
  if (matched > prev) meta.bestMemMatched[levelKey] = matched;
  if (total > 0) meta.totals[levelKey] = total;
  meta.lastLevel = levelKey;
  meta.lastQIndex = 0;
  meta.lastTs = Date.now();
  saveMeta(meta);
}

function getLevelStats(levelKey, meta) {
  const info = LEVEL_META[levelKey];
  const isDone = Boolean(state.done[levelKey]);
  const total = Number((meta && meta.totals && meta.totals[levelKey]) || (info ? info.knownTotal : 0) || 0);
  let progressDone = 0;
  if (info && info.isMemory) {
    progressDone = Number(meta.bestMemMatched && meta.bestMemMatched[levelKey]) || 0;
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
  if ($("lgHeroLevelsDone")) {
    $("lgHeroLevelsDone").textContent = `${stars} / ${total} Level Selesai · 🏆 ${unlocked}/${TROPHIES.length}`;
  }
}

let audioCtx = null;
function playTone(freq = 520, dur = 0.12, type = "triangle", vol = 0.11) {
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

function sfxClick() { playTone(600, 0.07, "triangle", 0.09); }
function sfxOk() {
  playTone(523, 0.12, "triangle", 0.12);
  setTimeout(() => playTone(659, 0.12, "triangle", 0.12), 100);
  setTimeout(() => playTone(784, 0.2, "triangle", 0.12), 200);
}
function sfxNo() {
  playTone(250, 0.14, "sawtooth", 0.06);
  setTimeout(() => playTone(200, 0.18, "sawtooth", 0.06), 120);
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
  u.rate = 0.94;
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

function launchConfetti(count = 40) {
  const layer = $("confettiLayer");
  if (!layer) return;
  layer.innerHTML = "";
  const colors = ["#06b6d4", "#22c55e", "#f59e0b", "#ec4899", "#a855f7", "#fde047"];
  for (let i = 0; i < count; i++) {
    const p = document.createElement("span");
    p.className = "confetti-piece";
    p.style.left = `${Math.random() * 100}%`;
    p.style.background = colors[i % colors.length];
    p.style.animationDelay = `${Math.random() * 0.3}s`;
    layer.appendChild(p);
  }
  setTimeout(() => { layer.innerHTML = ""; }, 1900);
}

/* ================= MENU LEVEL PREMIUM (v4) ================= */
function renderResumeBanner(meta) {
  const wrap = $("lgResumeBanner");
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
    subText = `${lv.badge} · ${st.progressDone}/${st.total} ${lv.isMemory ? "pasang terbaik" : "soal benar"} (${pct}%)`;
  } else {
    subText = `${lv.badge} · Yuk lanjutkan teka-tekimu!`;
  }

  wrap.classList.remove("hidden");
  wrap.innerHTML = `
    <div class="lg-resume-card lg-theme-${lv.themeNum}" role="button" tabindex="0" aria-label="Lanjutkan ${escapeHtml(lv.short)}">
      <div class="lg-resume-thumb">${escapeHtml(lv.icon)}</div>
      <div class="lg-resume-info">
        <span class="lg-resume-pill">🧩 Lanjutkan Logika</span>
        <div class="lg-resume-title">${escapeHtml(lv.short)}</div>
        <div class="lg-resume-sub">${escapeHtml(subText)}</div>
      </div>
      <span class="lg-resume-btn">Lanjutkan →</span>
    </div>
  `;

  const card = wrap.querySelector(".lg-resume-card");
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
  const wrap = $("lgFilterChips");
  if (!wrap) return;
  const counts = {
    all: LEVEL_KEYS.length,
    memori: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "memori").length,
    amati: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "amati").length,
    pola: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "pola").length,
    konsep: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "konsep").length
  };
  const defs = [
    { id: "all", label: "Semua", count: counts.all },
    { id: "memori", label: "Memori", count: counts.memori },
    { id: "amati", label: "Visual", count: counts.amati },
    { id: "pola", label: "Pola & Ruang", count: counts.pola },
    { id: "konsep", label: "Kategori & Logika", count: counts.konsep }
  ];
  wrap.innerHTML = defs.map((d) => `
    <button type="button" class="lg-filter-chip${state.menuFilter === d.id ? " is-active" : ""}" data-lg-cat="${d.id}">
      ${d.label} <b>${d.count}</b>
    </button>
  `).join("");
  wrap.querySelectorAll("[data-lg-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxClick();
      state.menuFilter = btn.dataset.lgCat;
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
  });
}

function ensureFilterBar() {
  const bar = $("lgFilterBar");
  if (!bar) return;
  if (bar.dataset.ready === "1") {
    updateFilterChipsUI();
    return;
  }
  bar.dataset.ready = "1";
  bar.innerHTML = `
    <div class="lg-filter-group" id="lgFilterChips"></div>
    <div class="lg-search-wrap">
      <span class="lg-search-ico" aria-hidden="true">🔍</span>
      <input id="lgSearchInput" class="lg-search-input" type="search" placeholder="Cari puzzle logika..." autocomplete="off" />
    </div>
  `;
  const input = $("lgSearchInput");
  if (input) {
    input.addEventListener("input", (e) => {
      state.menuQuery = (e.target.value || "").trim().toLowerCase();
      renderMenuGridOnly();
    });
  }
  updateFilterChipsUI();
}

function renderMenuGridOnly() {
  const grid = $("lgMenuGrid");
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
      <div class="lg-empty-state">
        <div class="lg-empty-ico">🧩</div>
        <div class="lg-empty-title">Level logika tidak ditemukan</div>
        <p class="lg-empty-sub">Coba ganti kata pencarian atau pilih tab "Semua".</p>
        <button type="button" class="lg-reset-btn" id="lgResetFilter">Tampilkan Semua</button>
      </div>
    `;
    $("lgResetFilter")?.addEventListener("click", () => {
      state.menuFilter = "all";
      state.menuQuery = "";
      const s = $("lgSearchInput");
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
    const countChip = hasTotal ? `${st.total} ${lv.unit}` : "Puzzle Seru";
    const starPill = st.isDone ? "🏆 Lulus!" : (st.progressDone > 0 ? `🎯 ${st.progressDone}` : "⭐ 0");
    const progLeft = st.isDone
      ? (hasTotal ? `${st.total} / ${st.total} Selesai` : "Level selesai!")
      : (hasTotal
        ? `${st.progressDone} / ${st.total} ${lv.isMemory ? "Pasang" : "Benar"}`
        : "Belum dimulai");
    const progRight = st.isDone ? "100%" : (hasTotal ? `${pct}%` : "Baru");
    const ctaText = st.isDone ? "Ulangi →" : (st.progressDone > 0 ? "Lanjut →" : "Main →");
    const extraCount = hasTotal && st.total > lv.previews.length ? st.total - lv.previews.length : 0;

    return `
      <button type="button" class="lg-card lg-theme-${lv.themeNum}${st.isDone ? " is-complete" : ""}" data-level="${key}">
        <div class="lg-deco" aria-hidden="true"></div>
        <div class="lg-top">
          <div class="lg-top-left">
            <span class="lg-badge">${escapeHtml(lv.badge)}</span>
            <span class="lg-count-chip">${escapeHtml(countChip)}</span>
          </div>
          <span class="lg-star-pill">${starPill}</span>
        </div>
        <div class="lg-body">
          <div class="lg-icon">${escapeHtml(lv.icon)}</div>
          <div class="lg-text">
            <h3 class="lg-title">${escapeHtml(lv.short)}</h3>
            <p class="lg-sub">${escapeHtml(lv.sub)}</p>
            <div class="lg-tags">
              ${(lv.tags || []).map((tg) => `<span class="lg-tag">${escapeHtml(tg)}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="lg-preview-strip" aria-hidden="true">
          ${(lv.previews || []).map((pv, i) => `
            <span class="lg-mini-chip mc-${i}">${escapeHtml(pv)}</span>
          `).join("")}
          ${extraCount > 0 ? `<span class="lg-mini-more">+${extraCount}</span>` : ""}
          ${meta.lastLevel === key ? `<span class="lg-last-tag">Terakhir</span>` : ""}
        </div>
        <div class="lg-footer">
          <div class="lg-prog-wrap">
            <div class="lg-prog-row">
              <span class="lg-prog-text">${escapeHtml(progLeft)}</span>
              <span class="lg-prog-pct">${escapeHtml(progRight)}</span>
            </div>
            <div class="lg-prog-track"><span style="width:${pct}%"></span></div>
          </div>
          <span class="lg-cta">${ctaText}</span>
        </div>
      </button>
    `;
  }).join("");

  grid.querySelectorAll(".lg-card").forEach((card) => {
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

function renderLevelPills(activeKey) {
  const nav = $("lgLevelPills");
  if (!nav) return;
  nav.innerHTML = LEVEL_KEYS.map((key) => {
    const lv = LEVEL_META[key];
    const activeCls = key === activeKey ? " is-active" : "";
    const doneDot = state.done[key] && key !== activeKey ? " ✓" : "";
    return `
      <button type="button" class="lg-lv-pill lg-pill-${lv.themeNum}${activeCls}" data-lv-jump="${key}">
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

/* ================= NAVIGASI ================= */
function saveRoute(viewId, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: viewId, level: levelKey }));
  } catch (_) {}
  const hash = viewId === "levelView" && levelKey ? `#level/${levelKey}` : viewId === "menuView" ? "#menu" : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

let currentView = "homeView";
function showView(viewId) {
  clearTimeout(completeTimer);
  completeTimer = null;
  clearTimeout(memFlipTimer);
  memFlipTimer = null;
  if (viewId === "homeView") viewId = "menuView";
  currentView = viewId;
  ["homeView", "menuView", "levelView"].forEach((id) => {
    $(id).classList.toggle("hidden", id !== viewId);
  });
  $("btnBack").classList.toggle("hidden", viewId === "menuView");

  const headerTitle = $("headerTitle");
  if (headerTitle) {
    headerTitle.textContent = viewId === "levelView" && state.currentLevel && LEVEL_META[state.currentLevel]
      ? LEVEL_META[state.currentLevel].short
      : "NUSA Ayo Logika";
  }

  if (viewId === "menuView") {
    renderMenuCards();
  }
  saveRoute(viewId, viewId === "levelView" ? (state.currentLevel || "") : "");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goBack() {
  stopAudio();
  if (currentView === "levelView") showView("menuView");
  else showView("homeView");
}

async function openLevel(levelKey, opts = {}) {
  const meta = LEVEL_META[levelKey];
  if (!meta) return;
  stopAudio();
  clearTimeout(completeTimer);
  clearTimeout(memFlipTimer);
  state.currentLevel = levelKey;

  try {
    let data = state.cache[levelKey];
    if (!data) {
      const res = await fetch(meta.file);
      if (!res.ok) throw new Error("Gagal memuat file");
      data = await res.json();
      state.cache[levelKey] = data;
    }

    $("currentLevelTitle").textContent = meta.title;
    showView("levelView");
    renderLevelPills(levelKey);

    if (data && data.mode === "memory") {
      state.currentIsMemory = true;
      const pairCount = Array.isArray(data.pairs) ? data.pairs.length : 0;
      markLevelVisited(levelKey, 0, pairCount);
      renderMemoryGame(data);
    } else {
      state.currentIsMemory = false;
      state.questions = Array.isArray(data) ? data : [];
      const savedMeta = loadMeta();
      state.qIndex = opts.resume && savedMeta.lastLevel === levelKey && savedMeta.lastQIndex < state.questions.length
        ? savedMeta.lastQIndex
        : 0;
      markLevelVisited(levelKey, state.qIndex, state.questions.length);
      renderQuestion();
    }
  } catch (e) {
    showToast("Gagal memuat data level. Pastikan folder data/ tersedia.");
  }
}

function shuffle(arr) {
  const a = [...(arr || [])];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ================= PERMAINAN MEMORI ================= */
function renderMemoryGame(data) {
  clearTimeout(memFlipTimer);
  memFlipTimer = null;
  const stage = $("stageArea");
  const opts = $("optionsArea");
  const pill = $("questionDonePill");
  stage.innerHTML = "";
  opts.innerHTML = "";
  if (pill) pill.classList.toggle("hidden", !state.done[state.currentLevel]);

  const pairs = Array.isArray(data.pairs) ? data.pairs : [];
  $("questionText").textContent = data.tanya || "Temukan semua pasangan gambar yang sama!";
  $("progressText").textContent = `0 / ${pairs.length} pasang`;
  $("stageProgressFill").style.width = "0%";
  $("statusHint").textContent = "Ketuk kartu untuk melihat gambarnya!";
  $("btnPrev").disabled = true;
  $("btnNext").textContent = "Ulangi 🔄";
  speak(data.tanya || "Temukan semua pasangan gambar yang sama!");

  state.memFlipped = [];
  state.memMatched = 0;
  state.memLocked = false;
  state.memTotal = pairs.length;

  const deck = shuffle([...pairs, ...pairs]);
  const grid = document.createElement("div");
  grid.className = "mem-grid" + (deck.length > 6 ? " cols-4" : "");

  deck.forEach((sym, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mem-card";
    btn.dataset.sym = sym;
    btn.setAttribute("aria-label", `Kartu ${idx + 1}`);
    btn.textContent = "❓";
    btn.addEventListener("click", () => {
      if (state.memLocked || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;
      sfxClick();
      btn.classList.add("flipped");
      btn.textContent = sym;
      state.memFlipped.push(btn);

      if (state.memFlipped.length === 2) {
        const [a, b] = state.memFlipped;
        if (a.dataset.sym === b.dataset.sym) {
          a.classList.add("matched");
          b.classList.add("matched");
          state.memMatched++;
          state.memFlipped = [];
          markMemProgress(state.currentLevel, state.memMatched, state.memTotal);
          sfxOk();
          $("progressText").textContent = `${state.memMatched} / ${state.memTotal} pasang`;
          $("stageProgressFill").style.width = `${Math.round((state.memMatched / Math.max(1, state.memTotal)) * 100)}%`;
          if (state.memMatched === state.memTotal) {
            $("statusHint").textContent = "🎉 Hebat! Semua pasangan ketemu!";
            completeCurrentLevel();
          } else {
            $("statusHint").textContent = "Cocok! Ayo cari pasangan lainnya!";
          }
        } else {
          state.memLocked = true;
          sfxNo();
          $("statusHint").textContent = "Belum sama, coba ingat posisinya ya!";
          const activeLv = state.currentLevel;
          memFlipTimer = setTimeout(() => {
            if (state.currentLevel !== activeLv || !state.currentIsMemory) return;
            a.classList.remove("flipped");
            a.textContent = "❓";
            b.classList.remove("flipped");
            b.textContent = "❓";
            state.memFlipped = [];
            state.memLocked = false;
          }, 700);
        }
      }
    });
    grid.appendChild(btn);
  });
  stage.appendChild(grid);
}

/* ================= KUIS & TEKA-TEKI LOGIKA ================= */
function renderQuestion() {
  const q = state.questions[state.qIndex];
  if (!q) return;
  state.answered = false;
  const total = state.questions.length;
  const savedMeta = loadMeta();
  const okList = Array.isArray(savedMeta.answeredOk[state.currentLevel]) ? savedMeta.answeredOk[state.currentLevel] : [];
  const isOkBefore = okList.includes(String(state.qIndex));

  $("progressText").textContent = `${state.qIndex + 1} / ${total}`;
  $("stageProgressFill").style.width = `${Math.round(((state.qIndex + 1) / total) * 100)}%`;
  $("questionText").textContent = q.tanya;
  const pill = $("questionDonePill");
  if (pill) pill.classList.toggle("hidden", !isOkBefore);
  $("statusHint").textContent = "Pilih jawaban yang paling tepat ya!";
  $("btnPrev").disabled = state.qIndex === 0;
  $("btnNext").textContent = state.qIndex + 1 < total ? "Lanjut ➜" : "Selesai 🎉";

  markLevelVisited(state.currentLevel, state.qIndex, total);

  const stage = $("stageArea");
  const opts = $("optionsArea");
  stage.innerHTML = "";
  opts.innerHTML = "";

  if (q.items) {
    const grid = document.createElement("div");
    grid.className = "odd-grid";
    q.items.forEach((em) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "odd-btn";
      b.textContent = em;
      b.addEventListener("click", () => checkAnswer(em, b, q.jawaban, q.ket, ".odd-btn"));
      grid.appendChild(b);
    });
    stage.appendChild(grid);
  } else {
    if (q.target) {
      const sh = document.createElement("div");
      sh.className = "shadow-emoji";
      sh.id = "shadowTarget";
      sh.textContent = q.target;
      stage.appendChild(sh);
    } else if (q.pola) {
      const row = document.createElement("div");
      row.className = "pattern-row";
      q.pola.forEach((p) => {
        const t = document.createElement("div");
        t.className = "pattern-tile" + (p === "?" ? " blank" : "");
        t.textContent = p;
        row.appendChild(t);
      });
      stage.appendChild(row);
    } else if (q.visual === "between") {
      const row = document.createElement("div");
      row.className = "pattern-row";
      [q.left, q.mid, q.right].forEach((p) => {
        const t = document.createElement("div");
        t.className = "pattern-tile";
        t.textContent = p;
        row.appendChild(t);
      });
      stage.appendChild(row);
    } else if (q.visual) {
      const allowedPos = new Set(["top", "bottom", "left", "right", "inside"]);
      const posCls = allowedPos.has(String(q.visual)) ? String(q.visual) : "top";
      const scene = document.createElement("div");
      scene.className = "pos-scene";
      scene.innerHTML = `<div class="pos-box"></div><span class="pos-obj pos-${posCls}">${escapeHtml(q.obj)}</span>`;
      stage.appendChild(scene);
    } else if (q.ikon) {
      const ic = document.createElement("div");
      ic.style.fontSize = "4.2rem";
      ic.textContent = q.ikon;
      stage.appendChild(ic);
    } else {
      const ic = document.createElement("div");
      ic.style.fontSize = "3.4rem";
      ic.textContent = "🤔";
      stage.appendChild(ic);
    }

    const ans = q.jawaban || q.target;
    shuffle(q.opsi).forEach((opt) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt";
      b.textContent = opt;
      b.addEventListener("click", () => checkAnswer(opt, b, ans, q.ket, ".quiz-opt"));
      opts.appendChild(b);
    });
  }

  if (window.bacaSoalNusa) {
    const optBtns = opts.querySelectorAll(".quiz-opt");
    const optTexts = Array.from(optBtns).map((b) => b.textContent);
    window.bacaSoalNusa(q.tanya, optTexts, {
      aktif: state.sfxOn,
      tombolElements: optBtns
    });
  } else {
    speak(q.tanya);
  }
}

function checkAnswer(chosen, btn, answer, ket, selector) {
  if (state.answered) return;
  stopAudio();
  state.answered = true;
  const ok = String(chosen) === String(answer);
  const sh = $("shadowTarget");
  if (sh) sh.classList.add("revealed");

  document.querySelectorAll(selector).forEach((b) => {
    b.disabled = true;
    if (String(b.textContent) === String(answer)) b.classList.add("correct");
  });

  if (ok) {
    btn.classList.add("correct");
    markQuestionCorrect(state.currentLevel, state.qIndex);
    const pill = $("questionDonePill");
    if (pill) pill.classList.remove("hidden");
    $("statusHint").textContent = `🎉 Pintar sekali! ${ket || ""}`;
    sfxOk();
    speak("Benar! Pintar sekali!");
  } else {
    btn.classList.add("wrong");
    $("statusHint").textContent = `😊 Hampir tepat! Jawabannya ${answer}. ${ket || ""}`;
    sfxNo();
    speak(`Belum tepat. Jawabannya ${answer}.`);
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
    launchConfetti(40);
    showToast(alreadyDone
      ? `🎉 Hebat! ${LEVEL_META[key].title} selesai diulang!`
      : `⭐ Hebat! ${LEVEL_META[key].title} selesai!`);
    speak(alreadyDone ? "Hebat sekali! Latihan selesai!" : "Hebat sekali! Kamu mendapatkan bintang!");
  }

  clearTimeout(completeTimer);
  completeTimer = setTimeout(() => {
    if (currentView === "levelView") {
      showView("menuView");
    }
  }, 1250);
}

/* ================= MODAL PIALA ================= */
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

/* ================= BINDINGS ================= */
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

$("btnSpeak").addEventListener("click", () => {
  const optBtns = document.querySelectorAll("#optionsArea .quiz-opt");
  const optTexts = Array.from(optBtns).map((b) => b.textContent);
  if (window.bacaSoalNusa) {
    window.bacaSoalNusa($("questionText").textContent, optTexts, {
      aktif: state.sfxOn,
      tombolElements: optBtns
    });
  } else {
    speak($("questionText").textContent);
  }
});

$("btnPrev").addEventListener("click", () => {
  stopAudio();
  if (!state.currentIsMemory && state.qIndex > 0) {
    sfxClick();
    state.qIndex--;
    renderQuestion();
  }
});

$("btnNext").addEventListener("click", () => {
  stopAudio();
  sfxClick();
  if (state.currentIsMemory || state.currentLevel === "dasar" || state.currentLevel === "level8") {
    openLevel(state.currentLevel);
    return;
  }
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
  localStorage.setItem(SFX_KEY, state.sfxOn ? "on" : "off");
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
    if (r && r.view === "levelView" && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
      return;
    } else if (r && r.view === "menuView") {
      showView("menuView");
      return;
    }
  } catch (_) {}
  showView("menuView");
})();
