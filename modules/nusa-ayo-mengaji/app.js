/* ================= NUSA AYO MENGAJI v6 — MENU TEMATIK, PROGRES PER LEVEL & QUICK-JUMP ================= */

const LEVEL_KEYS = [
  "hijaiyah", "level1", "level2", "level3", "level4",
  "level5", "level6", "level7", "level8", "level9", "level10"
];

const LEVEL_META = {
  hijaiyah: {
    title: "Papan Hijaiyah",
    badge: "Dasar",
    short: "Papan Hijaiyah",
    sub: "Kenal 29 huruf Alif sampai Ya",
    icon: "ا",
    isArabIcon: true,
    cat: "dasar",
    themeNum: 0,
    knownTotal: 29,
    unit: "Huruf",
    tags: ["Audio Arab", "Pemula"],
    previews: ["ا", "ب", "ت"],
    previewArab: true,
    file: "data/hijaiyah.json"
  },
  level1: {
    title: "Level 1: Harakat Fathah",
    badge: "Level 1",
    short: "Harakat Fathah",
    sub: "Bunyi A, Ba, Ta, Tsa, Ja...",
    icon: "اَ",
    isArabIcon: true,
    cat: "dasar",
    themeNum: 1,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Fathah", "Bunyi A"],
    previews: ["اَ", "بَ", "تَ"],
    previewArab: true,
    file: "data/level1.json"
  },
  level2: {
    title: "Level 2: Kasrah & Dhammah",
    badge: "Level 2",
    short: "Kasrah & Dhammah",
    sub: "Bunyi I dan U dasar",
    icon: "بِ",
    isArabIcon: true,
    cat: "dasar",
    themeNum: 2,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Kasrah", "Dhammah"],
    previews: ["بِ", "بُ", "تِ"],
    previewArab: true,
    file: "data/level2.json"
  },
  level3: {
    title: "Level 3: Harakat Tanwin",
    badge: "Level 3",
    short: "Harakat Tanwin",
    sub: "Fathatain, Kasratain, Dhammatain",
    icon: "اً",
    isArabIcon: true,
    cat: "dasar",
    themeNum: 3,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Tanwin", "An-In-Un"],
    previews: ["اً", "اٍ", "اٌ"],
    previewArab: true,
    file: "data/level3.json"
  },
  level4: {
    title: "Level 4: Huruf Sambung",
    badge: "Level 4",
    short: "Huruf Sambung",
    sub: "Latihan bentuk awal, tengah, akhir",
    icon: "بَتَ",
    isArabIcon: true,
    cat: "tajwid",
    themeNum: 4,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Sambung", "Awal–Akhir"],
    previews: ["بَـ", "ـتَـ", "ـثَ"],
    previewArab: true,
    file: "data/level4.json"
  },
  level5: {
    title: "Level 5: Tanda Sukun",
    badge: "Level 5",
    short: "Tanda Sukun",
    sub: "Huruf mati dan qalqalah ringan",
    icon: "بْ",
    isArabIcon: true,
    cat: "tajwid",
    themeNum: 5,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Sukun", "Qalqalah"],
    previews: ["أَبْ", "إِبْ", "أُبْ"],
    previewArab: true,
    file: "data/level5.json"
  },
  level6: {
    title: "Level 6: Tanda Tasydid",
    badge: "Level 6",
    short: "Tanda Tasydid",
    sub: "Menekan bunyi huruf ganda",
    icon: "بّ",
    isArabIcon: true,
    cat: "tajwid",
    themeNum: 6,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Tasydid", "Huruf Ganda"],
    previews: ["أَبَّ", "رَبِّ", "إِنَّ"],
    previewArab: true,
    file: "data/level6.json"
  },
  level7: {
    title: "Level 7: Mad Thabi'i",
    badge: "Level 7",
    short: "Mad Thabi'i",
    sub: "Latihan panjang 2 harakat",
    icon: "بَا",
    isArabIcon: true,
    cat: "tajwid",
    themeNum: 7,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Mad", "2 Harakat"],
    previews: ["بَا", "بِي", "بُو"],
    previewArab: true,
    file: "data/level7.json"
  },
  level8: {
    title: "Level 8: Frasa Pendek",
    badge: "Level 8",
    short: "Frasa Pendek",
    sub: "Gabungan kata & bacaan ringan",
    icon: "📖",
    isArabIcon: false,
    cat: "tajwid",
    themeNum: 8,
    knownTotal: 0,
    unit: "Materi",
    tags: ["Frasa", "Bacaan"],
    previews: ["بِسْمِ", "الْحَمْدُ", "شُكْرًا"],
    previewArab: true,
    file: "data/level8.json"
  },
  level9: {
    title: "Level 9: Doa Harian",
    badge: "Level 9",
    short: "Doa Harian",
    sub: "8 doa pilihan sehari-hari",
    icon: "🤲",
    isArabIcon: false,
    cat: "hafalan",
    themeNum: 9,
    knownTotal: 8,
    unit: "Doa",
    tags: ["Hafalan", "Audio Doa"],
    previews: ["🤲", "🍽️", "😴"],
    previewArab: false,
    file: "data/level9.json"
  },
  level10: {
    title: "Level 10: Surat Pendek",
    badge: "Level 10",
    short: "Surat Pendek",
    sub: "12 surat Juz Amma + murotal",
    icon: "🌙",
    isArabIcon: false,
    cat: "hafalan",
    themeNum: 10,
    knownTotal: 12,
    unit: "Surat",
    tags: ["Juz Amma", "Murotal"],
    previews: ["الفاتحة", "الإخلاص", "الفلق"],
    previewArab: true,
    file: "data/level10.json"
  }
};

const TROPHIES = [
  { id: "t1", icon: "🥉", name: "Santri Pemula", req: 3 },
  { id: "t2", icon: "🥈", name: "Sahabat Hijaiyah", req: 10 },
  { id: "t3", icon: "🥇", name: "Jagoan Tajwid", req: 20 },
  { id: "t4", icon: "🏆", name: "Bintang Mengaji", req: 35 },
  { id: "t5", icon: "👑", name: "Hafizh Cilik NUSA", req: 50 }
];

const PROGRESS_KEY = "nusa_ayo_mengaji_progress_v1";

function loadProgressData() {
  try {
    const raw = JSON.parse(localStorage.getItem(PROGRESS_KEY) || "null");
    if (raw && typeof raw === "object") {
      return {
        lastLevel: raw.lastLevel && LEVEL_META[raw.lastLevel] ? raw.lastLevel : "",
        lastIndex: Number(raw.lastIndex) || 0,
        lastMode: raw.lastMode === "quiz" ? "quiz" : "learn",
        lastTs: Number(raw.lastTs) || 0,
        levels: raw.levels && typeof raw.levels === "object" ? raw.levels : {}
      };
    }
  } catch (_) {}
  return { lastLevel: "", lastIndex: 0, lastMode: "learn", lastTs: 0, levels: {} };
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

function markLevelVisited(key, idx = 0, mode = "learn", total = 0) {
  const prog = loadProgressData();
  if (!prog.levels[key]) prog.levels[key] = { stars: 0, done: [], total: 0 };
  if (total > 0) prog.levels[key].total = total;
  prog.lastLevel = key;
  prog.lastIndex = Math.max(0, Number(idx) || 0);
  prog.lastMode = mode === "quiz" ? "quiz" : "learn";
  prog.lastTs = Date.now();
  saveProgressData(prog);
}

function markItemDone(key, itemId, addLevelStars = 0) {
  if (!key || !LEVEL_META[key]) return;
  const prog = loadProgressData();
  if (!prog.levels[key]) prog.levels[key] = { stars: 0, done: [], total: 0 };
  const lv = prog.levels[key];
  if (!Array.isArray(lv.done)) lv.done = [];
  const idStr = String(itemId);
  if (idStr !== "" && !lv.done.includes(idStr)) {
    lv.done.push(idStr);
  }
  if (addLevelStars > 0) {
    lv.stars = (Number(lv.stars) || 0) + addLevelStars;
  }
  prog.lastLevel = key;
  prog.lastTs = Date.now();
  saveProgressData(prog);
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
  menuFilter: "all", // "all" | "dasar" | "tajwid" | "hafalan"
  menuQuery: "",
  cache: {},
  surahCache: {},
  itemIndex: 0,
  stars: Number(localStorage.getItem("nusa_ayo_mengaji_stars") || 0),
  sfxEnabled: localStorage.getItem("nusa_ayo_mengaji_sfx") !== "off",
  musicEnabled: localStorage.getItem("nusa_ayo_mengaji_music") !== "off",
  quizLocked: false
};

const murotalAudio = new Audio();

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
  mjHeroLevelsDone: document.getElementById("mjHeroLevelsDone"),
  mjResumeBanner: document.getElementById("mjResumeBanner"),
  mjFilterBar: document.getElementById("mjFilterBar"),
  mjMenuGrid: document.getElementById("mjMenuGrid"),
  mjLevelPills: document.getElementById("mjLevelPills"),
  tabLearn: document.getElementById("tabLearn"),
  tabQuiz: document.getElementById("tabQuiz"),
  loadingBox: document.getElementById("loadingBox"),
  levelContent: document.getElementById("levelContent"),
  confettiLayer: document.getElementById("confettiLayer"),
  toast: document.getElementById("toast")
};

// --- Musik Latar Beranda (musik_beranda.mp3) ---
els.bgmHome.volume = 0.45;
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
      if (showError) {
        if (err.name === "NotSupportedError") {
          showToast("File musik_beranda.mp3 tidak ditemukan");
        } else {
          showToast("Ketuk tombol 🎵 sekali lagi untuk memutar lagu");
        }
      }
    });
  }
}

els.bgmHome.addEventListener("error", () => {
  showToast("musik_beranda.mp3 belum terbaca di folder");
});

els.btnMusic.addEventListener("click", (e) => {
  e.stopPropagation();
  state.musicEnabled = !state.musicEnabled;
  localStorage.setItem("nusa_ayo_mengaji_music", state.musicEnabled ? "on" : "off");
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

function playTone(freq, duration = 0.12, type = "sine", delay = 0, vol = 0.13) {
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
  localStorage.setItem("nusa_ayo_mengaji_sfx", state.sfxEnabled ? "on" : "off");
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

  if (els.mjHeroLevelsDone) {
    const prog = loadProgressData();
    const lvDone = countCompletedLevels(prog);
    els.mjHeroLevelsDone.textContent = `${lvDone} / ${LEVEL_KEYS.length} Level Selesai · 🏆 ${unlockedCount}/${TROPHIES.length}`;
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

function launchConfetti(count = 28) {
  const colors = ["#10b981", "#facc15", "#3b82f6", "#f97316", "#ec4899", "#0d9488"];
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

function addStar(amount = 1, message = "Hebat! +1 Bintang ⭐", opts = {}) {
  const prevStars = state.stars;
  state.stars += amount;
  localStorage.setItem("nusa_ayo_mengaji_stars", String(state.stars));

  const levelKey = opts.levelKey || state.currentLevel || "";
  if (levelKey && LEVEL_META[levelKey]) {
    markLevelVisited(levelKey, opts.itemIndex !== undefined ? opts.itemIndex : state.itemIndex, state.mode);
    markItemDone(levelKey, opts.doneId !== undefined ? opts.doneId : "", amount);
  }

  const detail = opts.detail || (levelKey && LEVEL_META[levelKey]
    ? `${LEVEL_META[levelKey].short} (+${amount} ⭐)`
    : message);

  if (window.syncNusaStar) {
    window.syncNusaStar("mengaji", state.stars, detail);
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
  toastTimer = setTimeout(() => els.toast.classList.add("hidden"), 2300);
}

// --- Suara Arab & Indonesia (SpeechSynthesis Fallback) ---
function stopAllAudio() {
  window.speechSynthesis?.cancel();
  murotalAudio.pause();
}

function speakText(text, lang = "ar-SA", rate = 0.85, onEnd = null) {
  if (!("speechSynthesis" in window)) {
    if (onEnd) onEnd();
    return;
  }
  stopAllAudio();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = rate;
  u.pitch = 1.02;
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(lang.slice(0, 2)));
  if (match) u.voice = match;
  if (onEnd) u.onend = onEnd;
  window.speechSynthesis.speak(u);
}

function playAudioUrl(url, fallbackText = "", fallbackLang = "ar-SA") {
  stopAllAudio();
  if (!url) {
    if (fallbackText) speakText(fallbackText, fallbackLang, 0.85);
    return;
  }
  murotalAudio.src = url;
  murotalAudio.play().catch(() => {
    if (fallbackText) speakText(fallbackText, fallbackLang, 0.85);
  });
}

// --- Render Menu Level Premium (Resume Banner, Filter, 11 Tema Warna, Preview Arab) ---
function renderResumeBanner(prog) {
  if (!els.mjResumeBanner) return;
  const key = prog.lastLevel;
  if (!key || !LEVEL_META[key]) {
    els.mjResumeBanner.classList.add("hidden");
    els.mjResumeBanner.innerHTML = "";
    return;
  }
  const meta = LEVEL_META[key];
  const lp = getLevelProgress(prog, key);
  const pct = lp.total > 0 ? Math.min(100, Math.round((lp.done / lp.total) * 100)) : 0;
  const subText = lp.total > 0
    ? `${meta.badge} · ${lp.done}/${lp.total} selesai (${pct}%)`
    : `${meta.badge} · ⭐ ${lp.stars} bintang terkumpul`;

  els.mjResumeBanner.classList.remove("hidden");
  els.mjResumeBanner.innerHTML = `
    <div class="mj-resume-card mj-theme-${meta.themeNum}" role="button" tabindex="0" aria-label="Lanjutkan ${escapeHtml(meta.short)}">
      <div class="mj-resume-thumb${meta.isArabIcon ? " is-arab" : ""}">${escapeHtml(meta.icon)}</div>
      <div class="mj-resume-info">
        <span class="mj-resume-pill">📖 Lanjutkan Mengaji</span>
        <div class="mj-resume-title">${escapeHtml(meta.short)}</div>
        <div class="mj-resume-sub">${escapeHtml(subText)}</div>
      </div>
      <span class="mj-resume-btn">Lanjutkan →</span>
    </div>
  `;

  const card = els.mjResumeBanner.querySelector(".mj-resume-card");
  const go = () => {
    sfx.pop();
    openLevel(key, { resumeIndex: true });
  };
  card.addEventListener("click", go);
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); }
  });
}

function ensureFilterBar() {
  if (!els.mjFilterBar) return;
  if (els.mjFilterBar.dataset.ready === "1") {
    updateFilterChipsUI();
    return;
  }
  els.mjFilterBar.dataset.ready = "1";
  els.mjFilterBar.innerHTML = `
    <div class="mj-filter-group" id="mjFilterChips"></div>
    <div class="mj-search-wrap">
      <span class="mj-search-ico" aria-hidden="true">🔍</span>
      <input id="mjSearchInput" class="mj-search-input" type="search" placeholder="Cari materi..." autocomplete="off" />
    </div>
  `;
  const input = document.getElementById("mjSearchInput");
  if (input) {
    input.addEventListener("input", (e) => {
      state.menuQuery = (e.target.value || "").trim().toLowerCase();
      renderMenuGridOnly();
    });
  }
  updateFilterChipsUI();
}

function updateFilterChipsUI() {
  const wrap = document.getElementById("mjFilterChips");
  if (!wrap) return;
  const counts = {
    all: LEVEL_KEYS.length,
    dasar: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "dasar").length,
    tajwid: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "tajwid").length,
    hafalan: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === "hafalan").length
  };
  const defs = [
    { id: "all", label: "Semua", count: counts.all },
    { id: "dasar", label: "Dasar", count: counts.dasar },
    { id: "tajwid", label: "Sambung & Tajwid", count: counts.tajwid },
    { id: "hafalan", label: "Doa & Surat", count: counts.hafalan }
  ];
  wrap.innerHTML = defs.map((d) => `
    <button type="button" class="mj-filter-chip${state.menuFilter === d.id ? " is-active" : ""}" data-mj-cat="${d.id}">
      ${d.label} <b>${d.count}</b>
    </button>
  `).join("");
  wrap.querySelectorAll("[data-mj-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfx.pop();
      state.menuFilter = btn.dataset.mjCat;
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
  });
}

function renderMenuGridOnly() {
  if (!els.mjMenuGrid) return;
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
    els.mjMenuGrid.innerHTML = `
      <div class="mj-empty-state">
        <div class="mj-empty-ico">🕌</div>
        <div class="mj-empty-title">Materi tidak ditemukan</div>
        <p class="mj-empty-sub">Coba ganti kata pencarian atau pilih tab "Semua".</p>
        <button type="button" class="mj-reset-btn" id="mjResetFilter">Tampilkan Semua</button>
      </div>
    `;
    document.getElementById("mjResetFilter")?.addEventListener("click", () => {
      state.menuFilter = "all";
      state.menuQuery = "";
      const s = document.getElementById("mjSearchInput");
      if (s) s.value = "";
      updateFilterChipsUI();
      renderMenuGridOnly();
    });
    return;
  }

  els.mjMenuGrid.innerHTML = filteredKeys.map((key) => {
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
      <button type="button" class="mj-card mj-theme-${meta.themeNum}${isComplete ? " is-complete" : ""}" data-level="${key}">
        <div class="mj-deco" aria-hidden="true"></div>
        <div class="mj-top">
          <div class="mj-top-left">
            <span class="mj-badge">${escapeHtml(meta.badge)}</span>
            <span class="mj-count-chip">${escapeHtml(countChip)}</span>
          </div>
          <span class="mj-star-pill">${starPill}</span>
        </div>
        <div class="mj-body">
          <div class="mj-icon${meta.isArabIcon ? " is-arab" : ""}">${escapeHtml(meta.icon)}</div>
          <div class="mj-text">
            <h3 class="mj-title">${escapeHtml(meta.short)}</h3>
            <p class="mj-sub">${escapeHtml(meta.sub)}</p>
            <div class="mj-tags">
              ${(meta.tags || []).map((tg) => `<span class="mj-tag">${escapeHtml(tg)}</span>`).join("")}
            </div>
          </div>
        </div>
        <div class="mj-preview-strip" aria-hidden="true">
          ${(meta.previews || []).map((pv, i) => `
            <span class="mj-mini-chip mc-${i}${meta.previewArab ? " is-arab" : ""}">${escapeHtml(pv)}</span>
          `).join("")}
          ${extraCount > 0 ? `<span class="mj-mini-more">+${extraCount}</span>` : ""}
          ${prog.lastLevel === key ? `<span class="mj-last-tag">Terakhir</span>` : ""}
        </div>
        <div class="mj-footer">
          <div class="mj-prog-wrap">
            <div class="mj-prog-row">
              <span class="mj-prog-text">${escapeHtml(progLeft)}</span>
              <span class="mj-prog-pct">${escapeHtml(progRight)}</span>
            </div>
            <div class="mj-prog-track"><span style="width:${pct}%"></span></div>
          </div>
          <span class="mj-cta">${ctaText}</span>
        </div>
      </button>
    `;
  }).join("");

  els.mjMenuGrid.querySelectorAll(".mj-card").forEach((btn) => {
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
  if (!els.mjLevelPills) return;
  els.mjLevelPills.innerHTML = LEVEL_KEYS.map((key) => {
    const meta = LEVEL_META[key];
    const activeCls = key === activeKey ? " is-active" : "";
    return `
      <button type="button" class="mj-lv-pill mj-pill-${meta.themeNum}${activeCls}" data-lv-jump="${key}">
        <span class="${meta.isArabIcon ? "mj-pill-arab" : ""}">${escapeHtml(meta.icon)}</span>
        <span>${escapeHtml(meta.badge)}</span>
      </button>
    `;
  }).join("");

  els.mjLevelPills.querySelectorAll("[data-lv-jump]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.lvJump;
      if (target && target !== state.currentLevel) {
        sfx.pop();
        openLevel(target);
      }
    });
  });

  const activePill = els.mjLevelPills.querySelector(".is-active");
  if (activePill && typeof activePill.scrollIntoView === "function") {
    activePill.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }
}

// --- Navigasi Layar ---
const ROUTE_KEY = "nusa_mengaji_route_v1";
function saveRoute(screenName, levelKey = "") {
  try {
    sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: screenName, level: levelKey }));
  } catch (_) {}
  const hash = screenName === "level" && levelKey ? `#level/${levelKey}` : screenName === "menu" ? "#menu" : "#home";
  try {
    if (window.location.hash !== hash) history.replaceState(null, "", hash);
  } catch (_) {}
}

function showScreen(screenName, title = "NUSA Ayo Mengaji") {
  if (screenName === "home") { screenName = "menu"; title = "NUSA Ayo Mengaji"; }
  stopAllAudio();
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
  tryPlayBgm(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

els.brandHome.addEventListener("click", () => {
  sfx.pop();
  if (state.screen === "level") {
    state.currentLevel = null;
    showScreen("menu", "NUSA Ayo Mengaji");
  } else {
    window.location.href = "../../index.html";
  }
});
els.btnStartLearn?.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level Mengaji");
});
els.btnStartBottom?.addEventListener("click", () => {
  sfx.pop();
  showScreen("menu", "Pilih Level Mengaji");
});
els.btnScrollProfile?.addEventListener("click", () => {
  sfx.pop();
  els.profileSection?.scrollIntoView({ behavior: "smooth" });
});
els.btnBack.addEventListener("click", () => {
  sfx.pop();
  if (state.screen === "level") {
    state.currentLevel = null;
    showScreen("menu", "Pilih Level Mengaji");
  } else {
    showScreen("home", "NUSA Ayo Mengaji");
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
  state.currentLevel = levelKey;
  const prog = loadProgressData();
  state.itemIndex = opts.resumeIndex && prog.lastLevel === levelKey ? prog.lastIndex : 0;
  showScreen("level", LEVEL_META[levelKey].title);
  renderLevelPills(levelKey);
  try {
    const data = await loadLevelData(levelKey);
    const total = Array.isArray(data) ? data.length : 0;
    if (total > 0 && state.itemIndex >= total) state.itemIndex = 0;
    markLevelVisited(levelKey, state.itemIndex, "learn", total);
    setMode(opts.resumeIndex && prog.lastLevel === levelKey ? prog.lastMode : "learn");
  } catch (err) {
    els.loadingBox.classList.add("hidden");
    els.levelContent.innerHTML = `<div class="stage-card"><p>Gagal membuka file data. Pastikan aplikasi dijalankan lewat server (GitHub Pages / Cloudflare Workers / Live Server).</p></div>`;
  }
}

function setMode(mode) {
  stopAllAudio();
  state.mode = mode;
  els.tabLearn.classList.toggle("active", mode === "learn");
  els.tabQuiz.classList.toggle("active", mode === "quiz");
  if (state.currentLevel) {
    markLevelVisited(state.currentLevel, state.itemIndex, mode);
  }
  if (mode === "learn") renderLearn();
  else renderQuiz();
}

// --- Render Belajar ---
function renderLearn() {
  const key = state.currentLevel;
  const data = state.cache[key];
  if (!Array.isArray(data) || !data.length) return;
  if (key === "hijaiyah") return renderHijaiyah(data);
  if (key === "level9") return renderDoaStage(data);
  if (key === "level10") return renderSurahStage(data);
  return renderArabicCardStage(data);
}

function renderHijaiyah(data) {
  const prog = loadProgressData();
  const doneSet = new Set(getLevelProgress(prog, "hijaiyah").doneArr);

  const grid = data
    .map(
      (item, idx) => `
      <button class="hijaiyah-card${doneSet.has(String(idx)) ? " is-visited" : ""}" data-idx="${idx}">
        <div class="hijaiyah-char">${escapeHtml(item.huruf)}</div>
        <div class="hijaiyah-name">${escapeHtml(item.nama)}</div>
      </button>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <p style="margin:0 0 14px;font-weight:700;color:var(--muted);">Ketuk huruf Hijaiyah untuk mendengar pelafalannya (${doneSet.size}/${data.length} dikenali).</p>
      <div class="hijaiyah-grid">${grid}</div>
    </div>
  `;

  const cards = Array.from(els.levelContent.querySelectorAll(".hijaiyah-card"));
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      sfx.pop();
      const idx = Number(card.dataset.idx);
      const item = data[idx];
      cards.forEach((c) => c.classList.remove("speaking-now"));
      card.classList.add("speaking-now", "is-visited");
      markItemDone("hijaiyah", idx, 0);
      playAudioUrl(item.audio || "", item.huruf, "ar-SA");
      setTimeout(() => card.classList.remove("speaking-now"), 500);
    });
  });
}

function renderArabicCardStage(data) {
  const key = state.currentLevel;
  const item = data[state.itemIndex];
  const pct = ((state.itemIndex + 1) / data.length) * 100;
  const prog = loadProgressData();
  const isDone = getLevelProgress(prog, key).doneArr.includes(String(state.itemIndex));

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <div class="arab-stage-box">
        ${isDone ? `<span class="item-done-pill">✓ Sudah Bisa</span>` : ""}
        <p class="arab-big">${escapeHtml(item.arab)}</p>
        <div class="latin-text">${escapeHtml(item.latin)}</div>
        ${item.catatan ? `<p class="meaning-text">${escapeHtml(item.catatan)}</p>` : ""}
      </div>

      <div class="action-row">
        <button id="btnListenArab" class="btn btn-primary">🔊 Dengarkan</button>
        <button id="btnGotStar" class="btn btn-accent">⭐ Sudah Bisa!</button>
      </div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Sebelumnya</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➜</button>
      </div>
    </div>
  `;

  document.getElementById("btnListenArab").addEventListener("click", () => {
    sfx.pop();
    speakText(item.arab, "ar-SA", 0.78);
  });
  document.getElementById("btnGotStar").addEventListener("click", () => {
    addStar(1, `Pintar! Bacaan "${item.latin}" ⭐`, {
      levelKey: key,
      doneId: state.itemIndex,
      detail: `${LEVEL_META[key].short} — "${item.latin}"`
    });
    renderArabicCardStage(data);
  });
  document.getElementById("btnPrev").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      markLevelVisited(key, state.itemIndex, "learn", data.length);
      renderArabicCardStage(data);
    }
  });
  document.getElementById("btnNext").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      markLevelVisited(key, state.itemIndex, "learn", data.length);
      renderArabicCardStage(data);
    }
  });
}

function renderDoaStage(data) {
  const item = data[state.itemIndex];
  const pct = ((state.itemIndex + 1) / data.length) * 100;
  const prog = loadProgressData();
  const isDone = getLevelProgress(prog, "level9").doneArr.includes(String(state.itemIndex));

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="stage-progress-track">
        <div class="stage-progress-fill" style="width:${pct}%"></div>
      </div>

      <h3 style="margin:4px 0 12px;color:#065f46;">🤲 ${escapeHtml(item.judul)}</h3>

      <div class="arab-stage-box">
        ${isDone ? `<span class="item-done-pill">✓ Sudah Hafal</span>` : ""}
        <p class="arab-medium">${escapeHtml(item.arab)}</p>
        <div class="latin-text" style="font-size:1.05rem;">${escapeHtml(item.latin)}</div>
        <p class="meaning-text" style="margin-top:8px;">Artinya: "${escapeHtml(item.arti)}"</p>
      </div>

      <div class="action-row">
        <button id="btnListenDoa" class="btn btn-primary">🔊 Dengarkan Doa</button>
        <button id="btnGotStar" class="btn btn-accent">⭐ Hafal!</button>
      </div>

      <div class="nav-row">
        <button id="btnPrev" class="btn btn-secondary" ${state.itemIndex === 0 ? "disabled" : ""}>⬅ Sebelumnya</button>
        <span class="progress-label">${state.itemIndex + 1} / ${data.length}</span>
        <button id="btnNext" class="btn btn-secondary" ${state.itemIndex === data.length - 1 ? "disabled" : ""}>Lanjut ➜</button>
      </div>
    </div>
  `;

  document.getElementById("btnListenDoa").addEventListener("click", () => {
    sfx.pop();
    playAudioUrl(item.audio || "", item.arab, "ar-SA");
  });
  document.getElementById("btnGotStar").addEventListener("click", () => {
    addStar(1, `MasyaAllah! Hafal ${item.judul} ⭐`, {
      levelKey: "level9",
      doneId: state.itemIndex,
      detail: `Doa Harian — ${item.judul}`
    });
    renderDoaStage(data);
  });
  document.getElementById("btnPrev").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex > 0) {
      state.itemIndex--;
      markLevelVisited("level9", state.itemIndex, "learn", data.length);
      renderDoaStage(data);
    }
  });
  document.getElementById("btnNext").addEventListener("click", () => {
    sfx.pop();
    if (state.itemIndex < data.length - 1) {
      state.itemIndex++;
      markLevelVisited("level9", state.itemIndex, "learn", data.length);
      renderDoaStage(data);
    }
  });
}

async function fetchSurahFromEquran(nomor) {
  if (state.surahCache[nomor]) return state.surahCache[nomor];
  const res = await fetch(`https://equran.id/api/v2/surat/${nomor}`);
  if (!res.ok) throw new Error("Gagal mengambil murotal");
  const json = await res.json();
  state.surahCache[nomor] = json.data;
  return json.data;
}

async function renderSurahStage(data) {
  const current = data[state.itemIndex];
  const prog = loadProgressData();
  const doneSet = new Set(getLevelProgress(prog, "level10").doneArr);
  const isDone = doneSet.has(String(state.itemIndex));

  const pills = data
    .map(
      (s, i) =>
        `<button class="surah-pill ${i === state.itemIndex ? "active" : ""}${doneSet.has(String(i)) ? " is-done" : ""}" data-idx="${i}">${doneSet.has(String(i)) ? "✓ " : ""}${escapeHtml(s.nama)}</button>`
    )
    .join("");

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="surah-pills">${pills}</div>
      <div id="surahBody">
        <div class="spinner"></div>
        <p style="font-weight:700;color:var(--muted);">Memuat surat &amp; audio murotal dari equran.id...</p>
      </div>
    </div>
  `;

  els.levelContent.querySelectorAll(".surah-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      sfx.pop();
      state.itemIndex = Number(pill.dataset.idx);
      markLevelVisited("level10", state.itemIndex, "learn", data.length);
      renderSurahStage(data);
    });
  });

  const bodyEl = document.getElementById("surahBody");
  try {
    const surah = await fetchSurahFromEquran(current.nomor);
    const fullAudioUrl = surah.audioFull?.["05"] || surah.audioFull?.["01"] || "";
    const ayahsHtml = surah.ayat
      .map(
        (a) => `
        <div class="ayah-card">
          <div class="ayah-head">
            <span class="ayah-num">Ayat ${a.nomorAyat}</span>
            <button class="ayah-play-btn" data-audio="${escapeHtml(a.audio?.["05"] || a.audio?.["01"] || "")}" data-arab="${escapeHtml(a.teksArab)}">🔊 Putar</button>
          </div>
          <p class="ayah-arab">${escapeHtml(a.teksArab)}</p>
          <p class="ayah-latin">${escapeHtml(a.teksLatin)}</p>
          <p class="ayah-id">${escapeHtml(a.teksIndonesia)}</p>
        </div>`
      )
      .join("");

    bodyEl.innerHTML = `
      <h3 style="margin:6px 0 4px;color:#065f46;">${escapeHtml(surah.namaLatin)} (${escapeHtml(surah.nama)}) ${isDone ? `<span class="item-done-pill" style="margin-left:6px;vertical-align:middle;">✓ Hafal</span>` : ""}</h3>
      <p style="margin:0 0 12px;font-weight:700;color:var(--muted);">${escapeHtml(surah.arti)} · ${surah.jumlahAyat} ayat</p>
      <div class="action-row" style="margin-bottom:14px;">
        <button id="btnPlayFullSurah" class="btn btn-primary">▶️ Putar Full Murotal</button>
        <button id="btnStopSurah" class="btn btn-secondary">⏹️ Berhenti</button>
        <button id="btnSurahStar" class="btn btn-accent">⭐ Sudah Hafal!</button>
      </div>
      <div class="ayah-list">${ayahsHtml}</div>
    `;

    document.getElementById("btnPlayFullSurah").addEventListener("click", () => {
      playAudioUrl(fullAudioUrl, "", "ar-SA");
      showToast(`Memutar murotal ${surah.namaLatin}`);
    });
    document.getElementById("btnStopSurah").addEventListener("click", () => {
      stopAllAudio();
    });
    document.getElementById("btnSurahStar").addEventListener("click", () => {
      addStar(1, `MasyaAllah! Surat ${surah.namaLatin} ⭐`, {
        levelKey: "level10",
        doneId: state.itemIndex,
        detail: `Surat Pendek — ${surah.namaLatin}`
      });
      renderSurahStage(data);
    });
    bodyEl.querySelectorAll(".ayah-play-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        playAudioUrl(btn.dataset.audio, btn.dataset.arab, "ar-SA");
      });
    });
  } catch (err) {
    bodyEl.innerHTML = `
      <div class="arab-stage-box">
        <h3 style="margin:0 0 6px;">${escapeHtml(current.nama)}</h3>
        <p class="meaning-text">Koneksi internet diperlukan untuk memuat ayat &amp; audio murotal dari <code>equran.id</code>.</p>
      </div>
    `;
  }
}

// --- Kuis Mini ---
function getQuizPool(key) {
  const data = state.cache[key] || [];
  if (key === "hijaiyah") {
    return data.map((d, idx) => ({
      idx,
      prompt: `Mana huruf ${d.nama}?`,
      answer: d.huruf,
      display: d.nama,
      isArab: true
    }));
  }
  if (key === "level9") {
    return data.map((d, idx) => ({
      idx,
      prompt: `Doa apakah ini: "${d.arti}"?`,
      answer: d.judul,
      display: d.judul,
      isArab: false
    }));
  }
  if (key === "level10") {
    return data.map((d, idx) => ({
      idx,
      prompt: `Manakah yang termasuk surat ${d.nama}?`,
      answer: d.nama,
      display: d.arti,
      isArab: false
    }));
  }
  return data.map((d, idx) => ({
    idx,
    prompt: `Mana bacaan "${d.latin}"?`,
    answer: d.arab,
    display: d.latin,
    isArab: true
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
  const options = [correct.answer];

  while (options.length < Math.min(3, pool.length)) {
    const pick = pool[Math.floor(Math.random() * pool.length)].answer;
    if (!options.includes(pick)) options.push(pick);
  }
  options.sort(() => Math.random() - 0.5);
  state.quizLocked = false;

  els.levelContent.innerHTML = `
    <div class="stage-card">
      <div class="arab-stage-box" style="padding:18px;">
        <h3 class="quiz-prompt" style="margin:0;">${escapeHtml(correct.prompt)}</h3>
      </div>
      <div class="quiz-options">
        ${options
          .map(
            (opt) =>
              `<button class="quiz-opt ${correct.isArab ? "is-arab" : ""}" data-opt="${escapeHtml(opt)}">${escapeHtml(opt)}</button>`
          )
          .join("")}
      </div>
      <button id="btnNextQ" class="btn btn-primary hidden">Soal Berikutnya ➜</button>
    </div>
  `;

  if (window.bacaSoalNusa) {
    window.bacaSoalNusa(correct.prompt, options, {
      pilihanLang: correct.isArab ? "ar-SA" : "id-ID",
      tombolElements: els.levelContent.querySelectorAll(".quiz-opt")
    });
  }

  const optButtons = Array.from(els.levelContent.querySelectorAll(".quiz-opt"));
  optButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (state.quizLocked) return;
      if (window.hentikanSuaraNusa) window.hentikanSuaraNusa();
      state.quizLocked = true;
      const chosen = btn.dataset.opt;
      if (chosen === correct.answer) {
        btn.classList.add("correct");
        addStar(1, "MasyaAllah, Benar! +1 Bintang ⭐", {
          levelKey: key,
          doneId: correct.idx,
          detail: `Kuis ${LEVEL_META[key].short} — Benar!`
        });
        if (correct.isArab) speakText(correct.answer, "ar-SA", 0.8);
      } else {
        sfx.wrong();
        btn.classList.add("wrong");
        const rightBtn = optButtons.find((b) => b.dataset.opt === correct.answer);
        if (rightBtn) rightBtn.classList.add("correct");
      }
      document.getElementById("btnNextQ").classList.remove("hidden");
    });
  });

  document.getElementById("btnNextQ").addEventListener("click", () => {
    if (window.hentikanSuaraNusa) window.hentikanSuaraNusa();
    sfx.pop();
    renderQuiz();
  });
}

(function restoreRoute() {
  const h = (window.location.hash || "").replace(/^#/, "");
  if (h.startsWith("level/")) {
    const lk = h.slice(6);
    if (LEVEL_META[lk]) { openLevel(lk); return; }
  } else if (h === "menu") {
    showScreen("menu", "Pilih Level Mengaji");
    return;
  }
  try {
    const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || "null");
    if (r && r.view === "level" && r.level && LEVEL_META[r.level]) {
      openLevel(r.level);
      return;
    }
  } catch (_) {}
  showScreen("menu", "NUSA Ayo Mengaji");
})();
