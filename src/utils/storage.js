const KEYS = {
  data:  "digiterra-data-v2",
  auth:  "digiterra-auth-v2",
  users: "digiterra-users-v2",
};

export function loadData() {
  try { const r = localStorage.getItem(KEYS.data); return r ? JSON.parse(r) : null; }
  catch { return null; }
}
export function saveData(d) {
  try { localStorage.setItem(KEYS.data, JSON.stringify(d)); }
  catch (e) { console.error(e); }
}

export function loadUsers() {
  try { const r = localStorage.getItem(KEYS.users); return r ? JSON.parse(r) : null; }
  catch { return null; }
}
export function saveUsers(u) {
  try { localStorage.setItem(KEYS.users, JSON.stringify(u)); }
  catch (e) { console.error(e); }
}

export function loadAuth() {
  try { const r = localStorage.getItem(KEYS.auth); return r ? JSON.parse(r) : null; }
  catch { return null; }
}
export function saveAuth(u) {
  try {
    if (u) localStorage.setItem(KEYS.auth, JSON.stringify(u));
    else localStorage.removeItem(KEYS.auth);
  } catch (e) { console.error(e); }
}