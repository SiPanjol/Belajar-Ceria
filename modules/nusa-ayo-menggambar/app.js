/* ================= NUSA AYO MENGGAMBAR v10 — MENU TEMATIK, PROGRES PER LEVEL, QUICK-JUMP & WATERMARK NAMA ================= */
(() => {
  'use strict';

  const LEVEL_KEYS = [
    'dasar', 'level1', 'level2', 'level3', 'level4',
    'level5', 'level6', 'level7', 'level8', 'level9', 'level10'
  ];

  const LEVEL_META = {
    dasar: {
      title: 'Garis & Bentuk Dasar',
      badge: 'Dasar',
      short: 'Garis & Bentuk',
      sub: 'Lurus, tegak, lengkung & zig-zag',
      icon: '〰️',
      cat: 'dasar',
      themeNum: 0,
      tags: ['Motorik', 'Pemula'],
      previews: ['━', '⌒', '〰️']
    },
    level1: {
      title: 'Level 1 · Alam & Langit',
      badge: 'Level 1',
      short: 'Alam & Langit',
      sub: 'Matahari, awan, bulan & bintang',
      icon: '☀️',
      cat: 'dasar',
      themeNum: 1,
      tags: ['Alam', 'Langit'],
      previews: ['☀️', '☁️', '⭐']
    },
    level2: {
      title: 'Level 2 · Buah & Camilan',
      badge: 'Level 2',
      short: 'Buah & Camilan',
      sub: 'Jeruk, es krim & donat',
      icon: '🍊',
      cat: 'dasar',
      themeNum: 2,
      tags: ['Buah', 'Camilan'],
      previews: ['🍊', '🍦', '🍩']
    },
    level3: {
      title: 'Level 3 · Tumbuhan',
      badge: 'Level 3',
      short: 'Tumbuhan',
      sub: 'Bunga, pohon & jamur',
      icon: '🌸',
      cat: 'dasar',
      themeNum: 3,
      tags: ['Bunga', 'Pohon'],
      previews: ['🌸', '🌳', '🍄']
    },
    level4: {
      title: 'Level 4 · Benda Rumah',
      badge: 'Level 4',
      short: 'Benda Rumah',
      sub: 'Rumah, balon & payung',
      icon: '🏠',
      cat: 'benda',
      themeNum: 4,
      tags: ['Rumah', 'Benda'],
      previews: ['🏠', '🎈', '☂️']
    },
    level5: {
      title: 'Level 5 · Kendaraan',
      badge: 'Level 5',
      short: 'Kendaraan',
      sub: 'Mobil, perahu & roket',
      icon: '🚗',
      cat: 'benda',
      themeNum: 5,
      tags: ['Darat', 'Laut & Udara'],
      previews: ['🚗', '⛵', '🚀']
    },
    level6: {
      title: 'Level 6 · Hewan Air',
      badge: 'Level 6',
      short: 'Hewan Air',
      sub: 'Ikan & ubur-ubur',
      icon: '🐟',
      cat: 'hewan',
      themeNum: 6,
      tags: ['Air', 'Hewan'],
      previews: ['🐟', '🪼', '🫧']
    },
    level7: {
      title: 'Level 7 · Hewan Darat',
      badge: 'Level 7',
      short: 'Hewan Darat',
      sub: 'Kucing & kelinci',
      icon: '🐱',
      cat: 'hewan',
      themeNum: 7,
      tags: ['Darat', 'Lucu'],
      previews: ['🐱', '🐰', '🐾']
    },
    level8: {
      title: 'Level 8 · Hewan Udara',
      badge: 'Level 8',
      short: 'Hewan Udara',
      sub: 'Kupu-kupu & kepik',
      icon: '🦋',
      cat: 'hewan',
      themeNum: 8,
      tags: ['Sayap', 'Serangga'],
      previews: ['🦋', '🐞', '🌼']
    },
    level9: {
      title: 'Level 9 · Karakter',
      badge: 'Level 9',
      short: 'Karakter',
      sub: 'Wajah senyum & robot',
      icon: '🤖',
      cat: 'hewan',
      themeNum: 9,
      tags: ['Ekspresi', 'Robot'],
      previews: ['😊', '🤖', '⭐']
    },
    level10: {
      title: 'Level 10 · Kreasi Bebas',
      badge: 'Level 10',
      short: 'Kreasi Bebas',
      sub: 'Tantangan & kanvas bebas',
      icon: '🎨',
      cat: 'hewan',
      themeNum: 10,
      tags: ['Kreatif', 'Bebas'],
      previews: ['🌄', '🖌️', '✨']
    }
  };

  const TROPHIES = [
    { id: 't1', icon: '🖍️', name: 'Krayon Pertama', desc: 'Kumpulkan 1 bintang pertama.', req: 1 },
    { id: 't2', icon: '🌈', name: 'Pelukis Cilik', desc: 'Kumpulkan 5 bintang.', req: 5 },
    { id: 't3', icon: '🌟', name: 'Jagoan Garis', desc: 'Kumpulkan 10 bintang.', req: 10 },
    { id: 't4', icon: '🎨', name: 'Seniman Hebat', desc: 'Kumpulkan 20 bintang.', req: 20 },
    { id: 't5', icon: '👑', name: 'Juara Menggambar', desc: 'Kumpulkan 30 bintang.', req: 30 }
  ];

  const META_KEY = 'nusa_draw_meta_v1';
  const ROUTE_KEY = 'nusa_menggambar_route_v1';

  function loadCompletedSafe() {
    try {
      const arr = JSON.parse(localStorage.getItem('nusa_draw_done') || '[]');
      return Array.isArray(arr) ? arr : [];
    } catch (_) {
      return [];
    }
  }

  function loadMeta() {
    try {
      const obj = JSON.parse(localStorage.getItem(META_KEY) || 'null');
      if (obj && typeof obj === 'object') {
        return {
          lastLevel: obj.lastLevel && LEVEL_META[obj.lastLevel] ? obj.lastLevel : '',
          lastItemIdx: Math.max(0, Number(obj.lastItemIdx) || 0),
          lastTs: Number(obj.lastTs) || 0,
          totals: obj.totals && typeof obj.totals === 'object' ? obj.totals : {}
        };
      }
    } catch (_) {}
    return { lastLevel: '', lastItemIdx: 0, lastTs: 0, totals: {} };
  }

  function saveMeta(meta) {
    try {
      localStorage.setItem(META_KEY, JSON.stringify(meta));
    } catch (_) {}
  }

  function markLevelVisited(levelId, itemIdx = 0, totalCount = 0) {
    if (!LEVEL_META[levelId]) return;
    const meta = loadMeta();
    meta.lastLevel = levelId;
    meta.lastItemIdx = Math.max(0, Number(itemIdx) || 0);
    meta.lastTs = Date.now();
    if (totalCount > 0) meta.totals[levelId] = totalCount;
    saveMeta(meta);
  }

  function getLevelStats(levelId, meta) {
    const prefix = levelId + ':';
    const done = state.completed.filter((k) => typeof k === 'string' && k.startsWith(prefix)).length;
    const total = Number((meta && meta.totals && meta.totals[levelId]) || 0);
    return { done, total };
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getNamaSiswaAktif() {
    try {
      const sess = JSON.parse(localStorage.getItem('nusa_session_v1') || 'null');
      if (sess && (sess.nama || sess.username)) {
        return String(sess.nama || sess.username).trim();
      }
    } catch (_) {}
    return 'Siswa NUSA';
  }

  const state = {
    view: 'home',
    stars: Number(localStorage.getItem('nusa_draw_stars') || 0),
    completed: loadCompletedSafe(),
    sfxOn: localStorage.getItem('nusa_draw_sfx') !== 'off',
    musicOn: localStorage.getItem('nusa_draw_music') !== 'off',
    menuFilter: 'all', // all | dasar | benda | hewan
    menuQuery: '',
    levelId: 'dasar',
    cache: {},
    data: null,
    itemIdx: 0,
    stepIdx: 0,
    showGuide: true,
    color: '#22c55e',
    size: 8,
    eraser: false,
    drawing: false,
    hasStroke: false,
    strokePixels: 0,
    history: []
  };

  // Elements
  const homeView = document.getElementById('homeView');
  const menuView = document.getElementById('menuView');
  const levelView = document.getElementById('levelView');
  const btnBack = document.getElementById('btnBack');
  const brandHome = document.getElementById('brandHome');
  const headerTitle = document.getElementById('headerTitle');
  const btnMusic = document.getElementById('btnMusic');
  const btnSfx = document.getElementById('btnSfx');
  const btnTrophy = document.getElementById('btnTrophy');
  const bgmHome = document.getElementById('bgmHome');

  const btnStartLearn = document.getElementById('btnStartLearn');
  const btnScrollProfile = document.getElementById('btnScrollProfile');
  const btnStartBottom = document.getElementById('btnStartBottom');
  const profileSection = document.getElementById('profileSection');

  const starCount = document.getElementById('starCount');
  const statStars = document.getElementById('statStars');
  const statTrophyUnlocked = document.getElementById('statTrophyUnlocked');
  const homeProgressFill = document.getElementById('homeProgressFill');
  const heroProgressLabel = document.getElementById('heroProgressLabel');
  const mgHeroLevelsDone = document.getElementById('mgHeroLevelsDone');
  const mgResumeBanner = document.getElementById('mgResumeBanner');
  const mgFilterBar = document.getElementById('mgFilterBar');
  const mgMenuGrid = document.getElementById('mgMenuGrid');
  const mgLevelPills = document.getElementById('mgLevelPills');

  const stageProgressFill = document.getElementById('stageProgressFill');
  const currentLevelTitle = document.getElementById('currentLevelTitle');
  const progressText = document.getElementById('progressText');
  const toggleGuide = document.getElementById('toggleGuide');
  const btnSpeak = document.getElementById('btnSpeak');
  const targetLabel = document.getElementById('targetLabel');
  const itemDonePill = document.getElementById('itemDonePill');
  const stepText = document.getElementById('stepText');
  const stepChip = document.getElementById('stepChip');

  const guideCanvas = document.getElementById('guideCanvas');
  const drawCanvas = document.getElementById('drawCanvas');
  const gCtx = guideCanvas.getContext('2d');
  const dCtx = drawCanvas.getContext('2d');

  const coverageFill = document.getElementById('coverageFill');
  const coverageLabel = document.getElementById('coverageLabel');
  const statusHint = document.getElementById('statusHint');

  const btnEraser = document.getElementById('btnEraser');
  const btnUndo = document.getElementById('btnUndo');
  const btnClear = document.getElementById('btnClear');
  const btnSave = document.getElementById('btnSave');
  const btnCheck = document.getElementById('btnCheck');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');

  const trophyModal = document.getElementById('trophyModal');
  const btnCloseTrophy = document.getElementById('btnCloseTrophy');
  const trophyGrid = document.getElementById('trophyGrid');
  const confettiLayer = document.getElementById('confettiLayer');
  const toastEl = document.getElementById('toast');

  let pulseFrame = null;
  let toastTimer = null;
  let audioCtx = null;

  function playTone(freq = 660, dur = 0.09, type = 'sine') {
    if (!state.sfxOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (_) {}
  }

  function playFanfare() {
    playTone(523, 0.1, 'triangle');
    setTimeout(() => playTone(659, 0.1, 'triangle'), 90);
    setTimeout(() => playTone(784, 0.16, 'triangle'), 180);
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2200);
  }

  function speak(text) {
    if (!state.sfxOn || !('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'id-ID';
    u.rate = 0.95;
    window.speechSynthesis.speak(u);
  }

  function launchConfetti() {
    const colors = ['#22c55e', '#facc15', '#3b82f6', '#ec4899', '#f97316', '#a855f7'];
    for (let i = 0; i < 28; i++) {
      const p = document.createElement('span');
      p.className = 'confetti-piece';
      p.style.left = Math.random() * 100 + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = Math.random() * 0.25 + 's';
      confettiLayer.appendChild(p);
      setTimeout(() => p.remove(), 1700);
    }
  }

  function updateAudioButtons() {
    btnMusic.textContent = state.musicOn ? '🎵' : '🔇';
    btnMusic.classList.toggle('muted', !state.musicOn);
    btnSfx.textContent = state.sfxOn ? '🔊' : '🔇';
    btnSfx.classList.toggle('muted', !state.sfxOn);
  }

  function syncMusic() {
    if (!bgmHome) return;
    if (state.musicOn && state.view !== 'level') {
      bgmHome.volume = 0.35;
      bgmHome.play().catch(() => {});
    } else {
      bgmHome.pause();
    }
  }

  function countCompletedLevels(meta) {
    let completedLv = 0;
    LEVEL_KEYS.forEach((k) => {
      const st = getLevelStats(k, meta);
      if (st.total > 0 && st.done >= st.total) completedLv++;
    });
    return completedLv;
  }

  function saveState(activityDetail = '') {
    localStorage.setItem('nusa_draw_stars', String(state.stars));
    localStorage.setItem('nusa_draw_done', JSON.stringify(state.completed));
    if (window.syncNusaStar) {
      window.syncNusaStar('menggambar', state.stars, activityDetail || undefined);
    }
    updateStats();
  }

  function updateStats() {
    const unlocked = TROPHIES.filter((t) => state.stars >= t.req).length;
    starCount.textContent = state.stars;
    if (statStars) statStars.textContent = state.stars;
    if (statTrophyUnlocked) statTrophyUnlocked.textContent = `${unlocked}/${TROPHIES.length}`;

    const goal = Math.max(10, Math.ceil((state.stars + 1) / 10) * 10);
    const currentInTier = state.stars % 10;
    const pct = state.stars > 0 && currentInTier === 0 ? 100 : Math.round((currentInTier / 10) * 100);
    if (homeProgressFill) homeProgressFill.style.width = pct + '%';
    if (heroProgressLabel) heroProgressLabel.textContent = `${state.stars} / ${goal} ⭐`;

    if (mgHeroLevelsDone) {
      const meta = loadMeta();
      const lvDone = countCompletedLevels(meta);
      mgHeroLevelsDone.textContent = `${lvDone} / ${LEVEL_KEYS.length} Level Selesai · 🏆 ${unlocked}/${TROPHIES.length}`;
    }
  }

  function renderTrophies() {
    trophyGrid.innerHTML = '';
    TROPHIES.forEach((t) => {
      const ok = state.stars >= t.req;
      const el = document.createElement('div');
      el.className = 'trophy-item ' + (ok ? 'unlocked' : 'locked');
      el.innerHTML = `
        <div class="trophy-icon">${t.icon}</div>
        <div class="trophy-info">
          <h4>${escapeHtml(t.name)}</h4>
          <p>${escapeHtml(t.desc)}</p>
        </div>
        <span class="trophy-status">${ok ? 'Terbuka' : `${t.req} ⭐`}</span>
      `;
      trophyGrid.appendChild(el);
    });
  }

  /* ================= MENU LEVEL PREMIUM ================= */
  function renderResumeBanner(meta) {
    if (!mgResumeBanner) return;
    const key = meta.lastLevel;
    if (!key || !LEVEL_META[key]) {
      mgResumeBanner.classList.add('hidden');
      mgResumeBanner.innerHTML = '';
      return;
    }
    const lv = LEVEL_META[key];
    const st = getLevelStats(key, meta);
    const subText = st.total > 0
      ? `${lv.badge} · ${st.done}/${st.total} selesai (${Math.min(100, Math.round((st.done / st.total) * 100))}%)`
      : (st.done > 0 ? `${lv.badge} · ${st.done} gambar selesai` : `${lv.badge} · Yuk lanjut menggambar!`);

    mgResumeBanner.classList.remove('hidden');
    mgResumeBanner.innerHTML = `
      <div class="mg-resume-card mg-theme-${lv.themeNum}" role="button" tabindex="0" aria-label="Lanjutkan ${escapeHtml(lv.short)}">
        <div class="mg-resume-thumb">${escapeHtml(lv.icon)}</div>
        <div class="mg-resume-info">
          <span class="mg-resume-pill">🎨 Lanjutkan Menggambar</span>
          <div class="mg-resume-title">${escapeHtml(lv.short)}</div>
          <div class="mg-resume-sub">${escapeHtml(subText)}</div>
        </div>
        <span class="mg-resume-btn">Lanjutkan →</span>
      </div>
    `;

    const card = mgResumeBanner.querySelector('.mg-resume-card');
    const go = () => {
      playTone(580, 0.08);
      openLevel(key, { resumeItem: true });
    };
    card.addEventListener('click', go);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
    });
  }

  function updateFilterChipsUI() {
    const wrap = document.getElementById('mgFilterChips');
    if (!wrap) return;
    const counts = {
      all: LEVEL_KEYS.length,
      dasar: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === 'dasar').length,
      benda: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === 'benda').length,
      hewan: LEVEL_KEYS.filter((k) => LEVEL_META[k].cat === 'hewan').length
    };
    const defs = [
      { id: 'all', label: 'Semua', count: counts.all },
      { id: 'dasar', label: 'Dasar & Alam', count: counts.dasar },
      { id: 'benda', label: 'Benda & Kendaraan', count: counts.benda },
      { id: 'hewan', label: 'Hewan & Kreasi', count: counts.hewan }
    ];
    wrap.innerHTML = defs.map((d) => `
      <button type="button" class="mg-filter-chip${state.menuFilter === d.id ? ' is-active' : ''}" data-mg-cat="${d.id}">
        ${d.label} <b>${d.count}</b>
      </button>
    `).join('');
    wrap.querySelectorAll('[data-mg-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        playTone(520, 0.05);
        state.menuFilter = btn.dataset.mgCat;
        updateFilterChipsUI();
        renderMenuGridOnly();
      });
    });
  }

  function ensureFilterBar() {
    if (!mgFilterBar) return;
    if (mgFilterBar.dataset.ready === '1') {
      updateFilterChipsUI();
      return;
    }
    mgFilterBar.dataset.ready = '1';
    mgFilterBar.innerHTML = `
      <div class="mg-filter-group" id="mgFilterChips"></div>
      <div class="mg-search-wrap">
        <span class="mg-search-ico" aria-hidden="true">🔍</span>
        <input id="mgSearchInput" class="mg-search-input" type="search" placeholder="Cari tema gambar..." autocomplete="off" />
      </div>
    `;
    const input = document.getElementById('mgSearchInput');
    if (input) {
      input.addEventListener('input', (e) => {
        state.menuQuery = (e.target.value || '').trim().toLowerCase();
        renderMenuGridOnly();
      });
    }
    updateFilterChipsUI();
  }

  function renderMenuGridOnly() {
    if (!mgMenuGrid) return;
    const meta = loadMeta();
    const filteredKeys = LEVEL_KEYS.filter((k) => {
      const m = LEVEL_META[k];
      if (state.menuFilter !== 'all' && m.cat !== state.menuFilter) return false;
      if (state.menuQuery) {
        const hay = `${m.badge} ${m.short} ${m.sub} ${(m.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(state.menuQuery)) return false;
      }
      return true;
    });

    if (!filteredKeys.length) {
      mgMenuGrid.innerHTML = `
        <div class="mg-empty-state">
          <div class="mg-empty-ico">🎨</div>
          <div class="mg-empty-title">Tema gambar tidak ditemukan</div>
          <p class="mg-empty-sub">Coba ganti kata pencarian atau pilih tab "Semua".</p>
          <button type="button" class="mg-reset-btn" id="mgResetFilter">Tampilkan Semua</button>
        </div>
      `;
      document.getElementById('mgResetFilter')?.addEventListener('click', () => {
        state.menuFilter = 'all';
        state.menuQuery = '';
        const s = document.getElementById('mgSearchInput');
        if (s) s.value = '';
        updateFilterChipsUI();
        renderMenuGridOnly();
      });
      return;
    }

    mgMenuGrid.innerHTML = filteredKeys.map((key) => {
      const lv = LEVEL_META[key];
      const st = getLevelStats(key, meta);
      const hasTotal = st.total > 0;
      const isComplete = hasTotal && st.done >= st.total;
      const pct = hasTotal ? Math.min(100, Math.round((st.done / st.total) * 100)) : Math.min(100, st.done * 25);
      const countChip = hasTotal ? `${st.total} Gambar` : 'Panduan Bertahap';
      const starPill = isComplete ? '🏆 Lulus!' : `⭐ ${st.done}`;
      const progLeft = hasTotal ? `${st.done} / ${st.total} Selesai` : (st.done > 0 ? `${st.done} Gambar selesai` : 'Belum dimulai');
      const progRight = hasTotal ? `${pct}%` : (st.done > 0 ? 'Aktif' : 'Baru');
      const ctaText = isComplete ? 'Ulangi →' : (st.done > 0 ? 'Lanjut →' : 'Mulai →');
      const extraCount = hasTotal && st.total > lv.previews.length ? st.total - lv.previews.length : 0;

      return `
        <button type="button" class="mg-card mg-theme-${lv.themeNum}${isComplete ? ' is-complete' : ''}" data-level="${key}">
          <div class="mg-deco" aria-hidden="true"></div>
          <div class="mg-top">
            <div class="mg-top-left">
              <span class="mg-badge">${escapeHtml(lv.badge)}</span>
              <span class="mg-count-chip">${escapeHtml(countChip)}</span>
            </div>
            <span class="mg-star-pill">${starPill}</span>
          </div>
          <div class="mg-body">
            <div class="mg-icon">${escapeHtml(lv.icon)}</div>
            <div class="mg-text">
              <h3 class="mg-title">${escapeHtml(lv.short)}</h3>
              <p class="mg-sub">${escapeHtml(lv.sub)}</p>
              <div class="mg-tags">
                ${(lv.tags || []).map((tg) => `<span class="mg-tag">${escapeHtml(tg)}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="mg-preview-strip" aria-hidden="true">
            ${(lv.previews || []).map((pv, i) => `
              <span class="mg-mini-chip mc-${i}">${escapeHtml(pv)}</span>
            `).join('')}
            ${extraCount > 0 ? `<span class="mg-mini-more">+${extraCount}</span>` : ''}
            ${meta.lastLevel === key ? `<span class="mg-last-tag">Terakhir</span>` : ''}
          </div>
          <div class="mg-footer">
            <div class="mg-prog-wrap">
              <div class="mg-prog-row">
                <span class="mg-prog-text">${escapeHtml(progLeft)}</span>
                <span class="mg-prog-pct">${escapeHtml(progRight)}</span>
              </div>
              <div class="mg-prog-track"><span style="width:${pct}%"></span></div>
            </div>
            <span class="mg-cta">${ctaText}</span>
          </div>
        </button>
      `;
    }).join('');

    mgMenuGrid.querySelectorAll('.mg-card').forEach((card) => {
      card.addEventListener('click', () => openLevel(card.dataset.level));
    });
  }

  function renderMenuCards() {
    const meta = loadMeta();
    renderResumeBanner(meta);
    ensureFilterBar();
    renderMenuGridOnly();
    updateStats();
  }

  function renderLevelPills(activeKey) {
    if (!mgLevelPills) return;
    mgLevelPills.innerHTML = LEVEL_KEYS.map((key) => {
      const lv = LEVEL_META[key];
      const activeCls = key === activeKey ? ' is-active' : '';
      return `
        <button type="button" class="mg-lv-pill mg-pill-${lv.themeNum}${activeCls}" data-lv-jump="${key}">
          <span>${escapeHtml(lv.icon)}</span>
          <span>${escapeHtml(lv.badge)}</span>
        </button>
      `;
    }).join('');

    mgLevelPills.querySelectorAll('[data-lv-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.lvJump;
        if (target && target !== state.levelId) {
          openLevel(target);
        }
      });
    });

    const activePill = mgLevelPills.querySelector('.is-active');
    if (activePill && typeof activePill.scrollIntoView === 'function') {
      activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  /* ================= NAVIGASI ================= */
  function saveRoute(v, levelId = '') {
    try {
      sessionStorage.setItem(ROUTE_KEY, JSON.stringify({ view: v, level: levelId }));
    } catch (_) {}
    const hash = v === 'level' && levelId ? `#level/${levelId}` : v === 'menu' ? '#menu' : '#home';
    try {
      if (window.location.hash !== hash) history.replaceState(null, '', hash);
    } catch (_) {}
  }

  function showView(v) {
    if (v === 'home') v = 'menu';
    state.view = v;
    homeView.classList.toggle('hidden', true);
    menuView.classList.toggle('hidden', v !== 'menu');
    levelView.classList.toggle('hidden', v !== 'level');
    btnBack.classList.toggle('hidden', v === 'menu');

    if (headerTitle) {
      headerTitle.textContent = v === 'level' && LEVEL_META[state.levelId]
        ? LEVEL_META[state.levelId].short
        : 'NUSA Ayo Menggambar';
    }
    if (v === 'menu') {
      renderMenuCards();
    }
    saveRoute(v, v === 'level' ? (state.levelId || '') : '');
    if (v !== 'level' && pulseFrame) {
      cancelAnimationFrame(pulseFrame);
      pulseFrame = null;
    }
    syncMusic();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function openLevel(levelId, opts = {}) {
    if (!LEVEL_META[levelId]) return;
    playTone(580, 0.08);
    try {
      let data = state.cache[levelId];
      if (!data) {
        const res = await fetch(`data/${levelId}.json?v=8`);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        data = await res.json();
        state.cache[levelId] = data;
      }
      state.data = data;
      state.levelId = levelId;
      const total = Array.isArray(data.items) ? data.items.length : 0;
      const meta = loadMeta();
      let startIdx = 0;
      if (opts.resumeItem && meta.lastLevel === levelId && meta.lastItemIdx < total) {
        startIdx = meta.lastItemIdx;
      }
      state.itemIdx = startIdx;
      state.stepIdx = 0;
      markLevelVisited(levelId, state.itemIdx, total);
      clearDrawing(false);
      showView('level');
      renderLevelPills(levelId);
      renderStage();
    } catch (err) {
      showToast('Gagal memuat materi ' + levelId);
      console.error(err);
    }
  }

  /* ================= CANVAS & PANDUAN GAMBAR ================= */
  function runShapes(ctx, shapes = []) {
    shapes.forEach((s) => {
      const type = s[0];
      ctx.beginPath();
      if (type === 'line') {
        ctx.moveTo(s[1], s[2]);
        ctx.lineTo(s[3], s[4]);
      } else if (type === 'circle') {
        ctx.arc(s[1], s[2], s[3], 0, Math.PI * 2);
      } else if (type === 'ellipse') {
        ctx.ellipse(s[1], s[2], s[3], s[4], s[5] || 0, 0, Math.PI * 2);
      } else if (type === 'arc') {
        ctx.arc(s[1], s[2], s[3], s[4], s[5]);
      } else if (type === 'rect') {
        ctx.rect(s[1], s[2], s[3], s[4]);
      } else if (type === 'poly') {
        s[1].forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
      } else if (type === 'quad') {
        ctx.moveTo(s[1], s[2]);
        ctx.quadraticCurveTo(s[3], s[4], s[5], s[6]);
      } else if (type === 'bezier') {
        ctx.moveTo(s[1], s[2]);
        ctx.bezierCurveTo(s[3], s[4], s[5], s[6], s[7], s[8]);
      }
      ctx.stroke();
    });
  }

  function drawGuide() {
    if (pulseFrame) cancelAnimationFrame(pulseFrame);
    gCtx.clearRect(0, 0, guideCanvas.width, guideCanvas.height);
    if (!state.showGuide || !state.data) return;

    const item = state.data.items[state.itemIdx];
    const step = item.steps[state.stepIdx];

    const render = (t) => {
      gCtx.clearRect(0, 0, guideCanvas.width, guideCanvas.height);
      if (!state.showGuide) return;

      for (let i = 0; i < state.stepIdx; i++) {
        const prev = item.steps[i];
        if (prev.shapes && prev.shapes.length) {
          gCtx.save();
          gCtx.strokeStyle = '#cbd5e1';
          gCtx.lineWidth = 6;
          gCtx.setLineDash([]);
          gCtx.lineCap = 'round';
          gCtx.lineJoin = 'round';
          runShapes(gCtx, prev.shapes);
          gCtx.restore();
        }
      }

      if (step.shapes && step.shapes.length) {
        gCtx.save();
        gCtx.strokeStyle = '#94a3b8';
        gCtx.lineWidth = 7;
        gCtx.setLineDash([16, 14]);
        gCtx.lineCap = 'round';
        gCtx.lineJoin = 'round';
        runShapes(gCtx, step.shapes);
        gCtx.restore();
      }

      if (step.dot) {
        const [dx, dy] = step.dot;
        const pulse = 10 + Math.sin(t / 220) * 5;
        gCtx.save();
        gCtx.fillStyle = 'rgba(34, 197, 94, 0.28)';
        gCtx.beginPath();
        gCtx.arc(dx, dy, pulse + 8, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.fillStyle = '#16a34a';
        gCtx.beginPath();
        gCtx.arc(dx, dy, 8, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.restore();
        pulseFrame = requestAnimationFrame(render);
      }
    };
    pulseFrame = requestAnimationFrame(render);
  }

  function updateCoverageUI() {
    const pct = Math.min(100, Math.round((state.strokePixels / 140) * 100));
    coverageFill.style.width = pct + '%';
    coverageLabel.textContent = pct + '%';
  }

  function renderStage() {
    if (!state.data) return;
    const items = state.data.items;
    const item = items[state.itemIdx];
    const step = item.steps[state.stepIdx];
    const doneKey = `${state.levelId}:${item.id}`;
    const isDone = state.completed.includes(doneKey);

    currentLevelTitle.textContent = (LEVEL_META[state.levelId] && LEVEL_META[state.levelId].title) || state.data.title;
    progressText.textContent = `${state.itemIdx + 1} / ${items.length}`;
    stageProgressFill.style.width = `${Math.round(((state.itemIdx + 1) / items.length) * 100)}%`;

    targetLabel.textContent = item.name;
    if (itemDonePill) itemDonePill.classList.toggle('hidden', !isDone);
    stepText.textContent = step.text;
    stepChip.textContent = `Langkah ${state.stepIdx + 1} / ${item.steps.length}`;

    btnPrev.disabled = state.itemIdx === 0;
    btnCheck.textContent = state.stepIdx < item.steps.length - 1 ? '✨ Lanjut Langkah' : '⭐ Selesai Gambar';
    statusHint.textContent = step.shapes && step.shapes.length
      ? 'Ikuti titik hijau & garis putus-putus dengan jarimu ya!'
      : 'Yuk berkreasi bebas di kanvas ini!';

    markLevelVisited(state.levelId, state.itemIdx, items.length);
    updateCoverageUI();
    drawGuide();
    speak(step.text);
  }

  function getPos(e) {
    const rect = drawCanvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (drawCanvas.width / rect.width),
      y: (e.clientY - rect.top) * (drawCanvas.height / rect.height)
    };
  }

  function pushHistory() {
    if (state.history.length > 20) state.history.shift();
    state.history.push(drawCanvas.toDataURL());
  }

  function clearDrawing(saveHist = true) {
    if (saveHist) pushHistory();
    dCtx.globalCompositeOperation = 'source-over';
    dCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
    state.strokePixels = 0;
    state.hasStroke = false;
    updateCoverageUI();
  }

  // Canvas drawing events
  drawCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    pushHistory();
    state.drawing = true;
    state.hasStroke = true;
    const p = getPos(e);
    dCtx.beginPath();
    dCtx.moveTo(p.x, p.y);
    dCtx.lineCap = 'round';
    dCtx.lineJoin = 'round';
    dCtx.lineWidth = state.eraser ? state.size * 2.2 : state.size;
    dCtx.globalCompositeOperation = state.eraser ? 'destination-out' : 'source-over';
    dCtx.strokeStyle = state.color;
    dCtx.lineTo(p.x + 0.1, p.y + 0.1);
    dCtx.stroke();
  });

  drawCanvas.addEventListener('pointermove', (e) => {
    if (!state.drawing) return;
    e.preventDefault();
    const p = getPos(e);
    dCtx.lineTo(p.x, p.y);
    dCtx.stroke();
    if (!state.eraser) {
      state.strokePixels += 1;
      if (state.strokePixels % 4 === 0) updateCoverageUI();
    }
  });

  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => {
    drawCanvas.addEventListener(ev, () => { state.drawing = false; });
  });

  // Navigation & Global buttons
  btnStartLearn?.addEventListener('click', () => { playTone(600, 0.08); showView('menu'); });
  btnStartBottom?.addEventListener('click', () => { playTone(600, 0.08); showView('menu'); });
  btnScrollProfile?.addEventListener('click', () => {
    playTone(500, 0.06);
    profileSection?.scrollIntoView({ behavior: 'smooth' });
  });
  brandHome.onclick = () => {
    playTone(520, 0.06);
    if (state.view === 'level') showView('menu');
    else window.location.href = '../../index.html';
  };
  btnBack.onclick = () => {
    playTone(460, 0.06);
    if (state.view === 'level') showView('menu');
    else showView('home');
  };

  btnMusic.onclick = () => {
    state.musicOn = !state.musicOn;
    localStorage.setItem('nusa_draw_music', state.musicOn ? 'on' : 'off');
    updateAudioButtons();
    syncMusic();
  };

  btnSfx.onclick = () => {
    state.sfxOn = !state.sfxOn;
    localStorage.setItem('nusa_draw_sfx', state.sfxOn ? 'on' : 'off');
    updateAudioButtons();
    if (!state.sfxOn && 'speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  btnTrophy.onclick = () => {
    playTone(720, 0.08);
    renderTrophies();
    trophyModal.classList.remove('hidden');
  };
  btnCloseTrophy.onclick = () => trophyModal.classList.add('hidden');
  trophyModal.addEventListener('click', (e) => {
    if (e.target === trophyModal) trophyModal.classList.add('hidden');
  });

  toggleGuide.onchange = (e) => {
    state.showGuide = e.target.checked;
    drawGuide();
  };

  btnSpeak.onclick = () => {
    if (!state.data) return;
    speak(state.data.items[state.itemIdx].steps[state.stepIdx].text);
  };

  // Colors & Brush
  document.querySelectorAll('#colorPicker .color-dot').forEach((dot) => {
    dot.onclick = () => {
      state.color = dot.dataset.color;
      state.eraser = false;
      btnEraser.classList.remove('active');
      document.querySelectorAll('#colorPicker .color-dot').forEach((d) => d.classList.remove('active'));
      dot.classList.add('active');
      playTone(620, 0.05);
    };
  });

  document.querySelectorAll('.size-btn[data-size]').forEach((btn) => {
    btn.onclick = () => {
      state.size = Number(btn.dataset.size);
      document.querySelectorAll('.size-btn[data-size]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      playTone(540, 0.05);
    };
  });

  btnEraser.onclick = () => {
    state.eraser = !state.eraser;
    btnEraser.classList.toggle('active', state.eraser);
    playTone(420, 0.05);
  };

  btnUndo.onclick = () => {
    if (!state.history.length) {
      showToast('Belum ada goresan untuk dibatalkan');
      return;
    }
    const img = new Image();
    img.onload = () => {
      dCtx.globalCompositeOperation = 'source-over';
      dCtx.clearRect(0, 0, drawCanvas.width, drawCanvas.height);
      dCtx.drawImage(img, 0, 0);
    };
    img.src = state.history.pop();
    playTone(400, 0.06);
  };

  btnClear.onclick = () => {
    clearDrawing(true);
    playTone(360, 0.07);
    showToast('Kanvas dibersihkan');
  };

  // Simpan PNG langsung dengan teks "Karya : Nama Siswa" di atas gambar tanpa border putih
  btnSave.onclick = () => {
    if (!state.data) return;
    const item = state.data.items[state.itemIdx];
    const namaSiswa = getNamaSiswaAktif();
    const out = document.createElement('canvas');
    out.width = drawCanvas.width;
    out.height = drawCanvas.height;
    const oc = out.getContext('2d');

    oc.fillStyle = '#ffffff';
    oc.fillRect(0, 0, out.width, out.height);
    oc.drawImage(drawCanvas, 0, 0);

    // Watermark "Karya : Nama Siswa" di pojok kiri bawah
    const labelKarya = `Karya : ${namaSiswa}`;
    let fontSize = 22;
    while (fontSize > 14) {
      oc.font = `800 ${fontSize}px "Nunito", "Segoe UI", sans-serif`;
      if (oc.measureText(labelKarya).width <= out.width - 230) break;
      fontSize -= 2;
    }
    oc.textBaseline = 'bottom';
    oc.textAlign = 'left';
    oc.lineJoin = 'round';
    oc.lineWidth = 5;
    oc.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    oc.strokeText(labelKarya, 18, out.height - 14);
    oc.fillStyle = '#0f172a';
    oc.fillText(labelKarya, 18, out.height - 14);

    // Tanggal & label NUSA di pojok kanan bawah
    const tgl = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
    const labelTgl = `NUSA Belajar · ${tgl}`;
    oc.font = '700 15px "Nunito", "Segoe UI", sans-serif';
    oc.textAlign = 'right';
    oc.lineWidth = 4;
    oc.strokeStyle = 'rgba(255, 255, 255, 0.92)';
    oc.strokeText(labelTgl, out.width - 18, out.height - 14);
    oc.fillStyle = '#334155';
    oc.fillText(labelTgl, out.width - 18, out.height - 14);

    const namaSlug = namaSiswa.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'siswa';
    const a = document.createElement('a');
    a.download = `nusa-menggambar-${state.levelId}-${item.id}-${namaSlug}.png`;
    a.href = out.toDataURL('image/png');
    a.click();
    playFanfare();
    showToast(`Karya ${namaSiswa} berhasil disimpan! 💾`);
  };

  function finishCurrentItem() {
    const item = state.data.items[state.itemIdx];
    const key = `${state.levelId}:${item.id}`;
    const lvShort = (LEVEL_META[state.levelId] && LEVEL_META[state.levelId].short) || state.levelId;
    state.stars += 1;
    if (!state.completed.includes(key)) state.completed.push(key);
    saveState(`Menggambar "${item.name}" (${lvShort})`);
    playFanfare();
    launchConfetti();
    showToast('Hebat! Kamu dapat 1 bintang ⭐');
    speak('Hebat sekali! Kamu dapat satu bintang!');

    if (state.itemIdx < state.data.items.length - 1) {
      state.itemIdx++;
      state.stepIdx = 0;
      clearDrawing(false);
      renderStage();
    } else {
      if (itemDonePill) itemDonePill.classList.remove('hidden');
      statusHint.textContent = 'Semua gambar di level ini selesai! Kamu keren! 🏆';
    }
  }

  btnCheck.onclick = () => {
    if (!state.data) return;
    const item = state.data.items[state.itemIdx];
    if (state.stepIdx < item.steps.length - 1) {
      state.stepIdx++;
      playTone(680, 0.08, 'triangle');
      renderStage();
    } else {
      finishCurrentItem();
    }
  };

  btnPrev.onclick = () => {
    if (!state.data || state.itemIdx <= 0) return;
    state.itemIdx--;
    state.stepIdx = 0;
    clearDrawing(false);
    playTone(460, 0.06);
    renderStage();
  };

  btnNext.onclick = () => {
    if (!state.data) return;
    if (state.itemIdx < state.data.items.length - 1) {
      state.itemIdx++;
      state.stepIdx = 0;
      clearDrawing(false);
      playTone(580, 0.06);
      renderStage();
    } else {
      showView('menu');
      showToast('Keren! Pilih level berikutnya ya 🎉');
    }
  };

  document.addEventListener('pointerdown', syncMusic, { once: true });

  updateAudioButtons();
  updateStats();
  (function restoreRoute() {
    const h = (window.location.hash || '').replace(/^#/, '');
    if (h.startsWith('level/')) {
      const lid = h.slice(6);
      if (LEVEL_META[lid]) { openLevel(lid); return; }
    } else if (h === 'menu') {
      showView('menu');
      return;
    }
    try {
      const r = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || 'null');
      if (r && r.view === 'level' && r.level && LEVEL_META[r.level]) {
        openLevel(r.level);
        return;
      }
    } catch (_) {}
    showView('menu');
  })();
})();
