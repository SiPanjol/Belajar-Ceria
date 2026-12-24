/**
 * NUSA Belajar PAUD — Sinkronisasi Bintang, Guard Izin Modul & Log Aktivitas (Auto-Hapus 7 Hari)
 */
(function () {
  const SESSION_KEY = "nusa_session_v1";
  const LOCAL_DB_KEY = "nusa_local_db_v1";
  const LOGS_KEY = "nusa_activity_logs_v1";
  const RETENTION_MS = 7 * 24 * 60 * 60 * 1000; // 7 hari
  const MAX_LOCAL_LOGS = 250;
  const ALL_MODULES = ["membaca", "menulis", "berhitung", "menggambar", "mewarnai", "mengaji", "bahasa", "logika"];

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    } catch (_) {
      return null;
    }
  }

  function saveSession(sess) {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sess));
    } catch (_) {}
  }

  function emptyStars() {
    const obj = {};
    ALL_MODULES.forEach((m) => { obj[m] = 0; });
    return obj;
  }

  function syncLocalDB(userId, starsObj) {
    try {
      const db = JSON.parse(localStorage.getItem(LOCAL_DB_KEY) || "null");
      if (!db || !Array.isArray(db.students)) return;
      const idx = db.students.findIndex((s) => s.id === userId);
      if (idx !== -1) {
        db.students[idx].stars = { ...starsObj };
        localStorage.setItem(LOCAL_DB_KEY, JSON.stringify(db));
      }
    } catch (_) {}
  }

  function pruneAndSaveLocalLog(entry) {
    try {
      const now = Date.now();
      const cutoff = now - RETENTION_MS;
      let logs = JSON.parse(localStorage.getItem(LOGS_KEY) || "[]");
      if (!Array.isArray(logs)) logs = [];
      logs = logs.filter((item) => item && Number(item.ts) >= cutoff);
      if (entry) {
        logs.unshift(entry);
      }
      if (logs.length > MAX_LOCAL_LOGS) {
        logs = logs.slice(0, MAX_LOCAL_LOGS);
      }
      localStorage.setItem(LOGS_KEY, JSON.stringify(logs));
    } catch (_) {}
  }

  window.hasNusaAccess = function (moduleKey) {
    const sess = getSession();
    if (!sess) return false;
    if (sess.role === "admin" || sess.role === "guru") return true;
    const list = Array.isArray(sess.aksesModul) ? sess.aksesModul.map((m) => String(m).toLowerCase()) : [];
    return list.includes("all") || list.includes(String(moduleKey || "").toLowerCase());
  };

  function todayDateStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function isSessionExpired(sess) {
    if (!sess || sess.role !== "siswa") return false;
    const exp = String(sess.aktifSampai || "").trim().slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(exp)) return false;
    return todayDateStr() > exp;
  }

  window.checkNusaAccess = function (moduleKey, redirectUrl) {
    const target = redirectUrl || "../../index.html";
    const sess = getSession();
    if (!sess) {
      window.location.replace(target + "?needLogin=1");
      return false;
    }
    if (isSessionExpired(sess)) {
      try { localStorage.removeItem(SESSION_KEY); } catch (_) {}
      window.location.replace(target + "?expired=1");
      return false;
    }
    if (!window.hasNusaAccess(moduleKey)) {
      window.location.replace(target + "?noAccess=" + encodeURIComponent(moduleKey));
      return false;
    }
    return true;
  };

  window.logNusaActivity = function (moduleKey, detail, starsTotal) {
    const sess = getSession();
    if (!sess || !sess.id || sess.role !== "siswa") return;
    const key = String(moduleKey || "").toLowerCase();
    const now = Date.now();
    const entry = {
      id: "log_" + now + "_" + Math.random().toString(36).slice(2, 6),
      ts: now,
      userId: sess.id,
      nama: sess.nama || sess.username || "Siswa",
      avatar: sess.avatar || "🧒",
      guruId: sess.guruId || "",
      modul: key,
      detail: String(detail || "Menyelesaikan materi"),
      stars: Number(starsTotal) || 0
    };

    pruneAndSaveLocalLog(entry);

    const apiUrl = ((window.NUSA_CONFIG && window.NUSA_CONFIG.API_URL) || "").trim();
    if (/^https?:\/\//i.test(apiUrl)) {
      fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "save_log", ...entry })
      }).catch(() => {});
    }
  };

  window.syncNusaStar = function (moduleKey, starCount, activityDetail) {
    const key = String(moduleKey || "").toLowerCase();
    const val = Math.max(0, Number(starCount) || 0);
    const sess = getSession();
    if (!sess || !sess.id) return;
    if (!window.hasNusaAccess(key)) return;

    if (!sess.stars || typeof sess.stars !== "object") {
      sess.stars = emptyStars();
    }
    const prevVal = Number(sess.stars[key]) || 0;
    sess.stars[key] = val;
    saveSession(sess);

    if (sess.role === "siswa") {
      syncLocalDB(sess.id, sess.stars);

      const apiUrl = ((window.NUSA_CONFIG && window.NUSA_CONFIG.API_URL) || "").trim();
      if (/^https?:\/\//i.test(apiUrl)) {
        const payload = { action: "save_progress", userId: sess.id };
        ALL_MODULES.forEach((m) => {
          payload[m] = Number(sess.stars[m]) || 0;
        });
        fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        }).catch(() => {});
      }

      // Catat otomatis ke log aktivitas jika bintang bertambah atau ada detail aktivitas
      if (val > prevVal || activityDetail) {
        const diff = val - prevVal;
        const autoDetail = activityDetail || (diff > 0 ? ("Meraih +" + diff + " ⭐ (Total " + val + " ⭐)") : ("Progres " + val + " ⭐"));
        window.logNusaActivity(key, autoDetail, val);
      }
    }
  };
})();
