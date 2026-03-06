import { createContext, useContext, useState, useEffect } from "react";
import { INITIAL_USERS } from "../data/users";
import { SEED_CLIENTS }  from "../data/seedData";
import { loadUsers, saveUsers, loadAuth, saveAuth } from "../utils/storage";
import { createSeedData } from "../data/seedData";

const AuthContext = createContext(null);

// Derive credentials from property owner data — no storage needed
function deriveClientCredentials(ownerName, pan) {
  if (!ownerName || !pan) return null;
  const first    = ownerName.trim().split(" ")[0].toLowerCase().replace(/[^a-z]/g, "");
  const panLower = pan.toLowerCase();
  const suffix   = panLower.slice(-4);
  return {
    username: `${first}${suffix}`,
    password: panLower,
  };
}

// Build a lookup map from all seed properties: username → user object
function buildDerivedUsersMap() {
  const seed = createSeedData();
  const map  = {};

  Object.values(seed.properties).forEach(prop => {
    if (!prop.pan) return;
    const creds = deriveClientCredentials(prop.owner, prop.pan);
    if (!creds) return;
    // Don't overwrite if already exists (same owner multiple props)
    if (map[creds.username]) return;
    map[creds.username] = {
      id:        `derived-${prop.pan}`,
      username:  creds.username,
      password:  creds.password,
      role:      "client",
      name:      prop.owner,
      pan:       prop.pan,
      createdAt: prop.registeredAt,
      createdBy: "system",
    };
  });

  return map;
}

// Build once at module level — cheap since createSeedData is deterministic
const DERIVED_USERS_MAP = buildDerivedUsersMap();

export function AuthProvider({ children }) {
  // Stored users = admin + manually created accounts only
  const [users, setUsers] = useState(() => {
    const saved = loadUsers();
    if (saved && saved.length > 0) return saved;
    const base = [...INITIAL_USERS, ...SEED_CLIENTS];
    saveUsers(base);
    return base;
  });
  const [user, setUser] = useState(() => loadAuth());

  useEffect(() => { saveUsers(users); }, [users]);

  const login  = (u) => { setUser(u); saveAuth(u); };
  const logout = ()  => { setUser(null); saveAuth(null); };

  const addUser    = (u)  => setUsers(p => [...p, u]);
  const deleteUser = (id) => setUsers(p => p.filter(u => u.id !== id));
  const updateUser = (id, updates) =>
    setUsers(p => p.map(u => u.id === id ? { ...u, ...updates } : u));

  const findUser = (username, password, role) => {
    // 1. Check stored users first (admin + manually created)
    const stored = users.find(u =>
      u.username === username.trim() &&
      u.password === password.trim() &&
      u.role     === role
    );
    if (stored) return stored;

    // 2. For clients, check derived map (all 10k property owners)
    if (role === "client") {
      const derived = DERIVED_USERS_MAP[username.trim()];
      if (derived && derived.password === password.trim()) return derived;
    }

    return null;
  };

  // All users for display in ManageUsers (stored only — not 10k derived)
  return (
    <AuthContext.Provider value={{
      user, users, login, logout,
      addUser, deleteUser, updateUser, findUser,
      isAdmin:  user?.role === "admin",
      isClient: user?.role === "client",
      deriveClientCredentials,
      DERIVED_USERS_MAP,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }