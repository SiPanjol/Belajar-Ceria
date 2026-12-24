/* ================= NUSA AYO BACA v11 — MENU TEMATIK, PROGRES PER LEVEL, QUICK-JUMP & LOG AKTIVITAS ================= */

const LEVEL_KEYS = [
  "az", "level1", "level2", "level3", "level4",
  "level5", "level6", "level7", "level8", "level9", "level10"
];

const LEVEL_META = {
  az: {
    title: "Papan Huruf A–Z",
    badge: "Pengenalan",
    short: "Papan A–Z",
    sub: "Huruf besar, kecil & bunyi awal",
    icon: "🔤",
    cat: "dasar",
    themeNum: 0,
    knownTotal: 26,
    unit: "Huruf",
    tags: ["Fonik", "Vokal & Konsonan"],
    previews: ["A a", "B b", "C c"],
    file: "data/az.json"
  },
  level1: {
    title: "Level 1: Huruf Vokal",
    badge: "Level 1",
    short: "Huruf Vokal",
    sub: "Bunyi dasar A, I, U, E, O",
    icon: "🍎",
    cat: "dasar",
    themeNum: 1,
    knownTotal: 5,
    unit: "Huruf",
    tags: ["Vokal", "Dasar"],
    previews: ["A", "I", "U"],
    file: "data/level1.json"
  },
  level2: {
    title: "Level 2: Suku Kata (KV)",
    badge: "Level 2",
    short: "Suku Kata (KV)",
    sub: "BA BI BU BE BO, MA MI MU...",
    icon: "🧩",
    cat: "dasar",
    themeNum: 2,
    knownTotal: 0,
    unit: "Deret",
    tags: ["KV", "Baca Semua"],
    previews: ["BA", "BI", "BU"],
    file: "data/level2.json"
  },
  level3: {
    title: "Level 3: 2 Suku Kata Mudah",
    badge: "Level 3",
    short: "2 Suku Kata Mudah",
    sub: "MAMA, BOLA, BUKU, SAPI",
    icon: "⚽",
    cat: "kata",
    themeNum: 3,
    knownTotal: 0,
    unit: "Kata",
    tags: ["2 Suku", "Karaoke"],
    previews: ["MA-MA", "BO-LA", "BU-KU"],
    file: "data/level3.json"
  },
  level4: {
    title: "Level 4: 2 Suku Kata Variasi",
    badge: "Level 4",
    short: "2 Suku Kata Variasi",
    sub: "IBU, INI, BAJU, TOPI, ROTI",
    icon: "👕",
    cat: "kata",
    themeNum: 4,
    knownTotal: 0,
    unit: "Kata",
    tags: ["2 Suku", "Variasi"],
    previews: ["BA-JU", "TO-PI", "RO-TI"],
    file: "data/level4.json"
  },
  level5: {
    title: "Level 5: 3 Suku Kata",
    badge: "Level 5",
    short: "3 Suku Kata",
    sub: "SEPEDA, SEPATU, KELAPA",
    icon: "🚲",
    cat: "kata",
    themeNum: 5,
    knownTotal: 0,
    unit: "Kata",
    tags: ["3 Suku", "Lancar"],
    previews: ["SE-PE-DA", "KE-LA-PA", "SE-PA-TU"],
    file: "data/level5.json"
  },
  level6: {
    title: "Level 6: Huruf Mati (KVK)",
    badge: "Level 6",
    short: "Huruf Mati (KVK)",
    sub: "BAN, TAS, JAM, BIS, POT",
    icon: "🎒",
    cat: "khusus",
    themeNum: 6,
    knownTotal: 0,
    unit: "Kata",
    tags: ["KVK", "Huruf Mati"],
    previews: ["BAN", "TAS", "JAM"],
    file: "data/level6.json"
  },
  level7: {
    title: "Level 7: Gabungan NG/NY/SY/KH",
    badge: "Level 7",
    short: "NG / NY / SY / KH",
    sub: "BUNGA, KUCING, PENYU",
    icon: "🐱",
    cat: "khusus",
    themeNum: 7,
    knownTotal: 0,
    unit: "Kata",
    tags: ["NG / NY", "SY / KH"],
    previews: ["BU-NGA", "KU-CING", "PE-NYU"],
    file: "data/level7.json"
  },
  level8: {
    title: "Level 8: Diftong AI/AU/OI",
    badge: "Level 8",
    short: "Diftong AI / AU / OI",
    sub: "PULAU, SUNGAI, CABAI",
    icon: "🏝️",
    cat: "khusus",
    themeNum: 8,
    knownTotal: 0,
    unit: "Kata",
    tags: ["AI / AU", "OI"],
    previews: ["PU-LAU", "SU-NGAI", "CA-BAI"],
    file: "data/level8.json"
  },
  level9: {
    title: "Level 9: Kalimat Pendek",
    badge: "Level 9",
    short: "Kalimat Pendek",
    sub: "Baca 2–3 kata bergambar",
    icon: "🗣️",
    cat: "cerita",
    themeNum: 9,
    knownTotal: 0,
    unit: "Kalimat",
    tags: ["Kalimat", "Bergambar"],
    previews: ["🗣️", "2–3", "Kata"],
    file: "data/level9.json"
  },
  level10: {
    title: "Level 10: Cerita Mini",
    badge: "Level 10",
    short: "Cerita Mini",
    sub: "2–3 kalimat & tanya jawab",
    icon: "📘",
    cat: "cerita",
    themeNum: 10,
    knownTotal: 0,
    unit: "Cerita",
    tags: ["Cerita", "Tanya Jawab"],
    previews: ["📘", "❓", "⭐"],
    file: "data/level10.json"
  }
};

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Pembaca Pemula", req: 3 },
  { id: "t2", icon: "🥈", name: "Jagoan Vokal", req: 10 },
  { id: "t3", icon: "🥇", name: "Raja Suku Kata", req: 20 },
  { id: "t4", icon: "🏆", name: "Bintang Membaca", req: 35 },
  { id: "t5", icon: "👑", name: "Juara PAUD", req: 50 }
];

const PROGRESS_KEY = "paud_baca_progress_v1";
const ROUTE_KEY = "nusa_membaca_route_v1";

function loadProgressData() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        lastLevel: raw.lastLevel && LEVEL_META[raw.lastLevel] ? raw.lastLevel : "",
        lastIndex: Math.max(0, Number(raw.lastIndex) || 0),
        lastSeriesIndex: Math.max(0, Number(raw.lastSeriesIndex) || 0),
        lastMode: raw.lastMode === "quiz" ? "quiz" : "learn",
        lastTs: Number(raw.lastTs) || 0,
        levels: raw.levels && typeof raw.levels === "object" ? raw.levels : {}
      };
    }
  } catch (_) {}
  return { lastLevel: "", lastIndex: 0, lastSeriesIndex: 0, lastMode: "learn", lastTs: 0, levels: {} };
}

function saveProgressData(data) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(data));
  } catch (_) {}
}

function getLevelProgress(prog, key) {
  const rec = (prog.levels && prog.levels[key]) || {};
  const meta = LEVEL_META[key];
  const doneArr = Array.isArray(rec.done) ? rec.done : [];
  const total = Number(rec.total) || (meta ? meta.knownTotal : 0) || 0;
  const stars = Number(rec.stars) || 0;
  return { doneArr, done: doneArr.length, total, stars };
}

function markLevelVisited(key, idx = 0, seriesIdx = 0, mode = "learn", total = 0) {
  if (!LEVEL_META[key]) return;
  const prog = loadProgressData();
  if (!prog.levels[key]) prog.levels[key] = { stars: 0, done: [], total: 0 };
  if (total > 0) prog.levels[key].total = total;
  prog.lastLevel = key;
  prog.lastIndex = Math.max(0, Number(idx) || 0);
  prog.lastSeriesIndex = Math.max(0, Number(seriesIdx) || 0);
  prog.lastMode = mode === "quiz" ? "quiz" : "learn";
  prog.lastTs = Date.now();
  saveProgressData(prog);
}

function markItemDone(key, itemId, addLevelStars = 0) {
  if (!key || !LEVEL_META[key]) return false;
  const prog = loadProgressData();
  if (!prog.levels[key]) prog.levels[key] = { stars: 0, done: [], total: 0 };
  const lv = prog.levels[key];
  if (!Array.isArray(lv.done)) lv.done = [];
  const idStr = String(itemId);
  let newlyAdded = false;
  if (idStr !== "" && !lv.done.includes(idStr)) {
    lv.done.push(idStr);
    newlyAdded = true;
  }
  if (addLevelStars > 0) {
    lv.stars = (Number(lv.stars) || 0) + addLevelStars;
  }
  prog.lastLevel = key;
  prog.lastTs = Date.now();
  saveProgressData(prog);
  return newlyAdded;
}

function escapeHtml(str) {
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const state = {
  screen: "home", // "home" | "menu" | "level"
  currentLevel: null,
  mode: "learn",
  menuFilter: "all", // "all" | "dasar" | "kata" | "khusus" | "cerita"
  menuQuery: "",
  azFilter: "all",
  cache: {},
  itemIndex: 0,
  seriesIndex: 0,
  stars: Number(localStorage.getItem("paud_baca_stars") || 0),
  sfxEnabled: localStorage.getItem("paud_baca_sfx") !== "off",
  musicEnabled: localStorage.getItem("paud_baca_music") !== "off",
  quizQuestion: null,
  quizLocked: false
};

// Token untuk menghentikan rangkaian audio karaoke/cerita ketika user berpindah layar
let playSeqId = 0;

function stopSpeechAndSeq() {
  playSeqId++;
  if (window.hentikanSuaraNusa) window.hentikanSuaraNusa();
  window.speechSynthesis?.cancel();
}

const els = {
  bgmHome: document.getElementById("bgmHome"),
  homeView: document.getElementById("homeView"),
  menuView: document.getElementById("menuView"),
  levelView: document.getElementById("levelView"),
  brandHome: document.getElementById("brandHome"),
  btnBack: document.getElementById("btnBack"),
  btnStartLearn: document.getElementById("btnStartLearn"),
  btnStartBottom: document.getElementById("btnStartBottom"),
  btnScrollProfile: document.getElementById("btnScrollProfile"),
  profileSection: document.getElementById("profileSection"),
  btnMusic: document.getElementById("btnMusic"),
  btnSfx: document.getElementById("btnSfx"),
  btnTrophy: document.getElementById("btnTrophy"),
  trophyModal: document.getElementById("trophyModal"),
  btnCloseTrophy: document.getElementById("btnCloseTrophy"),
  trophyGrid: document.getElementById("trophyGrid"),
  headerTitle: document.getElementById("headerTitle"),
  starCount: document.getElementById("starCount"),
  statStars: document.getElementById("statStars"),
  statTrophyUnlocked: document.getElementById("statTrophyUnlocked"),
  homeProgressFill: document.getElementById("homeProgressFill"),
  heroProgressLabel: document.getElementById("heroProgressLabel"),
  mbHeroLevelsDone: document.getElementById("mbHeroLevelsDone"),
  mbResumeBanner: document.getElementById("mbResumeBanner"),
  mbFilterBar: document.getElementById("mbFilterBar"),
  mbMenuGrid: document.getElementById("mbMenuGrid"),
  mbLevelPills: document.getElementById("mbLevelPills"),
  tabLearn: document.getElementById("tabLearn"),
  tabQuiz: document.getElementById("tabQuiz"),
  loadingBox: document.getElementById("loadingBox"),
  levelContent: document.getElementById("levelContent"),
  confettiLayer: document.getElementById("confettiLayer"),
  toast: document.getElementById("toast")
};

// --- Musik Latar Beranda (musik_beranda.mp3) ---
els.bgmHome.volume = 0.5;
let bgmUnlocked = false;

function updateMusicUI() {
  els.btnMusic.textContent = state.musicEnabled ? "🎵" : "🔇";
  els.btnMusic.classList.toggle("muted", !state.musicEnabled);
}
updateMusicUI();

function tryPlayBgm(showError = false) {
  const shouldPlay =
    state.musicEnabled && (state.screen === "home" || state.screen === "menu");
  if (!shouldPlay) {
    els.bgmHome.pause();
    return;
  }
  const p = els.bgmHome.play();
  if (p !== undefined) {
    p.then(() => {
      bgmUnlocked = true;
    }).catch((err) => {
      console.warn("BGM gagal diputar:", err.name, err.message);
      if (showError) {
        if (err.name === "NotSupportedError") {
          showToast("File musik_beranda.mp3 tidak ditemukan / format salah");
        } else {
          showToast("Ketuk tombol 🎵 sekali lagi untuk memutar lagu");
        }
      }
    });
  }
}

function syncBgm() {
  tryPlayBgm(false);
}

els.bgmHome.addEventListener("error", () => {
  console.error("Audio error: cek lokasi & nama file musik_beranda.mp3");
  showToast("musik_beranda.mp3 belum terbaca di folder");
});

els.btnMusic.addEventListener("click", (e) => {
  e.stopPropagation();
  state.musicEnabled = !state.musicEnabled;
  localStorage.setItem("paud_baca_music", state.musicEnabled ? "on" : "off");
  updateMusicUI();
  if (state.musicEnabled) tryPlayBgm(true);
  else els.bgmHome.pause();
  if (state.sfxEnabled) sfx.pop();
});

function unlockBgmOnFirstGesture() {
  if (bgmUnlocked) return;
  if (state.musicEnabled && (state.screen === "home" || state.screen === "menu")) {
    tryPlayBgm(false);
  }
}
document.addEventListener("click", unlockBgmOnFirstGesture, { once: true });
document.addEventListener("touchstart", unlockBgmOnFirstGesture, { once: true });

// --- Efek Suara (Web Audio API) ---
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration = 0.12, type = "sine", delay = 0, vol = 0.14) {
  if (!state.sfxEnabled) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(vol, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

const sfx = {
  pop: () => playTone(520, 0.08, "triangle", 0, 0.12),
  success: () => {
    playTone(523.25, 0.12, "triangle", 0, 0.14);
    playTone(659.25, 0.14, "triangle", 0.09, 0.14);
    playTone(783.99, 0.22, "triangle", 0.18, 0.16);
  },
  wrong: () => {
    playTone(260, 0.14, "sine", 0, 0.12);
    playTone(210, 0.2, "sine", 0.12, 0.12);
  },
  fanfare: () => {
    playTone(523.25, 0.12, "triangle", 0, 0.16);
    playTone(659.25, 0.12, "triangle", 0.1, 0.16);
    playTone(783.99, 0.12, "triangle", 0.2, 0.16);
    playTone(1046.5, 0.35, "triangle", 0.32, 0.18);
  }
};

function updateSfxUI() {
  els.btnSfx.textContent = state.sfxEnabled ? "🔊" : "🔇";
  els.btnSfx.classList.toggle("muted", !state.sfxEnabled);
}
updateSfxUI();

els.btnSfx.addEventListener("click", () => {
  state.sfxEnabled = !state.sfxEnabled;
  localStorage.setItem("paud_baca_sfx", state.sfxEnabled ? "on" : "off");
  updateSfxUI();
  if (state.sfxEnabled) sfx.pop();
});

// --- Bintang, Piala & Statistik Hero ---
function countCompletedLevels(prog) {
  let completed = 0;
  LEVEL_KEYS.forEach((k) => {
    const lp = getLevelProgress(prog, k);
    if (lp.total > 0 && lp.done >= lp.total) completed++;
  });
  return completed;
}

function updateStarUI() {
  els.starCount.textContent = state.stars;
  if (els.statStars) els.statStars.textContent = state.stars;
  const unlockedCount = TROPHIES.filter((t) => state.stars >= t.req).length;
  if (els.statTrophyUnlocked) els.statTrophyUnlocked.textContent = `${unlockedCount}/${TROPHIES.length}`;

  const target = Math.max(10, Math.ceil((state.stars + 1) / 10) * 10);
  const currentInTier = state.stars % 10;
  const pct = state.stars > 0 && currentInTier === 0 ? 100 : (currentInTier / 10) * 100;
  if (els.homeProgressFill) els.homeProgressFill.style.width = `${pct}%`;
  if (els.heroProgressLabel) els.heroProgressLabel.textContent = `${state.stars} / ${target} ⭐`;

  if (els.mbHeroLevelsDone) {
    const prog = loadProgressData();
    const lvDone = countCompletedLevels(prog);
    els.mbHeroLevelsDone.textContent = `${lvDone} / ${LEVEL_KEYS.length} Level Selesai · 🏆 ${unlockedCount}/${TROPHIES.length}`;
  }
}
updateStarUI();

function renderTrophies() {
  els.trophyGrid.innerHTML = TROPHIES.map((t) => {
    const unlocked = state.stars >= t.req;
    return `
      <div class="trophy-item ${unlocked ? "unlocked" : "locked"}">
        <div class="trophy-icon">${t.icon}</div>
        <div class="trophy-info">
          <h4>${escapeHtml(t.name)}</h4>
          <p>Butuh ${t.req} bintang</p>
        </div>
        <span class="trophy-status">${unlocked ? "Terbuka" : `${state.stars}/${t.req}`}</span>
      </div>
    `;
  }).join("");
}

els.btnTrophy.addEventListener("click", () => {
  sfx.pop();
  renderTrophies();
  els.trophyModal.classList.remove("hidden");
});

els.btnCloseTrophy.addEventListener("click", () => {
  sfx.pop();
  els.trophyModal.classList.add("hidden");
});

els.trophyModal.addEventListener("click", (e) => {
  if (e.target === els.trophyModal) els.trophyModal.classList.add("hidden");
});

// --- Efek Konfeti ---
function launchConfetti(count = 28) {
  const colors = ["#22c55e", "#facc15", "#3b82f6", "#f97316", "#ec4899", "#a855f7"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDuration = `${1 + Math.random() * 0.7}s`;
    piece.style.animationDelay = `${Math.random() * 0.15}s`;
    els.confettiLayer.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

// --- Audio Suara (Web Speech API id-ID) ---
function speak(text, rate = 0.85, onEnd = null) {
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "id-ID";
  u.rate = rate;
  u.pitch = 1.08;
  const voices = window.speechSynthesis.getVoices();
  const idVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes("id"));
  if (idVoice) u.voice = idVoice;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

function addStar(amount = 1, message = "Hebat! +1 Bintang ⭐", opts = {}) {
  const prevStars = state.stars;
  state.stars += amount;
  localStorage.setItem("paud_baca_stars", String(state.stars));

  const levelKey = opts.levelKey || state.currentLevel || "";
  if (levelKey && LEVEL_META[levelKey]) {
    markLevelVisited(
      levelKey,
      opts.itemIndex !== undefined ? opts.itemIndex : state.itemIndex,
      opts.seriesIndex !== undefined ? opts.seriesIndex : state.seriesIndex,
      state.mode
    );
    markItemDone(levelKey, opts.doneId !== undefined ? opts.doneId : "", amount);
  }

  const detail = opts.detail || (levelKey && LEVEL_META[levelKey]
    ? `${LEVEL_META[levelKey].short} (+${amount} ⭐)`
    : message);

  if (window.syncNusaStar) {
    window.syncNusaStar("membaca", state.stars, detail);
  }
  updateStarUI();

  const newlyUnlocked = TROPHIES.find((t) => prevStars < t.req && state.stars >= t.req);
  if (newlyUnlocked) {
    sfx.fanfare();
    launchConfetti(48);
    showToast(`🎉 Piala Baru: ${newlyUnlocked.icon} ${newlyUnlocked.name}!`);
  } else {
    sfx.success();
    launchConfetti(26);
    showToast(message);
  }
}

let toastTimer;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2200);
}

// --- Render Menu Level Premium (Resume Banner, Filter, 11 Tema Warna, Preview Kartu) ---
function renderResumeBanner(prog) {
  if (!els.mbResumeBanner) return;
  const key = prog.lastLevel;
  if (!key || !LEVEL_META[key]) {
    els.mbResumeBanner.classList.add("hidden");
    els.mbResumeBanner.innerHTML = "";
    return;
  }
  const meta = LEVEL_META[key];
  const lp = getLevelProgress(prog, key);
  const pct = lp.total > 0 ? Math.min(100, Math.round((lp.done / lp.total) * 100)) : 0;
  const subText = lp.total > 0
    ? `${meta.badge} · ${lp.done}/${lp.total} selesai (${pct}%)`
    : `${meta.badge} · ⭐ ${lp.stars} bintang terkumpul`;

  els.mbResumeBanner.classList.remove("hidden");
  els.mbResumeBanner.innerHTML = `
    <div class="mb-resume-card mb-theme-${meta.themeNum}" role="button" tabindex="0" aria-label="Lanjutkan ${escapeHtml(meta.short)}">
      <div class="mb-resume-thumb">${escapeHtml(meta.icon)}</div>
      <div class="mb-resume-info">
        <span class="mb-resume-pill">📖 Lanjutkan Membaca</span>
        <div class="mb-resume-title">${escapeHtml(meta.short)}</div>
        <div class="mb-resume-sub">${escapeHtml(subText)}</div>
      </div>
      <span class="mb-resume-btn">Lanjutkan →</span>
    </div>
  `;

  const card = els.mbResumeBanner.querySelector(".mb-resume-card");
  const go = () => {
    sfx.pop();
    openLevel(key, { resume: true });
  };
  card.addEventListener("click", go);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
  });
}

function updateFilterChipsUI() {
  const wrap = document.getElementById("mbFilterChips");
  if (!wrap) return;
  const counts = {
    all: LEVEL_KEYS.length,
    dasar: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "dasar").length,
    kata: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "kata").length,
    khusus: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "khusus").length,
    cerita: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "cerita").length
  };
  const defs = [
    { id: "all", label: "Semua", count: counts.all },
    { id: "dasar", label: "Dasar", count: counts.dasar },
    { id: "kata", label: "Rangkai Kata", count: counts.kata },
    { id: "khusus", label: "Bunyi Khusus", count: counts.khusus },
    { id: "cerita", label: "Cerita", count: counts.cerita }
  ];
  wrap.innerHTML = defs.map((d) => `
    <button type="button" class="mb-filter-chip${state.menuFilter === d.id ? " is-active" : ""}" data-mb-cat="${d.id}">
      ${d.label} <b>${d.count}</b>
    </button>
  `).join("");
  wrap.querySelectorAll("[data-mb-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.pop();
      state.menuFilter = btn.dataset.mbCat;
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
  });
}

function ensureFilterBar() {
  if (!els.mbFilterBar) return;
  if (els.mbFilterBar.dataset.ready === "1") {
    updateFilterChipsUI();
    return;
  }
  els.mbFilterBar.dataset.ready = "1";
  els.mbFilterBar.innerHTML = `
    <div class="mb-filter-group" id="mbFilterChips"></div>
    <div class="mb-search-wrap">
      <span class="mb-search-ico" aria-hidden="true">🔍</span>
      <input id="mbSearchInput" class="mb-search-input" type="search" placeholder="Cari materi membaca..." autocomplete="off" />
    </div>
  `;
  const input = document.getElementById("mbSearchInput");
  if (input) {
    input.addEventListener("input", (e) => {
      state.menuQuery = (e.target.value || "").trim().toLowerCase();
      renderMenuGridOnly();
    });
  }
  updateFilterChipsUI();
}

function renderMenuGridOnly() {
  if (!els.mbMenuGrid) return;
  const prog = loadProgressData();
  const filteredKeys = LEVEL_KEYS.filter((k) => {
    const m = LEVEL_META[k];
    if (state.menuFilter !== "all" && m.cat !== state.menuFilter) return false;
    if (state.menuQuery) {
      const hay = `${m.badge} ${m.short} ${m.sub} ${(m.tags || []).join(" ")}`.toLowerCase();
      if (!hay.includes(state.menuQuery)) return false;
    }
    return true;
  });

  if (!filteredKeys.length) {
    els.mbMenuGrid.innerHTML = `
      <div class="mb-empty-state">
        <div class="mb-empty-ico">📖</div>
        <div class="mb-empty-title">Materi tidak ditemukan</div>
        <p class="mb-empty-sub">Coba ganti kata pencarian atau pilih tab "Semua".</p>
        <button type="button" class="mb-reset-btn" id="mbResetFilter">Tampilkan Semua</button>
      </div>
    `;
    document.getElementById("mbResetFilter")?.addEventListener("click", () => {
      state.menuFilter = "all";
      state.menuQuery = "";
      const s = document.getElementById("mbSearchInput");
      if (s) s.value = "";
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
    return;
  }

  els.mbMenuGrid.innerHTML = filteredKeys.map((key) => {
    const meta = LEVEL_META[key];
    const lp = getLevelProgress(prog, key);
    const hasTotal = lp.total > 0;
    const isComplete = hasTotal && lp.done >= lp.total;
    const pct = hasTotal ? Math.min(100, Math.round((lp.done / lp.total) * 100)) : Math.min(100, lp.stars * 10);
    const countChip = hasTotal ? `${lp.total} ${meta.unit}` : "Belajar & Kuis";
    const starPill = isComplete ? "🏆 Lulus!" : `⭐ ${lp.stars}`;
    const progLeft = hasTotal ? `${lp.done} / ${lp.total} Selesai` : (lp.stars > 0 ? `${lp.stars} Bintang diraih` : "Belum dimulai");
    const progRight = hasTotal ? `${pct}%` : (lp.stars > 0 ? "Aktif" : "Baru");
    const ctaText = isComplete ? "Ulangi →" : (lp.done > 0 || lp.stars > 0 ? "Lanjut →" : "Mulai →");
    const extraCount = hasTotal && lp.total > meta.previews.length ? lp.total - meta.previews.length : 0;

    return `
      <button type="button" class="mb-card mb-theme-${meta.themeNum}${isComplete ? " is-complete" : ""}" data-level="${key}">
        <div class="mb-deco" aria-hidden="true"></div>
        <div class="mb-top">
          <div class="mb-top-left">
            <span class="mb-badge">${escapeHtml(meta.badge)}</span>
            <span class="mb-count-chip">${escapeHtml(countChip)}</span>
          </div>
          <span class="mb-star-pill">${starPill}</span>
        </div>
        <div class="mb-body">
          <div class="mb-icon">${escapeHtml(meta.icon)}</div>
          <div class="mb-text">
            <h3 class="mb-title">${escapeHtml(meta.short)}</h3>
            <p class="mb-sub">${escapeHtml(meta.sub)}</p>
            <div class="mb-tags">
              ${(meta.tags || []).map((tg) => `<span class="mb-tag">${escapeHtml(tg)}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="mb-preview-strip" aria-hidden="true">
          ${(meta.previews || []).map((pv, i) => `
            <span class="mb-mini-chip mc-${i}">${escapeHtml(pv)}</span>
          `).join("")}
          ${extraCount > 0 ? `<span class="mb-mini-more">+${extraCount}</span>` : ""}
          ${prog.lastLevel === key ? `<span class="mb-last-tag">Terakhir</span>` : ""}
        </div>
        <div class="mb-footer">
          <div class="mb-prog-wrap">
            <div class="mb-prog-row">
              <span class="mb-prog-text">${escapeHtml(progLeft)}</span>
              <span class="mb-prog-pct">${escapeHtml(progRight)}</span>
            </div>
            <div class="mb-prog-track"><span style="width:${pct}%"></span></div>
          </div>
          <span class="mb-cta">${ctaText}</span>
        </div>
      </button>
    `;
  }).join("");

  els.mbMenuGrid.querySelectorAll(".mb-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.pop();
      openLevel(btn.dataset.level);
    });
  });
}

function renderMenuCards() {
  const prog = loadProgressData();
  renderResumeBanner(prog);
  ensureFilterBar();
  renderMenuGridOnly();
  updateStarUI();
}

function renderLevelPills(activeKey) {
  if (!els.mbLevelPills) return;
  els.mbLevelPills.innerHTML = LEVEL_KEYS.map((key) => {
    const meta = LEVEL_META[key];
    const activeCls = key === activeKey ? " is-active" : "";
    return `
      <button type="button" class="mb-lv-pill mb-pill-${meta.themeNum}${activeCls}" data-lv-jump="${key}">
        <span>${escapeHtml(meta.icon)}</span>
        <span>${escapeHtml(meta.badge)}</span>
      </button>
    `;
  }).join("");

  els.mbLevelPills.querySelectorAll("[data-lv-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lvJump;
      if (target && target !== state.currentLevel) {
        sfx.pop();
        openLevel(target);
      }
    });
  });

  const activePill = els.mbLevelPills.querySelector(".is-active");
  if (activePill && typeof activePill.scrollIntoView === "function") {
    activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

// --- Navigasi Antar Halaman ---
function saveRoute(screenName, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: screenName, level: levelKey }));
  } catch (_) {}
  const hash = screenName === "level" && levelKey ? `#level/${levelKey}` : screenName === "menu" ? "#menu" : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

function showScreen(screenName, title = "NUSA Ayo Baca") {
  if (screenName === "home") { screenName = "menu"; title = "NUSA Ayo Baca"; }
  stopSpeechAndSeq();
  state.screen = screenName;
  els.homeView.classList.toggle("hidden", true);
  els.menuView.classList.toggle("hidden", screenName !== "menu");
  els.levelView.classList.toggle("hidden", screenName !== "level");
  els.btnBack.classList.toggle("hidden", screenName === "menu");
  els.headerTitle.textContent = title;
  if (screenName === "menu") {
    renderMenuCards();
  }
  saveRoute(screenName, screenName === "level" ? state.currentLevel || "" : "");
  syncBgm();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.brandHome.addEventListener("click", () => {
  sfx.pop();
  if (state.screen === "level") {
    state.currentLevel = null;
    showScreen("menu", "NUSA Ayo Baca");
  } else {
    window.location.href = "../../index.html";
  }
});

els.btnStartLearn?.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level");
});

els.btnStartBottom?.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level");
});

els.btnScrollProfile?.addEventListener("click", () => {
  sfx.pop();
  els.profileSection?.scrollIntoView({ behavior: "smooth" });
});

els.btnBack.addEventListener("click", () => {
  sfx.pop();
  if (state.screen === "level") {
    state.currentLevel = null;
    showScreen("menu", "Pilih Level");
  } else {
    showScreen("home", "NUSA Ayo Baca");
  }
});

els.tabLearn.addEventListener("click", () => {
  sfx.pop();
  setMode("learn");
});

els.tabQuiz.addEventListener("click", () => {
  sfx.pop();
  setMode("quiz");
});

// --- Lazy Load JSON ---
async function loadLevelData(levelKey) {
  if (state.cache[levelKey]) return state.cache[levelKey];
  els.loadingBox.classList.remove("hidden");
  els.levelContent.innerHTML = "";
  const res = await fetch(LEVEL_META[levelKey].file);
  if (!res.ok) throw new Error(`Gagal memuat ${LEVEL_META[levelKey].file}`);
  const data = await res.json();
  state.cache[levelKey] = data;
  els.loadingBox.classList.add("hidden");
  return data;
}

async function openLevel(levelKey, opts = {}) {
  if (!LEVEL_META[levelKey]) return;
  state.currentLevel = levelKey;
  state.azFilter = "all";
  const prog = loadProgressData();
  const isResume = Boolean(opts.resume && prog.lastLevel === levelKey);
  state.itemIndex = isResume ? prog.lastIndex : 0;
  state.seriesIndex = isResume ? prog.lastSeriesIndex : 0;

  showScreen("level", LEVEL_META[levelKey].title);
  renderLevelPills(levelKey);

  try {
    const data = await loadLevelData(levelKey);
    const total = Array.isArray(data) ? data.length : 0;
    if (levelKey === "level2") {
      if (total > 0 && state.seriesIndex >= total) state.seriesIndex = 0;
    } else if (total > 0 && state.itemIndex >= total) {
      state.itemIndex = 0;
    }
    markLevelVisited(levelKey, state.itemIndex, state.seriesIndex, isResume ? prog.lastMode : "learn", total);
    setMode(isResume ? prog.lastMode : "learn");
  } catch (err) {
    els.loadingBox.classList.add("hidden");
    els.levelContent.innerHTML = `<div class="stage-card"><p>Gagal membuka file data. Pastikan aplikasi dijalankan lewat server (GitHub Pages / Cloudflare Pages / Live Server).</p></div>`;
  }
}

function setMode(mode) {
  stopSpeechAndSeq();
  state.mode = mode;
  els.tabLearn.classList.toggle("active", mode === "learn");
  els.tabQuiz.classList.toggle("active", mode === "quiz");
  if (state.currentLevel) {
    markLevelVisited(state.currentLevel, state.itemIndex, state.seriesIndex, mode);
  }
  if (mode === "learn") renderLearn();
  else renderQuiz();
}

// --- Render Learn ---
function renderLearn() {
  const key = state.currentLevel;
  const data = state.cache[key];
  if (!Array.isArray(data) || !data.length) return;
  if (key === "az") return renderAZ(data);
  if (key === "level2") return renderLevel2(data);
  if (key === "level10") return renderLevel10(data);
  return renderKaraokeStage(data, key);
}

function renderAZ(data) {
  const prog = loadProgressData();
  const doneSet = new Set(getLevelProgress(prog, "az").doneArr);
  const vowelCount = data.filter((item) => item.vokal).length;
  const consonantCount = data.length - vowelCount;

  const filtered = data.filter((item) => {
    if (state.azFilter === "vowel") return item.vokal;
    if (state.azFilter === "consonant") return !item.vokal;
    return true;
  });

  const filters = `
    <div class="filter-bar">
      <button class="filter-pill ${state.azFilter === "all" ? "active" : ""}" data-filter="all">Semua (${data.length})</button>
      <button class="filter-pill ${state.azFilter === "vowel" ? "active" : ""}" data-filter="vowel">Vokal (${vowelCount})</button>
      <button class="filter-pill ${state.azFilter === "consonant" ? "active" : ""}" data-filter="consonant">Konsonan (${consonantCount})</button>
    </div>
    <p class="mb-stage-hint">Ketuk huruf untuk mendengar bunyinya (${doneSet.size}/${data.length} dikenali).</p>
  `;

  const grid = filtered
    .map(
      (item) => `
      <button class="letter-card ${item.vokal ? "is-vowel" : "is-consonant"}${doneSet.has(String(item.besar)) ? " is-visited" : ""}"
              data-letter="${escapeHtml(item.besar)}"
              data-sound="${escapeHtml(`Huruf ${item.besar}, untuk ${item.kata}`)}">
        <div class="big-letter">${escapeHtml(item.besar)} ${escapeHtml(item.kecil)}</div>
        <div class="card-emoji">${escapeHtml(item.emoji)}</div>
        <div class="card-word">${escapeHtml(item.kata)}</div>
      </button>`
    )
    .join("");

  els.levelContent.innerHTML = `${filters}<div class="az-grid">${grid}</div>`;

  els.levelContent.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      sfx.pop();
      state.azFilter = pill.dataset.filter;
      renderAZ(data);
    });
  });

  const cards = Array.from(els.levelContent.querySelectorAll(".letter-card"));
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      sfx.pop();
      stopSpeechAndSeq();
      const mySeq = playSeqId;
      cards.forEach((c) => c.classList.remove("speaking-now"));
      card.classList.add("speaking-now", "is-visited");
      const newlyAdded = markItemDone("az", card.dataset.letter, 0);
      if (newlyAdded) {
        const latestDone = getLevelProgress(loadProgressData(), "az").done;
        const hintEl = els.levelContent.querySelector(".mb-stage-hint");
        if (hintEl) hintEl.textContent = `Ketuk huruf untuk mendengar bunyinya (${latestDone}/${data.length} dikenali).`;
      }
      speak(card.dataset.sound, 0.85, () => {
        setTimeout(() => {
          if (mySeq === playSeqId) card.classList.remove("speaking-now");
        }, 150);
      });
    });
  });
}

function renderLevel2(data) {
  const prog = loadProgressData();
  const doneSet = new Set(getLevelProgress(prog, "level2").doneArr);
  const currentSeries = data[state.seriesIndex];
  const pills = data
    .map(
      (s, i) =>
        `<button class="series-pill ${i === state.seriesIndex ? "active" : ""}${doneSet.has(String(i)) ? " is-done" : ""}" data-idx="${i}">${doneSet.has(String(i)) ? "✓ " : ""}${escapeHtml(s.konsonan)}</button>`
    )
    .join("");

  const tiles = currentSeries.suku
    .map((sk) => `<button class="syl-card" data-sk="${escapeHtml(sk)}">${escapeHtml(sk)}</button>`)
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="series-bar">${pills}</div>
      <div class="syl-grid">${tiles}</div>
      <div class="action-row" style="margin-top:20px">
        <button id="btnPlaySeries" class="btn btn-primary">🔊 Baca Semua</button>
        <button id="btnSeriesStar" class="btn btn-accent">⭐ Sudah Bisa!</button>
      </div>
    </div>
  `;

  els.levelContent.querySelectorAll(".series-pill").forEach((p) => {
    p.addEventListener("click", () => {
      stopSpeechAndSeq();
      sfx.pop();
      state.seriesIndex = Number(p.dataset.idx);
      markLevelVisited("level2", 0, state.seriesIndex, "learn", data.length);
      renderLevel2(data);
    });
  });

  const cards = Array.from(els.levelContent.querySelectorAll(".syl-card"));
  cards.forEach((c) => {
    c.addEventListener("click", () => {
      sfx.pop();
      stopSpeechAndSeq();
      const mySeq = playSeqId;
      cards.forEach((x) => x.classList.remove("speaking-now"));
      c.classList.add("speaking-now");
      speak(c.dataset.sk.toLowerCase(), 0.85, () => {
        setTimeout(() => {
          if (mySeq === playSeqId) c.classList.remove("speaking-now");
        }, 150);
      });
    });
  });

  document.getElementById("btnPlaySeries").addEventListener("click", () => {
    sfx.pop();
    stopSpeechAndSeq();
    const mySeq = playSeqId;
    let i = 0;
    const step = () => {
      if (mySeq !== playSeqId) return;
      cards.forEach((c) => c.classList.remove("speaking-now"));
      if (i >= cards.length) return;
      cards[i].classList.add("speaking-now");
      speak(cards[i].dataset.sk.toLowerCase(), 0.85, () => {
        i++;
        setTimeout(step, 180);
      });
    };
    step();
  });

  document.getElementById("btnSeriesStar").addEventListener("click", () => {
    const idStr = String(state.seriesIndex);
    if (doneSet.has(idStr)) {
      sfx.pop();
      showToast(`Deret ${currentSeries.konsonan} sudah ditandai selesai ✓`);
      return;
    }
    addStar(1, `Pintar! Deret ${currentSeries.konsonan} ⭐`, {
      levelKey: "level2",
      seriesIndex: state.seriesIndex,
      doneId: idStr,
      detail: `Suku Kata (KV) — Deret ${currentSeries.konsonan}`
    });
    renderLevel2(data);
  });
}

function renderKaraokeStage(data, key) {
  const item = data[state.itemIndex];
  const isSentence = key === "level9";
  const parts = isSentence ? item.kata_pisah : item.suku || [item.huruf];
  const targetText = isSentence ? item.kalimat : (item.kata || item.huruf);
  const pct = ((state.itemIndex + 1) / data.length) * 100;
  const prog = loadProgressData();
  const doneSet = new Set(getLevelProgress(prog, key).doneArr);
  const isDone = doneSet.has(String(state.itemIndex));

  const tilesHtml = parts
    .map(
      (p, idx) =>
        `<button class="syl-tile tone-${idx % 3}" data-idx="${idx}" data-part="${escapeHtml(p)}">${escapeHtml(p)}</button>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="stage-emoji-box">
        <div id="stageEmoji" class="stage-emoji">${escapeHtml(item.emoji)}</div>
      </div>
      ${isDone ? `<div><span class="item-done-pill">✓ Sudah Bisa</span></div>` : ""}

      <div class="syl-row">${tilesHtml}</div>
      <div id="wordResult" class="word-result">${escapeHtml(targetText)}</div>

      <div class="action-row">
        <button id="btnBlend" class="btn btn-primary">🔊 Gabung!</button>
        <button id="btnVoice" class="btn btn-accent">🎤 Coba Ucap</button>
        <button id="btnMarkRead" class="btn btn-secondary">⭐ Sudah Bisa!</button>
      </div>

      <div id="voiceStatus" class="voice-status"></div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Kembali</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➡</button>
      </div>
    </div>
  `;

  const tileEls = Array.from(els.levelContent.querySelectorAll(".syl-tile"));
  const emojiEl = document.getElementById("stageEmoji");

  tileEls.forEach((tile) => {
    tile.addEventListener("click", () => {
      sfx.pop();
      stopSpeechAndSeq();
      const mySeq = playSeqId;
      tileEls.forEach((t) => t.classList.remove("active-karaoke"));
      tile.classList.add("active-karaoke");
      speak(tile.dataset.part.toLowerCase(), 0.85, () => {
        setTimeout(() => {
          if (mySeq === playSeqId) tile.classList.remove("active-karaoke");
        }, 200);
      });
    });
  });

  document.getElementById("btnBlend").addEventListener("click", () => {
    sfx.pop();
    stopSpeechAndSeq();
    const mySeq = playSeqId;
    let i = 0;
    const playStep = () => {
      if (mySeq !== playSeqId) return;
      tileEls.forEach((t) => t.classList.remove("active-karaoke"));
      if (i < tileEls.length) {
        tileEls[i].classList.add("active-karaoke");
        speak(tileEls[i].dataset.part.toLowerCase(), 0.82, () => {
          i++;
          setTimeout(playStep, 180);
        });
      } else {
        emojiEl.classList.add("pop");
        speak(targetText.toLowerCase(), 0.9, () => {
          setTimeout(() => {
            if (mySeq === playSeqId) emojiEl.classList.remove("pop");
          }, 320);
        });
      }
    };
    playStep();
  });

  document.getElementById("btnVoice").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    startVoiceCheck(targetText, key, state.itemIndex, () => renderKaraokeStage(data, key));
  });

  document.getElementById("btnMarkRead").addEventListener("click", () => {
    if (isDone) {
      sfx.pop();
      showToast(`"${targetText}" sudah selesai ✓`);
      return;
    }
    addStar(1, `Pintar! "${targetText}" ⭐`, {
      levelKey: key,
      itemIndex: state.itemIndex,
      doneId: state.itemIndex,
      detail: `${LEVEL_META[key].short} — "${targetText}"`
    });
    renderKaraokeStage(data, key);
  });

  document.getElementById("btnPrev").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      markLevelVisited(key, state.itemIndex, 0, "learn", data.length);
      renderKaraokeStage(data, key);
    }
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      markLevelVisited(key, state.itemIndex, 0, "learn", data.length);
      renderKaraokeStage(data, key);
    }
  });
}

// --- Render Cerita Mini (Level 10) ---
function renderLevel10(data) {
  const item = data[state.itemIndex];
  const pct = ((state.itemIndex + 1) / data.length) * 100;
  const prog = loadProgressData();
  const isDone = getLevelProgress(prog, "level10").doneArr.includes(String(state.itemIndex));
  const sentencesHtml = item.kalimat_pisah
    .map(
      (s, i) =>
        `<div class="feature-card story-sentence-card" data-sidx="${i}">${escapeHtml(s)}</div>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="stage-emoji-box">
        <div id="stageEmoji" class="stage-emoji">${escapeHtml(item.emoji)}</div>
      </div>
      ${isDone ? `<div><span class="item-done-pill">✓ Sudah Dibaca</span></div>` : ""}

      <h3 class="quiz-prompt">${escapeHtml(item.judul)}</h3>
      <div id="storySentences">${sentencesHtml}</div>

      <div class="action-row" style="margin-top:16px;">
        <button id="btnReadStory" class="btn btn-primary">🔊 Bacakan Cerita</button>
        <button id="btnVoice" class="btn btn-accent">🎤 Coba Ucap</button>
        <button id="btnMarkStory" class="btn btn-secondary">⭐ Sudah Bisa!</button>
      </div>

      <div id="voiceStatus" class="voice-status"></div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Kembali</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➡</button>
      </div>
    </div>
  `;

  const sentenceCards = Array.from(document.querySelectorAll("#storySentences .story-sentence-card"));
  sentenceCards.forEach((card) => {
    card.addEventListener("click", () => {
      sfx.pop();
      stopSpeechAndSeq();
      const mySeq = playSeqId;
      sentenceCards.forEach((c) => c.classList.remove("speaking-now"));
      card.classList.add("speaking-now");
      speak(card.textContent.toLowerCase(), 0.85, () => {
        setTimeout(() => {
          if (mySeq === playSeqId) card.classList.remove("speaking-now");
        }, 250);
      });
    });
  });

  document.getElementById("btnReadStory").addEventListener("click", () => {
    sfx.pop();
    stopSpeechAndSeq();
    const mySeq = playSeqId;
    let i = 0;
    const step = () => {
      if (mySeq !== playSeqId) return;
      sentenceCards.forEach((c) => c.classList.remove("speaking-now"));
      if (i < sentenceCards.length) {
        sentenceCards[i].classList.add("speaking-now");
        speak(sentenceCards[i].textContent.toLowerCase(), 0.85, () => {
          i++;
          setTimeout(step, 260);
        });
      }
    };
    step();
  });

  document.getElementById("btnVoice").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    startVoiceCheck(item.cerita, "level10", state.itemIndex, () => renderLevel10(data));
  });

  document.getElementById("btnMarkStory").addEventListener("click", () => {
    if (isDone) {
      sfx.pop();
      showToast(`Cerita "${item.judul}" sudah selesai ✓`);
      return;
    }
    addStar(1, `Hebat! Cerita "${item.judul}" ⭐`, {
      levelKey: "level10",
      itemIndex: state.itemIndex,
      doneId: state.itemIndex,
      detail: `Cerita Mini — "${item.judul}"`
    });
    renderLevel10(data);
  });

  document.getElementById("btnPrev").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      markLevelVisited("level10", state.itemIndex, 0, "learn", data.length);
      renderLevel10(data);
    }
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      markLevelVisited("level10", state.itemIndex, 0, "learn", data.length);
      renderLevel10(data);
    }
  });
}

// --- Voice Check ---
function startVoiceCheck(targetText, levelKey = "", doneId = "", onSuccessRender = null) {
  const statusEl = document.getElementById("voiceStatus");
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    if (statusEl) statusEl.textContent = "Browser ini belum mendukung mikrofon otomatis.";
    return;
  }
  const rec = new SR();
  rec.lang = "id-ID";
  rec.interimResults = false;
  rec.maxAlternatives = 3;

  if (statusEl) statusEl.textContent = "🎙️ Ayo baca dengan suara lantang...";
  rec.start();

  rec.onresult = (ev) => {
    const cleanTarget = targetText.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
    const transcripts = Array.from(ev.results[0]).map((r) =>
      r.transcript.toLowerCase().replace(/[^a-z0-9\s]/g, "").trim()
    );
    const matched = transcripts.some(
      (t) => t === cleanTarget || t.includes(cleanTarget) || cleanTarget.includes(t)
    );
    if (matched) {
      if (statusEl) statusEl.textContent = `✅ Pintar! Terdengar: "${transcripts[0]}"`;
      const meta = LEVEL_META[levelKey];
      addStar(1, "Pintar Sekali! +1 Bintang ⭐", {
        levelKey: levelKey || state.currentLevel,
        doneId: doneId !== "" ? doneId : state.itemIndex,
        detail: meta ? `${meta.short} — Baca "${targetText}"` : `Baca "${targetText}"`
      });
      speak("Pintar sekali!", 0.95);
      if (onSuccessRender) {
        setTimeout(() => onSuccessRender(), 450);
      }
    } else {
      sfx.wrong();
      if (statusEl) statusEl.textContent = `Hampir tepat! Terdengar: "${transcripts[0]}". Coba lagi ya!`;
      speak("Coba lagi ya", 0.9);
    }
  };

  rec.onerror = () => {
    if (statusEl) statusEl.textContent = "Suara belum terdengar. Pastikan izin mikrofon aktif.";
  };
}

// --- Mini Quiz ---
function getQuizPool(key) {
  const data = state.cache[key] || [];
  if (key === "az") {
    return data.map((d) => ({
      doneId: String(d.besar),
      prompt: `Mana huruf ${d.besar} untuk ${d.kata}?`,
      answer: `${d.besar}`,
      emoji: d.emoji
    }));
  }
  if (key === "level1") {
    return data.map((d, idx) => ({
      doneId: String(idx),
      prompt: `Mana huruf ${d.huruf} untuk ${d.kata}?`,
      answer: d.huruf,
      emoji: d.emoji
    }));
  }
  if (key === "level2") {
    const pool = [];
    data.forEach((s, si) => {
      (s.suku || []).forEach((sk) => {
        pool.push({
          doneId: String(si),
          prompt: `Cari suku kata ${sk}!`,
          answer: sk,
          emoji: "🔊"
        });
      });
    });
    return pool;
  }
  if (key === "level9") {
    return data.map((d, idx) => ({
      doneId: String(idx),
      prompt: `Mana kalimat: ${d.kalimat}?`,
      answer: d.kalimat,
      emoji: d.emoji
    }));
  }
  if (key === "level10") {
    return data.map((d, idx) => ({
      doneId: String(idx),
      prompt: `${d.cerita} — ${d.tanya}`,
      answer: d.jawab,
      emoji: d.emoji,
      options: d.opsi
    }));
  }
  return data.map((d, idx) => ({
    doneId: String(idx),
    prompt: `Mana kata ${d.kata}?`,
    answer: d.kata,
    emoji: d.emoji
  }));
}

function renderQuiz() {
  const key = state.currentLevel;
  const pool = getQuizPool(key);
  if (!pool.length) {
    els.levelContent.innerHTML = `<div class="stage-card"><p>Materi kuis belum tersedia.</p></div>`;
    return;
  }
  const correct = pool[Math.floor(Math.random() * pool.length)];
  const options = correct.options ? [...correct.options] : [correct.answer];

  if (!correct.options) {
    while (options.length < Math.min(3, pool.length)) {
      const pick = pool[Math.floor(Math.random() * pool.length)].answer;
      if (!options.includes(pick)) options.push(pick);
    }
  }
  options.sort(() => Math.random() - 0.5);

  state.quizQuestion = correct;
  state.quizLocked = false;

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-emoji-box">
        <div class="stage-emoji">${escapeHtml(correct.emoji)}</div>
      </div>
      <h3 class="quiz-prompt">${escapeHtml(correct.prompt)}</h3>
      <button id="btnRepeatQ" class="btn btn-secondary">🔊 Ulangi Soal</button>
      <div class="quiz-options">
        ${options.map((opt) => `<button class="quiz-opt" data-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`).join("")}
      </div>
      <button id="btnNextQ" class="btn btn-primary hidden">Soal Berikutnya ➡</button>
    </div>
  `;

  const optButtons = Array.from(els.levelContent.querySelectorAll(".quiz-opt"));

  const bacaKuis = () => {
    if (window.bacaSoalNusa) {
      window.bacaSoalNusa(correct.prompt, options, {
        tombolElements: optButtons
      });
    } else {
      speak(correct.prompt, 0.9);
    }
  };
  bacaKuis();

  document.getElementById("btnRepeatQ").addEventListener("click", () => {
    sfx.pop();
    bacaKuis();
  });
  document.getElementById("btnNextQ").addEventListener("click", () => {
    stopSpeechAndSeq();
    sfx.pop();
    renderQuiz();
  });

  optButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizLocked) return;
      stopSpeechAndSeq();
      state.quizLocked = true;
      const chosen = btn.dataset.opt;
      if (chosen === correct.answer) {
        btn.classList.add("correct");
        addStar(1, "Benar! +1 Bintang ⭐", {
          levelKey: key,
          doneId: correct.doneId,
          detail: `Kuis ${LEVEL_META[key].short} — Benar!`
        });
        speak("Benar! Hebat sekali!", 0.95);
      } else {
        sfx.wrong();
        btn.classList.add("wrong");
        const rightBtn = optButtons.find((b) => b.dataset.opt === correct.answer);
        if (rightBtn) rightBtn.classList.add("correct");
        speak(`Jawaban yang benar adalah ${correct.answer}`, 0.9);
      }
      document.getElementById("btnNextQ").classList.remove("hidden");
    });
  });
}

(function restoreRoute() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (h.startsWith("level/")) {
    const lk = h.slice(6);
    if (LEVEL_META[lk]) { openLevel(lk); return; }
  } else if (h === "menu") {
    showScreen("menu", "Pilih Level");
    return;
  }
  try {
    const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
    if (r && r.view === "level" && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
      return;
    }
  } catch (_) {}
  showScreen("menu", "NUSA Ayo Baca");
})();
