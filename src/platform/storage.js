const RUN_KEY = 'ashen_crown_active_run_v1';
const CODEX_KEY = 'ashen_crown_codex_v1';

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    // Ignore storage access errors in restricted modes
  }
  return null;
}

export function saveRun(state) {
  const store = getStorage();
  if (!store) return;
  store.setItem(RUN_KEY, JSON.stringify(state));
}

export function loadRun() {
  const store = getStorage();
  if (!store) return null;
  try {
    const raw = store.getItem(RUN_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearRun() {
  const store = getStorage();
  if (!store) return;
  store.removeItem(RUN_KEY);
}

export function loadCodex() {
  const store = getStorage();
  if (!store) return { endings: [], runsCompleted: 0 };
  try {
    const raw = store.getItem(CODEX_KEY);
    return raw ? JSON.parse(raw) : { endings: [], runsCompleted: 0 };
  } catch {
    return { endings: [], runsCompleted: 0 };
  }
}

export function recordEndingUnlock(endingId) {
  const store = getStorage();
  const current = loadCodex();
  if (!current.endings.includes(endingId)) {
    current.endings.push(endingId);
  }
  current.runsCompleted += 1;
  if (store) {
    store.setItem(CODEX_KEY, JSON.stringify(current));
  }
  return current;
}
