/* ================= NUSA AYO MEWARNAI v34 — MENU LEVEL & GALERI PREMIUM + WATERMARK NAMA ================= */

const PALET_WARNA = [
  // Merah & Pink
  { nama: 'Merah Tua', hex: '#991b1b' },
  { nama: 'Merah', hex: '#ef4444' },
  { nama: 'Merah Muda', hex: '#f87171' },
  { nama: 'Koral', hex: '#fb7185' },
  { nama: 'Pink Tua', hex: '#db2777' },
  { nama: 'Pink', hex: '#f472b6' },
  { nama: 'Pink Pastel', hex: '#fbcfe8' },

  // Oranye & Kuning
  { nama: 'Oranye Tua', hex: '#ea580c' },
  { nama: 'Oranye', hex: '#f97316' },
  { nama: 'Persik', hex: '#fdba74' },
  { nama: 'Kuning Emas', hex: '#eab308' },
  { nama: 'Kuning', hex: '#facc15' },
  { nama: 'Kuning Muda', hex: '#fef08a' },
  { nama: 'Krem', hex: '#fef3c7' },

  // Hijau
  { nama: 'Hijau Limau', hex: '#84cc16' },
  { nama: 'Hijau Muda', hex: '#4ade80' },
  { nama: 'Hijau', hex: '#22c55e' },
  { nama: 'Hijau Tua', hex: '#15803d' },
  { nama: 'Hijau Lumut', hex: '#166534' },
  { nama: 'Tosca', hex: '#14b8a6' },
  { nama: 'Mint', hex: '#5eead4' },

  // Biru
  { nama: 'Biru Langit', hex: '#38bdf8' },
  { nama: 'Biru Muda', hex: '#06b6d4' },
  { nama: 'Biru', hex: '#3b82f6' },
  { nama: 'Biru Tua', hex: '#1d4ed8' },
  { nama: 'Biru Dongker', hex: '#1e3a8a' },

  // Ungu
  { nama: 'Indigo', hex: '#6366f1' },
  { nama: 'Ungu Tua', hex: '#7e22ce' },
  { nama: 'Ungu', hex: '#a855f7' },
  { nama: 'Lavender', hex: '#c084fc' },

  // Kulit, Cokelat & Netral
  { nama: 'Krem Kulit', hex: '#fed7aa' },
  { nama: 'Cokelat Muda', hex: '#b45309' },
  { nama: 'Cokelat', hex: '#78350f' },
  { nama: 'Abu-abu', hex: '#94a3b8' },
  { nama: 'Hitam', hex: '#0f172a' },
  { nama: 'Putih', hex: '#ffffff' }
];

const CANVAS_W = 1152;
const CANVAS_H = 864;
let brushRadius = parseInt(localStorage.getItem('nusa_warna_brush_size') || '38', 10);

let activeLevel = null;
let activeTemplate = null;
let selectedColor = PALET_WARNA[0].hex;
let selectedTool = 'brush'; // brush | eraser
let historyStack = [];
let maxHistory = 14;
let totalStars = parseInt(localStorage.getItem('nusa_warna_v4_stars') || '0', 10);
let doneMap = JSON.parse(localStorage.getItem('nusa_warna_v4_done') || '{}');
let suaraAktif = localStorage.getItem('nusa_warna_suara') !== '0';
let musikAktif = localStorage.getItem('nusa_warna_musik') !== '0';

let isDrawing = false;
let lastX = 0, lastY = 0;

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const n = parseInt(h, 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function ucapkan(teks) {
  if (!suaraAktif || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(teks);
    u.lang = 'id-ID'; u.rate = 0.96; u.pitch = 1.12;
    window.speechSynthesis.speak(u);
  } catch (e) {}
}

function sedangDiStudio() {
  const sv = document.getElementById('studioView');
  return Boolean(sv && sv.style.display !== 'none');
}

function updateTombolAudio() {
  const bm = document.getElementById('btnMusik');
  const bs = document.getElementById('btnSuara');
  if (bm) { bm.classList.toggle('is-on', musikAktif); bm.innerText = musikAktif ? '🎵 Musik' : '🎵 Off'; }
  if (bs) { bs.classList.toggle('is-on', suaraAktif); bs.innerText = suaraAktif ? '🔊 Suara' : '🔇 Bisu'; }
}

function putarMusikJikaBoleh() {
  const bg = document.getElementById('bgMusic');
  if (!bg || !musikAktif || sedangDiStudio()) return;
  bg.volume = 0.22;
  bg.play().catch(() => {});
}
function jedaMusik() { const bg = document.getElementById('bgMusic'); if (bg) bg.pause(); }

function toggleMusik() {
  musikAktif = !musikAktif;
  localStorage.setItem('nusa_warna_musik', musikAktif ? '1' : '0');
  updateTombolAudio();
  if (musikAktif && !sedangDiStudio()) putarMusikJikaBoleh(); else jedaMusik();
}

function toggleSuara() {
  suaraAktif = !suaraAktif;
  localStorage.setItem('nusa_warna_suara', suaraAktif ? '1' : '0');
  updateTombolAudio();
  if (suaraAktif) ucapkan('Suara aktif! Ayo mewarnai!');
}

document.addEventListener('pointerdown', (e) => {
  if (e.target.closest('#btnMusik')) return;
  putarMusikJikaBoleh();
}, { passive: true });

/* ================= SIMPAN STATUS HALAMAN & DRAF KANVAS (ANTI-RESET SAAT REFRESH) ================= */
const ROUTE_KEY = 'nusa_warna_v10_route';
const DRAFT_PREFIX = 'nusa_warna_v9_draft_';
const DRAFT_META_KEY = 'nusa_warna_v11_draft_meta';
let activeGalleryFilter = 'all'; // all | todo | draft | done
let activeGalleryQuery = '';
const IS_MOBILE_LITE = (typeof window !== 'undefined') && (
  window.matchMedia?.('(max-width: 768px)').matches ||
  (navigator.maxTouchPoints && navigator.maxTouchPoints > 0 && window.innerWidth <= 900)
);
if (IS_MOBILE_LITE) {
  maxHistory = 6;
}
let draftSaveTimer = null;
let searchRenderTimer = null;

function jadwalkanSimpanDraf(tplId, delayMs = 450) {
  if (!tplId) return;
  clearTimeout(draftSaveTimer);
  draftSaveTimer = setTimeout(() => {
    simpanDrafKanvas(tplId);
  }, delayMs);
}

function flushSimpanDraf(tplId) {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = null;
  if (tplId) simpanDrafKanvas(tplId);
}

function readDraftMeta() {
  try {
    const obj = JSON.parse(localStorage.getItem(DRAFT_META_KEY) || '{}');
    return (obj && typeof obj === 'object') ? obj : {};
  } catch (e) {
    return {};
  }
}

function getDraftIdsSet() {
  const set = new Set();
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(DRAFT_PREFIX)) {
        set.add(k.slice(DRAFT_PREFIX.length));
      }
    }
  } catch (e) {}
  return set;
}

function getLastDraftTemplate() {
  const draftIds = getDraftIdsSet();
  if (!draftIds.size || typeof TEMPLATES === 'undefined') return null;
  const meta = readDraftMeta();
  let bestTpl = null;
  let bestTs = -1;
  // Tampilkan hanya gambar ber-draf yang belum ditandai selesai
  const pool = TEMPLATES.filter(t => draftIds.has(t.id) && !doneMap[t.id]);
  if (!pool.length) return null;
  pool.forEach(t => {
    const ts = Number(meta[t.id]) || 0;
    if (ts >= bestTs) {
      bestTs = ts;
      bestTpl = t;
    }
  });
  return bestTpl || pool[0];
}

function markDraftMeta(tplId, exists) {
  try {
    const meta = readDraftMeta();
    if (exists) meta[tplId] = Date.now();
    else delete meta[tplId];
    localStorage.setItem(DRAFT_META_KEY, JSON.stringify(meta));
  } catch (e) {}
}

function escapeHtmlSafe(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clearStartClasses() {
  document.documentElement.classList.remove('start-level', 'start-studio');
}

function simpanRoute(view, levelId = '', tplId = '') {
  const payload = JSON.stringify({ view, levelId, tplId });
  try { localStorage.setItem(ROUTE_KEY, payload); } catch (e) {}
  try { sessionStorage.setItem(ROUTE_KEY, payload); } catch (e) {}
  let hash = '#home';
  if (view === 'level' && levelId) hash = `#level/${levelId}`;
  if (view === 'studio' && tplId) hash = `#studio/${tplId}`;
  try {
    if (window.location.hash !== hash) {
      history.replaceState(null, '', hash);
    }
  } catch (e) {
    window.location.hash = hash;
  }
}

function simpanDrafKanvas(tplId) {
  if (!tplId) return;
  try {
    const canvas = document.getElementById('paintCanvas');
    if (!canvas) return;
    localStorage.setItem(DRAFT_PREFIX + tplId, canvas.toDataURL('image/png'));
    markDraftMeta(tplId, true);
  } catch (e) {}
}

function muatDrafKanvas(tplId) {
  if (!tplId) return;
  try {
    const dataUrl = localStorage.getItem(DRAFT_PREFIX + tplId);
    if (!dataUrl) return;
    const canvas = document.getElementById('paintCanvas');
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
      ctx.drawImage(img, 0, 0, CANVAS_W, CANVAS_H);
    };
    img.src = dataUrl;
  } catch (e) {}
}

function pulihkanRoute() {
  const hash = (window.location.hash || '').replace(/^#/, '');
  if (hash.startsWith('studio/')) {
    const tid = hash.slice(7);
    const tpl = TEMPLATES.find(t => t.id === tid);
    if (tpl) {
      activeLevel = LEVELS.find(l => l.id === tpl.level) || null;
      bukaStudio(tpl);
      return true;
    }
  }
  if (hash.startsWith('level/')) {
    const lid = hash.slice(6);
    const lv = LEVELS.find(l => l.id === lid);
    if (lv) {
      bukaLevel(lv);
      return true;
    }
  }

  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(ROUTE_KEY) || 'null'); } catch (e) {}
  if (!saved) {
    try { saved = JSON.parse(sessionStorage.getItem(ROUTE_KEY) || 'null'); } catch (e) {}
  }
  if (saved && saved.view === 'studio' && saved.tplId) {
    const tpl = TEMPLATES.find(t => t.id === saved.tplId);
    if (tpl) {
      activeLevel = LEVELS.find(l => l.id === tpl.level) || null;
      bukaStudio(tpl);
      return true;
    }
  }
  if (saved && saved.view === 'level' && saved.levelId) {
    const lv = LEVELS.find(l => l.id === saved.levelId);
    if (lv) {
      bukaLevel(lv);
      return true;
    }
  }
  clearStartClasses();
  return false;
}

/* ================= RINGKASAN & BERANDA ================= */
function updateStatsUI() {
  const totalMaxStars = TEMPLATES.length * 3;
  let levelsDone = 0;
  LEVELS.forEach(lv => {
    const items = TEMPLATES.filter(t => t.level === lv.id);
    const done = items.filter(t => doneMap[t.id]).length;
    if (items.length > 0 && done === items.length) levelsDone++;
  });

  const sc = document.getElementById('starCounter');
  if (sc) sc.innerText = `⭐ ${totalStars}`;
  const hs = document.getElementById('heroTotalStars');
  if (hs) hs.innerText = `${totalStars}`;
  const hl = document.getElementById('heroLevelsDone');
  if (hl) hl.innerText = `${levelsDone} / ${LEVELS.length}`;
  const ht = document.getElementById('heroTargetText');
  if (ht) ht.innerText = `${totalStars} / ${totalMaxStars}`;
  const hf = document.getElementById('heroTargetFill');
  if (hf) hf.style.width = `${Math.min(100, Math.round((totalStars / Math.max(1, totalMaxStars)) * 100))}%`;
}

function renderResumeBanner() {
  const grid = document.getElementById('levelCardsGrid');
  if (!grid || !grid.parentNode) return;
  let banner = document.getElementById('mwResumeBanner');
  const lastTpl = getLastDraftTemplate();
  if (!lastTpl) {
    if (banner) banner.remove();
    return;
  }
  const lv = LEVELS.find(l => l.id === lastTpl.level);
  if (!banner) {
    banner = document.createElement('div');
    banner.id = 'mwResumeBanner';
    banner.className = 'mw-resume-card';
    grid.parentNode.insertBefore(banner, grid);
  }
  const lvText = lv ? `${lv.badge} · ${escapeHtmlSafe(lv.judul)}` : 'Studio Mewarnai';
  banner.innerHTML = `
    <div class="mw-resume-thumb">
      <img src="${escapeHtmlSafe(lastTpl.src)}" alt="${escapeHtmlSafe(lastTpl.judul)}" />
    </div>
    <div class="mw-resume-info">
      <span class="mw-resume-pill">🎨 Lanjutkan Karyamu</span>
      <div class="mw-resume-title">${escapeHtmlSafe(lastTpl.emoji)} ${escapeHtmlSafe(lastTpl.judul)}</div>
      <div class="mw-resume-sub">${lvText} · Draf tersimpan otomatis</div>
    </div>
    <button type="button" class="mw-resume-btn">Lanjutkan →</button>
  `;
  banner.onclick = () => bukaStudio(lastTpl);
}

function renderLevelCards() {
  const grid = document.getElementById('levelCardsGrid');
  if (!grid) return;
  renderResumeBanner();
  const draftIds = getDraftIdsSet();
  grid.innerHTML = '';

  LEVELS.forEach((lv, idx) => {
    const num = lv.num || (idx + 1);
    const items = TEMPLATES.filter(t => t.level === lv.id);
    const done = items.filter(t => doneMap[t.id]).length;
    const draftsInLv = items.filter(t => draftIds.has(t.id) && !doneMap[t.id]).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    const allDone = items.length > 0 && done === items.length;
    const previewItems = items.slice(0, 3);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `lv-card ${lv.theme || ''} lv-num-${num}${allDone ? ' is-complete' : ''}`;
    card.dataset.level = lv.id;
    card.innerHTML = `
      <div class="lv-deco" aria-hidden="true"></div>
      <div class="lv-top">
        <div class="lv-top-left">
          <span class="lv-badge">${escapeHtmlSafe(lv.badge)}</span>
          <span class="lv-count-chip">${items.length} Gambar</span>
        </div>
        <span class="lv-count-pill">${allDone ? '🏆 Lulus!' : `⭐ ${done * 3}`}</span>
      </div>
      <div class="lv-body">
        <div class="lv-icon">${escapeHtmlSafe(lv.emoji)}</div>
        <div class="lv-text">
          <div class="lv-title">${escapeHtmlSafe(lv.judul)}</div>
          <div class="lv-sub">${escapeHtmlSafe(lv.sub)}</div>
          <div class="lv-tags">
            ${(lv.tags || []).filter(tg => !/^\d+\s*gambar$/i.test(String(tg).trim())).slice(0, 3).map(tg => `<span class="lv-tag">${escapeHtmlSafe(tg)}</span>`).join('')}
          </div>
        </div>
      </div>
      <div class="lv-preview-strip" aria-hidden="true">
        ${previewItems.map((p, pIdx) => `
          <span class="lv-mini-thumb mt-${pIdx}">
            <img src="${escapeHtmlSafe(p.src)}" alt="" loading="lazy" />
          </span>
        `).join('')}
        ${items.length > 3 ? `<span class="lv-mini-more">+${items.length - 3}</span>` : ''}
        ${draftsInLv > 0 ? `<span class="lv-draft-hint">🎨 ${draftsInLv} draf</span>` : ''}
      </div>
      <div class="lv-footer">
        <div class="lv-prog-wrap">
          <div class="lv-prog-row">
            <span class="lv-prog-text">${done} / ${items.length} Selesai</span>
            <span class="lv-prog-pct">${pct}%</span>
          </div>
          <div class="lv-prog-track"><span style="width:${pct}%"></span></div>
        </div>
        <span class="lv-cta">${allDone ? 'Lihat →' : 'Mulai →'}</span>
      </div>
    `;
    card.onclick = () => bukaLevel(lv);
    grid.appendChild(card);
  });
  updateStatsUI();
}

function bukaBeranda() {
  if (sedangDiStudio() && activeTemplate) flushSimpanDraf(activeTemplate.id);
  clearStartClasses();
  simpanRoute('home');
  document.getElementById('levelView').style.display = 'none';
  document.getElementById('studioView').style.display = 'none';
  document.getElementById('homeView').style.display = 'block';
  document.getElementById('btnHomeTop').style.display = 'none';
  renderLevelCards();
  putarMusikJikaBoleh();
}

function bukaLevelById(id) {
  const lv = LEVELS.find(l => l.id === id);
  if (lv) bukaLevel(lv);
}

function ensureLevelControls(lv) {
  const grid = document.getElementById('templateGrid');
  if (!grid || !grid.parentNode) return;

  // 1. Tab Lompat Cepat Level 1-8
  let pills = document.getElementById('mwLevelPills');
  if (!pills) {
    pills = document.createElement('nav');
    pills.id = 'mwLevelPills';
    pills.className = 'mw-level-pills';
    pills.setAttribute('aria-label', 'Pilih Level Cepat');
    grid.parentNode.insertBefore(pills, grid);
  }
  pills.innerHTML = LEVELS.map((item, idx) => {
    const num = item.num || (idx + 1);
    const activeCls = item.id === lv.id ? ' is-active' : '';
    return `<button type="button" class="mw-lv-pill pill-num-${num}${activeCls}" data-lv-jump="${escapeHtmlSafe(item.id)}">
      <span>${escapeHtmlSafe(item.emoji)}</span>
      <span>${escapeHtmlSafe(item.badge)}</span>
    </button>`;
  }).join('');
  pills.querySelectorAll('[data-lv-jump]').forEach(btn => {
    btn.onclick = () => {
      const target = LEVELS.find(x => x.id === btn.dataset.lvJump);
      if (target && target.id !== lv.id) {
        activeGalleryFilter = 'all';
        activeGalleryQuery = '';
        bukaLevel(target);
      }
    };
  });
  const activePill = pills.querySelector('.is-active');
  if (activePill && typeof activePill.scrollIntoView === 'function') {
    activePill.scrollIntoView({ behavior: IS_MOBILE_LITE ? 'auto' : 'smooth', inline: 'center', block: 'nearest' });
  }

  // 2. Bar Filter Status + Cari Gambar
  let toolbar = document.getElementById('mwGalleryToolbar');
  if (!toolbar) {
    toolbar = document.createElement('div');
    toolbar.id = 'mwGalleryToolbar';
    toolbar.className = 'mw-toolbar';
    toolbar.innerHTML = `
      <div class="mw-filter-group" id="mwFilterGroup"></div>
      <div class="mw-search-wrap">
        <span class="mw-search-ico" aria-hidden="true">🔍</span>
        <input id="mwSearchInput" class="mw-search-input" type="search" placeholder="Cari gambar..." autocomplete="off" />
      </div>
    `;
    grid.parentNode.insertBefore(toolbar, grid);
    const sInput = toolbar.querySelector('#mwSearchInput');
    sInput.addEventListener('input', (e) => {
      activeGalleryQuery = (e.target.value || '').trim().toLowerCase();
      clearTimeout(searchRenderTimer);
      searchRenderTimer = setTimeout(() => {
        if (activeLevel) renderTemplateCards(activeLevel);
      }, IS_MOBILE_LITE ? 160 : 80);
    });
  }
  const sEl = document.getElementById('mwSearchInput');
  if (sEl && sEl.value.trim().toLowerCase() !== activeGalleryQuery) {
    sEl.value = activeGalleryQuery;
  }
}

function renderTemplateCards(lv) {
  const grid = document.getElementById('templateGrid');
  if (!grid || !lv) return;
  const draftIds = getDraftIdsSet();
  const items = TEMPLATES.filter(t => t.level === lv.id);
  const doneCount = items.filter(t => doneMap[t.id]).length;
  const draftCount = items.filter(t => draftIds.has(t.id) && !doneMap[t.id]).length;
  const todoCount = items.filter(t => !doneMap[t.id]).length;

  const filterGroup = document.getElementById('mwFilterGroup');
  if (filterGroup) {
    const defs = [
      { id: 'all', label: 'Semua', count: items.length },
      { id: 'todo', label: 'Belum', count: todoCount },
      { id: 'draft', label: 'Ada Draf', count: draftCount },
      { id: 'done', label: 'Selesai', count: doneCount }
    ];
    filterGroup.innerHTML = defs.map(d => `
      <button type="button" class="mw-filter-chip${activeGalleryFilter === d.id ? ' is-active' : ''}" data-filter="${d.id}">
        ${d.label} <b>${d.count}</b>
      </button>
    `).join('');
    filterGroup.querySelectorAll('[data-filter]').forEach(btn => {
      btn.onclick = () => {
        activeGalleryFilter = btn.dataset.filter;
        renderTemplateCards(lv);
      };
    });
  }

  const filtered = items.filter(t => {
    const isDone = Boolean(doneMap[t.id]);
    const hasDraft = draftIds.has(t.id);
    if (activeGalleryFilter === 'todo' && isDone) return false;
    if (activeGalleryFilter === 'draft' && !(hasDraft && !isDone)) return false;
    if (activeGalleryFilter === 'done' && !isDone) return false;
    if (activeGalleryQuery) {
      const hay = `${t.judul} ${t.id}`.toLowerCase();
      if (!hay.includes(activeGalleryQuery)) return false;
    }
    return true;
  });

  grid.innerHTML = '';
  if (!filtered.length) {
    const empty = document.createElement('div');
    empty.className = 'mw-empty-state';
    empty.innerHTML = `
      <div class="mw-empty-ico">🎨</div>
      <div class="mw-empty-title">Gambar tidak ditemukan</div>
      <p class="mw-empty-sub">Coba ganti kata pencarian atau pilih tab "Semua".</p>
      <button type="button" class="mw-reset-filter-btn">Tampilkan Semua</button>
    `;
    empty.querySelector('.mw-reset-filter-btn').onclick = () => {
      activeGalleryFilter = 'all';
      activeGalleryQuery = '';
      const sEl = document.getElementById('mwSearchInput');
      if (sEl) sEl.value = '';
      renderTemplateCards(lv);
    };
    grid.appendChild(empty);
    return;
  }

  filtered.forEach(t => {
    const origIdx = items.findIndex(x => x.id === t.id);
    const isDone = Boolean(doneMap[t.id]);
    const hasDraft = draftIds.has(t.id);
    const stateCls = isDone ? ' is-done' : (hasDraft ? ' is-draft' : '');
    const badgeHtml = isDone
      ? `<span class="tpl-status-badge badge-done">⭐ Selesai</span>`
      : (hasDraft
        ? `<span class="tpl-status-badge badge-draft">🎨 Draf</span>`
        : `<span class="tpl-status-badge badge-num">#${origIdx + 1}</span>`);
    const ctaText = isDone ? 'Warnai Lagi →' : (hasDraft ? 'Lanjutkan →' : 'Warnai →');

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `tpl-card${stateCls}`;
    card.style.setProperty('--tpl-accent', t.aksen || '#0ea5e9');
    if (!isDone && !hasDraft) {
      card.style.borderBottomColor = t.aksen || '#0ea5e9';
    }
    card.innerHTML = `
      <div class="tpl-preview">
        ${badgeHtml}
        <img src="${escapeHtmlSafe(t.src)}" alt="${escapeHtmlSafe(t.judul)}" loading="lazy" />
      </div>
      <div class="tpl-info">
        <div class="tpl-title">
          <span class="tpl-emoji">${escapeHtmlSafe(t.emoji)}</span>
          <span class="tpl-name">${escapeHtmlSafe(t.judul)}</span>
        </div>
        <div class="tpl-meta">
          <span class="tpl-lv-pill">${escapeHtmlSafe(lv.badge)}</span>
          <span class="tpl-cta-text">${ctaText}</span>
        </div>
      </div>
    `;
    card.onclick = () => bukaStudio(t);
    grid.appendChild(card);
  });
}

function bukaLevel(lv) {
  clearStartClasses();
  const isNewLevel = !activeLevel || activeLevel.id !== lv.id;
  if (isNewLevel) {
    activeGalleryFilter = 'all';
    activeGalleryQuery = '';
  }
  activeLevel = lv;
  simpanRoute('level', lv.id);
  document.getElementById('homeView').style.display = 'none';
  document.getElementById('studioView').style.display = 'none';
  document.getElementById('levelView').style.display = 'block';
  document.getElementById('btnHomeTop').style.display = 'inline-flex';

  const items = TEMPLATES.filter(t => t.level === lv.id);
  const done = items.filter(t => doneMap[t.id]).length;
  const pct = items.length ? Math.round((done / items.length) * 100) : 0;

  document.getElementById('lbEmoji').innerText = lv.emoji;
  document.getElementById('lbTitle').innerText = `${lv.badge}: ${lv.judul}`;
  document.getElementById('lbSub').innerText = lv.sub;
  document.getElementById('lbFill').style.width = `${pct}%`;
  document.getElementById('lbCount').innerText = `${done} / ${items.length} ⭐`;

  const lvView = document.getElementById('levelView');
  if (lvView) lvView.dataset.activeLevelNum = String(lv.num || (LEVELS.findIndex(x => x.id === lv.id) + 1));

  ensureLevelControls(lv);
  renderTemplateCards(lv);
  try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
  putarMusikJikaBoleh();
}

function kembaliKeLevel() {
  if (sedangDiStudio() && activeTemplate) flushSimpanDraf(activeTemplate.id);
  if (activeLevel) bukaLevel(activeLevel); else bukaBeranda();
}

/* ================= STUDIO KUAS CAT AIR GRADASI ================= */
function bukaStudio(tpl) {
  clearStartClasses();
  activeTemplate = tpl;
  activeLevel = LEVELS.find(l => l.id === tpl.level) || activeLevel;
  simpanRoute('studio', tpl.level, tpl.id);
  historyStack = [];
  jedaMusik();

  document.getElementById('homeView').style.display = 'none';
  document.getElementById('levelView').style.display = 'none';
  document.getElementById('studioView').style.display = 'block';
  document.getElementById('btnHomeTop').style.display = 'inline-flex';
  document.getElementById('studioEmoji').innerText = tpl.emoji;
  document.getElementById('studioTitle').innerText = tpl.judul;

  const canvas = document.getElementById('paintCanvas');
  canvas.width = CANVAS_W;
  canvas.height = CANVAS_H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

  const overlay = document.getElementById('outlineOverlay');
  const loader = document.getElementById('loadingOverlay');
  loader.style.display = 'flex';
  overlay.onload = () => {
    loader.style.display = 'none';
    muatDrafKanvas(tpl.id);
    pilihAlat('brush');
    ucapkan(`Ayo mewarnai ${tpl.judul}!`);
  };
  overlay.onerror = () => {
    loader.innerText = 'Gagal memuat gambar';
  };
  overlay.src = tpl.src;
}

function simpanSnapshot() {
  const canvas = document.getElementById('paintCanvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  historyStack.push(ctx.getImageData(0, 0, CANVAS_W, CANVAS_H));
  if (historyStack.length > maxHistory) historyStack.shift();
}

/* ================= KUAS CAT AIR + PENCAMPURAN WARNA NYATA =================
 * Masalah sebelumnya: 1 tarikan kuas menumpuk puluhan lingkaran alpha 0.22
 * sehingga langsung menutup warna lama hingga ~95% (merah hilang ditimpa kuning).
 * Solusi: gunakan offscreen strokeCanvas per-tarikan (alpha rata, tidak menumpuk
 * berlebih dalam 1 gesekan) + pencampuran piksel lembut (merah + kuning -> oranye,
 * biru + kuning -> hijau, merah + biru -> ungu).
 */
const strokeCanvas = document.createElement('canvas');
strokeCanvas.width = CANVAS_W;
strokeCanvas.height = CANVAS_H;
const strokeCtx = strokeCanvas.getContext('2d');
let strokeBaseImage = null;

function mulaiTarikanKuas(ctx) {
  strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
  strokeBaseImage = IS_MOBILE_LITE ? null : ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
  strokeDistAcc = 0;
  buatProfilBuluKuas(brushRadius);
}

/* Pencampuran pigmen cat air (hybrid subtractive + dorongan hijau cerah untuk Biru+Kuning) */
function campurPigmen(r1, g1, b1, r2, g2, b2, w) {
  const eps = 1e-4;
  const c1r = Math.max(r1 / 255, eps), c1g = Math.max(g1 / 255, eps), c1b = Math.max(b1 / 255, eps);
  const c2r = Math.max(r2 / 255, eps), c2g = Math.max(g2 / 255, eps), c2b = Math.max(b2 / 255, eps);

  // Campuran geometris/subtractive agar warna tetap kaya & tidak mudah kusam
  const rGeo = 255 * Math.pow(c1r, 1 - w) * Math.pow(c2r, w);
  const gGeo = 255 * Math.pow(c1g, 1 - w) * Math.pow(c2g, w);
  const bGeo = 255 * Math.pow(c1b, 1 - w) * Math.pow(c2b, w);

  // Campuran linear ringan untuk menjaga kecerahan warna pastel
  const rLin = r1 * (1 - w) + r2 * w;
  const gLin = g1 * (1 - w) + g2 * w;
  const bLin = b1 * (1 - w) + b2 * w;

  let r = rGeo * 0.65 + rLin * 0.35;
  let g = gGeo * 0.65 + gLin * 0.35;
  let b = bGeo * 0.65 + bLin * 0.35;

  // Penyesuaian alami cat asli: Biru + Kuning -> Hijau cerah (bukan abu-abu redup)
  const y1 = Math.max(0, Math.min(r1, g1) - b1) / 255;
  const bl1 = Math.max(0, b1 - Math.max(r1, g1) * 0.7) / 255;
  const y2 = Math.max(0, Math.min(r2, g2) - b2) / 255;
  const bl2 = Math.max(0, b2 - Math.max(r2, g2) * 0.7) / 255;
  const yb = (y1 * bl2 + y2 * bl1) * 4 * w * (1 - w);
  if (yb > 0.01) {
    g = Math.min(255, g + yb * 95);
    r = Math.max(0, r - yb * 35);
    b = Math.max(0, b - yb * 30);
  }

  return [
    Math.round(Math.max(0, Math.min(255, r))),
    Math.round(Math.max(0, Math.min(255, g))),
    Math.round(Math.max(0, Math.min(255, b)))
  ];
}

/* Tekstur kertas halus (dibuat sekali agar cat air tidak rata seperti spidol) */
const paperGrain = new Float32Array(CANVAS_W * CANVAS_H);
for (let i = 0; i < paperGrain.length; i++) {
  const x = i % CANVAS_W;
  const y = (i / CANVAS_W) | 0;
  const n = Math.sin(x * 0.17 + y * 0.11) * Math.cos(y * 0.19 - x * 0.07);
  paperGrain[i] = 0.88 + (n * 0.5 + 0.5) * 0.24;
}

function terapkanCampuranTarikan(ctx, hex) {
  if (!strokeBaseImage) return;
  const { r: nr, g: ng, b: nb } = hexToRgb(hex);
  const sData = strokeCtx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
  const base = strokeBaseImage.data;
  const out = new ImageData(new Uint8ClampedArray(base), CANVAS_W, CANVAS_H);
  const d = out.data;

  // Cat air lebih transparan & lembut saat bercampur (wet-on-wet)
  const maxMix = 0.30;

  for (let p = 0, i = 0; i < sData.length; p++, i += 4) {
    const rawSa = sData[i + 3] / 255;
    if (rawSa <= 0.008) continue;

    // Efek "water edge" (pigmen sedikit mengumpul di pinggir sapuan) + serat kertas
    const edgeRing = rawSa > 0.12 && rawSa < 0.52 ? 1.16 : 1.0;
    const sa = Math.min(1, rawSa * edgeRing * paperGrain[p]);

    const da = d[i + 3] / 255;
    const w = sa * maxMix;

    if (da < 0.04) {
      // Area kosong -> sapuan cat air bening (maks ~52% per lapisan)
      d[i] = nr;
      d[i + 1] = ng;
      d[i + 2] = nb;
      d[i + 3] = Math.round(Math.min(0.56, sa * 0.52) * 255);
    } else {
      // Area sudah ada warna -> campur pigmen + efek glazing (makin pekat bertahap)
      const [mr, mg, mb] = campurPigmen(d[i], d[i + 1], d[i + 2], nr, ng, nb, w);
      d[i] = mr;
      d[i + 1] = mg;
      d[i + 2] = mb;
      d[i + 3] = Math.round(Math.min(0.92, da + sa * 0.24) * 255);
    }
  }
  ctx.putImageData(out, 0, 0);
}

/* Profil tetesan cat air organik (bukan bulu spidol kaku) */
let brushBristles = [];
let strokeDistAcc = 0;

function buatProfilBuluKuas(rad) {
  brushBristles = [];
  const jumlahBlob = 7;
  for (let i = 0; i < jumlahBlob; i++) {
    const angle = (Math.PI * 2 * i) / jumlahBlob + (Math.random() - 0.5) * 0.5;
    brushBristles.push({
      ox: Math.cos(angle) * rad * (0.15 + Math.random() * 0.35),
      oy: Math.sin(angle) * rad * (0.15 + Math.random() * 0.35),
      scale: 0.55 + Math.random() * 0.45,
      alpha: 0.08 + Math.random() * 0.09
    });
  }
}

function gambarCapKuas(x, y, angle, rad, pressure) {
  strokeCtx.save();
  strokeCtx.translate(x, y);
  strokeCtx.rotate(angle);

  const washR = rad * 1.15 * pressure;
  const washGrad = strokeCtx.createRadialGradient(0, 0, washR * 0.1, 0, 0, washR);
  washGrad.addColorStop(0, 'rgba(0, 0, 0, 0.11)');
  washGrad.addColorStop(0.65, 'rgba(0, 0, 0, 0.09)');
  washGrad.addColorStop(0.88, 'rgba(0, 0, 0, 0.13)');
  washGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  strokeCtx.fillStyle = washGrad;
  strokeCtx.beginPath();
  strokeCtx.arc(0, 0, washR, 0, Math.PI * 2);
  strokeCtx.fill();

  for (let i = 0; i < brushBristles.length; i++) {
    const b = brushBristles[i];
    const br = rad * b.scale * pressure;
    const g = strokeCtx.createRadialGradient(b.ox, b.oy, 0, b.ox, b.oy, br);
    g.addColorStop(0, `rgba(0, 0, 0, ${b.alpha.toFixed(3)})`);
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    strokeCtx.fillStyle = g;
    strokeCtx.beginPath();
    strokeCtx.arc(b.ox, b.oy, br, 0, Math.PI * 2);
    strokeCtx.fill();
  }
  strokeCtx.restore();
}

function eraseSoft(ctx, x, y) {
  const rad = Math.round(brushRadius * 1.15);
  const grad = ctx.createRadialGradient(x, y, rad * 0.2, x, y, rad);
  grad.addColorStop(0, 'rgba(0,0,0,0.85)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, rad, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}

/* === KRAYON, SPIDOL & EMBER CAT (FLOOD FILL) === */
function drawCrayonDot(ctx, x, y, rad, hex) {
  const { r, g, b } = hexToRgb(hex);
  ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.72)`;
  const grains = Math.max(18, Math.round(rad * 1.4));
  for (let i = 0; i < grains; i++) {
    const a = Math.random() * Math.PI * 2;
    const dist = Math.sqrt(Math.random()) * rad;
    const gx = x + Math.cos(a) * dist;
    const gy = y + Math.sin(a) * dist;
    const size = 1.4 + Math.random() * 2.4;
    ctx.fillRect(gx, gy, size, size);
  }
}

function drawMarkerLine(ctx, x0, y0, x1, y1, rad, hex) {
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = hex;
  ctx.lineWidth = rad * 1.65;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.restore();
}

function isiWarnaEmber(ctx, startX, startY, hex) {
  const sx = Math.floor(startX);
  const sy = Math.floor(startY);
  if (sx < 0 || sx >= CANVAS_W || sy < 0 || sy >= CANVAS_H) return;

  const outlineImg = document.getElementById('outlineOverlay');
  let wallData = null;
  if (outlineImg && outlineImg.complete && outlineImg.naturalWidth > 0) {
    const mc = document.createElement('canvas');
    mc.width = CANVAS_W;
    mc.height = CANVAS_H;
    const mctx = mc.getContext('2d', { willReadFrequently: true });
    mctx.fillStyle = '#ffffff';
    mctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    mctx.drawImage(outlineImg, 0, 0, CANVAS_W, CANVAS_H);
    wallData = mctx.getImageData(0, 0, CANVAS_W, CANVAS_H).data;
  }

  const isWall = (idx) => {
    if (!wallData) return false;
    const lum = wallData[idx] * 0.299 + wallData[idx + 1] * 0.587 + wallData[idx + 2] * 0.114;
    return lum < 145;
  };

  const startIdx = (sy * CANVAS_W + sx) * 4;
  if (isWall(startIdx)) return;

  const imgData = ctx.getImageData(0, 0, CANVAS_W, CANVAS_H);
  const d = imgData.data;
  const { r: nr, g: ng, b: nb } = hexToRgb(hex);

  const sr = d[startIdx], sg = d[startIdx + 1], sb = d[startIdx + 2], sa = d[startIdx + 3];
  if (sa > 240 && Math.abs(sr - nr) < 8 && Math.abs(sg - ng) < 8 && Math.abs(sb - nb) < 8) return;

  const tol = 36;
  const matchStart = (idx) => {
    if (isWall(idx)) return false;
    const a = d[idx + 3];
    if (sa < 25) return a < 45;
    return Math.abs(d[idx] - sr) <= tol &&
           Math.abs(d[idx + 1] - sg) <= tol &&
           Math.abs(d[idx + 2] - sb) <= tol &&
           Math.abs(a - sa) <= 60;
  };

  const visited = new Uint8Array(CANVAS_W * CANVAS_H);
  const stack = new Int32Array(CANVAS_W * CANVAS_H);
  let top = 0;
  stack[top++] = sy * CANVAS_W + sx;
  visited[sy * CANVAS_W + sx] = 1;

  while (top > 0) {
    const pos = stack[--top];
    const x = pos % CANVAS_W;
    const y = (pos / CANVAS_W) | 0;
    const idx = pos * 4;

    d[idx] = nr;
    d[idx + 1] = ng;
    d[idx + 2] = nb;
    d[idx + 3] = 255;

    if (x > 0 && !visited[pos - 1] && matchStart((pos - 1) * 4)) {
      visited[pos - 1] = 1; stack[top++] = pos - 1;
    }
    if (x < CANVAS_W - 1 && !visited[pos + 1] && matchStart((pos + 1) * 4)) {
      visited[pos + 1] = 1; stack[top++] = pos + 1;
    }
    if (y > 0 && !visited[pos - CANVAS_W] && matchStart((pos - CANVAS_W) * 4)) {
      visited[pos - CANVAS_W] = 1; stack[top++] = pos - CANVAS_W;
    }
    if (y < CANVAS_H - 1 && !visited[pos + CANVAS_W] && matchStart((pos + CANVAS_W) * 4)) {
      visited[pos + CANVAS_W] = 1; stack[top++] = pos + CANVAS_W;
    }
  }

  ctx.putImageData(imgData, 0, 0);
}

function paintLine(ctx, x0, y0, x1, y1) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.hypot(dx, dy);
  const step = 8;
  const steps = Math.max(1, Math.ceil(dist / step));

  if (selectedTool === 'eraser') {
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      eraseSoft(ctx, x0 + dx * t, y0 + dy * t);
    }
    return;
  }

  if (selectedTool === 'marker') {
    drawMarkerLine(ctx, x0, y0, x1, y1, brushRadius, selectedColor);
    return;
  }

  if (selectedTool === 'crayon') {
    const crayonSteps = Math.max(1, Math.ceil(dist / 5));
    for (let i = 0; i <= crayonSteps; i++) {
      const t = i / crayonSteps;
      drawCrayonDot(ctx, x0 + dx * t, y0 + dy * t, brushRadius * 0.85, selectedColor);
    }
    return;
  }

  const rad = brushRadius;
  const angle = dist > 0.5 ? Math.atan2(dy, dx) : 0;
  const dynamicStep = Math.max(3, Math.min(7, rad * 0.16));
  const brushSteps = Math.max(1, Math.ceil(dist / dynamicStep));

  strokeCtx.globalCompositeOperation = 'source-over';
  for (let i = 0; i <= brushSteps; i++) {
    const t = i / brushSteps;
    const px = x0 + dx * t;
    const py = y0 + dy * t;
    strokeDistAcc += dist / brushSteps;
    // Variasi tekanan halus agar goresan tampak hidup seperti sapuan kuas tangan
    const pressure = 0.88 + 0.14 * Math.sin(strokeDistAcc * 0.045);
    gambarCapKuas(px, py, angle, rad, pressure);
  }
  if (IS_MOBILE_LITE) {
    // Mode ringan HP: perpaduan cat air tanpa multiply berulang (cegah warna jadi hitam pekat)
    const { r, g, b } = hexToRgb(selectedColor);
    const lum = r * 0.299 + g * 0.587 + b * 0.114;
    const isLightColor = lum > 215;
    const washR = Math.max(12, rad * 1.15);

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(12, rad * 1.55);

    // 1. Sapuan dasar transparan agar warna lama tetap tembus dan terlihat berpadu
    ctx.globalCompositeOperation = 'source-over';
    ctx.strokeStyle = `rgba(${r},${g},${b},${isLightColor ? 0.34 : 0.22})`;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    // 2. Sentuhan darken/lighten tipis (lebih aman daripada multiply yang menumpuk jadi hitam)
    ctx.globalCompositeOperation = isLightColor ? 'lighten' : 'darken';
    ctx.strokeStyle = `rgba(${r},${g},${b},${isLightColor ? 0.18 : 0.16})`;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();

    // 3. Wash lembut di ujung kuas
    ctx.globalCompositeOperation = 'source-over';
    const grad = ctx.createRadialGradient(x1, y1, washR * 0.15, x1, y1, washR);
    grad.addColorStop(0, `rgba(${r},${g},${b},${isLightColor ? 0.20 : 0.12})`);
    grad.addColorStop(0.75, `rgba(${r},${g},${b},${isLightColor ? 0.08 : 0.05})`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x1, y1, washR, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else {
    terapkanCampuranTarikan(ctx, selectedColor);
  }
}

function getCanvasPos(canvas, e) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (e.clientX - rect.left) * (canvas.width / rect.width),
    y: (e.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function setupCanvasEvents() {
  const canvas = document.getElementById('paintCanvas');
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  canvas.addEventListener('pointerdown', (e) => {
    if (!activeTemplate) return;
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    const pos = getCanvasPos(canvas, e);
    simpanSnapshot();

    if (selectedTool === 'bucket') {
      isiWarnaEmber(ctx, pos.x, pos.y, selectedColor);
      simpanDrafKanvas(activeTemplate.id);
      return;
    }

    isDrawing = true;
    lastX = pos.x; lastY = pos.y;
    if (selectedTool === 'brush') mulaiTarikanKuas(ctx);
    paintLine(ctx, lastX, lastY, lastX, lastY);
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!isDrawing) return;
    e.preventDefault();
    const pos = getCanvasPos(canvas, e);
    paintLine(ctx, lastX, lastY, pos.x, pos.y);
    lastX = pos.x; lastY = pos.y;
  });

  const stop = () => {
    if (isDrawing) {
      if (activeTemplate) {
        jadwalkanSimpanDraf(activeTemplate.id, IS_MOBILE_LITE ? 550 : 300);
      }
    }
    isDrawing = false;
    strokeBaseImage = null;
    strokeCtx.clearRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.globalCompositeOperation = 'source-over';
  };
  canvas.addEventListener('pointerup', stop);
  canvas.addEventListener('pointerleave', stop);
  canvas.addEventListener('pointercancel', stop);
}

/* ================= ALAT & PALET ================= */
function renderPalette() {
  const grid = document.getElementById('paletteGrid');
  grid.innerHTML = '';
  PALET_WARNA.forEach((c, idx) => {
    const sw = document.createElement('button');
    sw.type = 'button';
    sw.className = 'color-swatch' + (idx === 0 ? ' active' : '');
    sw.style.background = c.hex;
    sw.title = c.nama;
    sw.onclick = () => {
      selectedColor = c.hex;
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      if (selectedTool === 'eraser') pilihAlat('brush');
      updateBrushPreview();
      tampilkanToast(c.nama);
    };
    grid.appendChild(sw);
  });
}

function pilihAlat(tool) {
  selectedTool = tool;
  document.getElementById('toolBrush')?.classList.toggle('active', tool === 'brush');
  document.getElementById('toolCrayon')?.classList.toggle('active', tool === 'crayon');
  document.getElementById('toolMarker')?.classList.toggle('active', tool === 'marker');
  document.getElementById('toolBucket')?.classList.toggle('active', tool === 'bucket');
  document.getElementById('toolEraser')?.classList.toggle('active', tool === 'eraser');
  updateBrushPreview();
}

function updateBrushPreview() {
  const pv = document.getElementById('brushPreview');
  if (!pv) return;
  const visual = Math.max(8, Math.min(26, Math.round(brushRadius * 0.36)));
  pv.style.width = `${visual}px`;
  pv.style.height = `${visual}px`;
  pv.style.background = selectedTool === 'eraser' ? '#ffffff' : selectedColor;
}

function setupBrushSlider() {
  const slider = document.getElementById('brushSizeSlider');
  if (!slider) return;
  slider.value = String(brushRadius);
  slider.addEventListener('input', (e) => {
    brushRadius = parseInt(e.target.value, 10) || 38;
    localStorage.setItem('nusa_warna_brush_size', String(brushRadius));
    updateBrushPreview();
  });
  updateBrushPreview();
}


function undoAksi() {
  if (!historyStack.length) return tampilkanToast('Belum ada yang bisa dibatalkan');
  const prev = historyStack.pop();
  document.getElementById('paintCanvas').getContext('2d', { willReadFrequently: true }).putImageData(prev, 0, 0);
  if (activeTemplate) jadwalkanSimpanDraf(activeTemplate.id, 300);
}

function bersihkanKanvas() {
  const canvas = document.getElementById('paintCanvas');
  simpanSnapshot();
  canvas.getContext('2d').clearRect(0, 0, CANVAS_W, CANVAS_H);
  if (activeTemplate) {
    clearTimeout(draftSaveTimer);
    try { localStorage.removeItem(DRAFT_PREFIX + activeTemplate.id); } catch (e) {}
    markDraftMeta(activeTemplate.id, false);
  }
  tampilkanToast('Gambar sudah bersih lagi!');
}

function getNamaSiswaAktif() {
  try {
    const sess = JSON.parse(localStorage.getItem('nusa_session_v1') || 'null');
    if (sess && (sess.nama || sess.username)) {
      return String(sess.nama || sess.username).trim();
    }
  } catch (e) {}
  return 'Siswa NUSA';
}

/* Gabungkan latar putih + layer cat + layer garis permanen (multiply) + teks nama langsung di atas gambar */
function unduhGambarPNG() {
  if (!activeTemplate) return;
  const paintCanvas = document.getElementById('paintCanvas');
  const overlay = document.getElementById('outlineOverlay');
  const namaSiswa = getNamaSiswaAktif();

  const out = document.createElement('canvas');
  out.width = CANVAS_W;
  out.height = CANVAS_H;
  const ctx = out.getContext('2d');

  // Latar putih penuh sesuai ukuran asli kanvas
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

  // Gambar hasil mewarnai + garis outline
  ctx.drawImage(paintCanvas, 0, 0, CANVAS_W, CANVAS_H);
  ctx.globalCompositeOperation = 'multiply';
  ctx.drawImage(overlay, 0, 0, CANVAS_W, CANVAS_H);
  ctx.globalCompositeOperation = 'source-over';

  // Teks "Karya : Nama Siswa" langsung di pojok kiri bawah gambar (dengan outline putih tipis agar selalu terbaca)
  const labelKarya = `Karya : ${namaSiswa}`;
  let fontSize = 26;
  while (fontSize > 16) {
    ctx.font = `800 ${fontSize}px "Nunito", "Segoe UI", sans-serif`;
    if (ctx.measureText(labelKarya).width <= CANVAS_W - 260) break;
    fontSize -= 2;
  }
  ctx.textBaseline = 'bottom';
  ctx.textAlign = 'left';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.strokeText(labelKarya, 24, CANVAS_H - 18);
  ctx.fillStyle = '#0f172a';
  ctx.fillText(labelKarya, 24, CANVAS_H - 18);

  // Tanggal & label NUSA di pojok kanan bawah gambar
  const tgl = new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
  const labelTgl = `NUSA Belajar · ${tgl}`;
  ctx.font = '700 18px "Nunito", "Segoe UI", sans-serif';
  ctx.textAlign = 'right';
  ctx.lineWidth = 5;
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
  ctx.strokeText(labelTgl, CANVAS_W - 24, CANVAS_H - 18);
  ctx.fillStyle = '#334155';
  ctx.fillText(labelTgl, CANVAS_W - 24, CANVAS_H - 18);

  const namaSlug = namaSiswa.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'siswa';
  const a = document.createElement('a');
  a.download = `nusa-mewarnai-${activeTemplate.id}-${namaSlug}.png`;
  a.href = out.toDataURL('image/png');
  a.click();
  tampilkanToast(`Karya ${namaSiswa} berhasil diunduh! 💾`);
}

function selesaiDanSimpan() {
  if (!activeTemplate) return;
  if (!doneMap[activeTemplate.id]) {
    doneMap[activeTemplate.id] = true;
    totalStars += 3;
    localStorage.setItem('nusa_warna_v4_done', JSON.stringify(doneMap));
    localStorage.setItem('nusa_warna_v4_stars', String(totalStars));
    if (window.syncNusaStar) {
      window.syncNusaStar('mewarnai', totalStars, `Menyelesaikan "${activeTemplate.judul}"`);
    }
    updateStatsUI();
  }
  document.getElementById('finishText').innerText = `Karya "${activeTemplate.judul}" sangat bagus dan penuh gradasi warna! Kamu dapat 3 bintang!`;
  document.getElementById('finishModal').style.display = 'flex';
  ucapkan(`Hebat sekali! Karya ${activeTemplate.judul} sangat bagus!`);
}

function tutupModal() { document.getElementById('finishModal').style.display = 'none'; }

function tampilkanToast(msg) {
  const t = document.getElementById('toast');
  t.innerText = msg; t.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => t.classList.remove('show'), 1400);
}

function initApp() {
  updateTombolAudio();
  renderPalette();
  renderLevelCards();
  setupCanvasEvents();
  setupBrushSlider();
  if (!pulihkanRoute()) {
    putarMusikJikaBoleh();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

window.addEventListener('hashchange', () => {
  if (!pulihkanRoute()) bukaBeranda();
});
