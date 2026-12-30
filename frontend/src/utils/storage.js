const mem = { n: 0, pro: false };

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadJSON(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors (e.g. private browsing restrictions)
  }
}

export function getUsedCount() {
  const today = getTodayKey();
  const u = loadJSON('zvx_u');
  if (u && u.d === today) return u.n;
  if (u) return 0;
  return mem.n;
}

export function setUsedCount(n) {
  mem.n = n;
  saveJSON('zvx_u', { d: getTodayKey(), n });
}

export function isProUnlocked() {
  return Boolean(loadJSON('zvx_pro')) || mem.pro;
}

export function setProUnlocked(value) {
  mem.pro = Boolean(value);
  saveJSON('zvx_pro', value ? 1 : 0);
}

