// localStorage can throw or come back empty (private windows, blocked storage), so the
// game also keeps everything in memory and still works for the length of the visit.
const PREFIX = 'fihllion.';
const memory = new Map();

export function get(key, fallback = null) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (raw !== null) return JSON.parse(raw);
  } catch { /* fall through to memory */ }
  return memory.has(key) ? memory.get(key) : fallback;
}

export function set(key, value) {
  memory.set(key, value);
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch { /* memory copy is enough */ }
}

export function remove(key) {
  memory.delete(key);
  try {
    localStorage.removeItem(PREFIX + key);
  } catch { /* nothing stored */ }
}

export function keysWith(prefix) {
  const found = new Set([...memory.keys()].filter((key) => key.startsWith(prefix)));
  try {
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (key.startsWith(PREFIX + prefix)) found.add(key.slice(PREFIX.length));
    }
  } catch { /* memory keys only */ }
  return [...found];
}

// Clears saved data the game can rebuild or do without: what's been seen, the look and Flakes
// (the server sends those again), the Endless queue and the like. It keeps the ranked name and
// key, and past dives that still read properly. main.js calls it when start-up fails, since saved
// data the game can't read is the usual cause.
export function repair() {
  const keep = (name, value) => {
    if (!value || typeof value !== 'object') return false;
    if (name === 'ranked.player') return typeof value.name === 'string' && typeof value.key === 'string';
    if (name.startsWith('daily.')) return Array.isArray(value.rounds) && value.rounds.every((round) => round && typeof round === 'object');
    return false;
  };
  try {
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(PREFIX)) continue;
      let value = null;
      try { value = JSON.parse(localStorage.getItem(key)); } catch { /* unreadable, so it goes */ }
      if (!keep(key.slice(PREFIX.length), value)) localStorage.removeItem(key);
    }
  } catch { /* storage is blocked, so only the memory copy was in use */ }
  memory.clear();
}
