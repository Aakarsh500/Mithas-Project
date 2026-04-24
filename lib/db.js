import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const COMMUNITY_FILE = path.join(DATA_DIR, "community.json");

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

// ── In-memory cache with lazy disk persistence ─────────
// Reads from disk only once, then serves from memory.
// Writes are debounced to avoid blocking on every single toggle.

let _usersCache = null;
let _communityCache = null;
let _usersDirty = false;
let _communityDirty = false;
let _usersFlushTimer = null;
let _communityFlushTimer = null;

const FLUSH_DELAY = 500; // ms — debounce writes

function loadUsers() {
  if (_usersCache) return _usersCache;
  ensureDataDir();
  try {
    if (!fs.existsSync(USERS_FILE)) { _usersCache = []; return []; }
    _usersCache = JSON.parse(fs.readFileSync(USERS_FILE, "utf-8"));
    return _usersCache;
  } catch {
    _usersCache = [];
    return [];
  }
}

function saveUsers(users) {
  _usersCache = users;
  _usersDirty = true;
  // Debounced write — batches rapid mutations
  if (_usersFlushTimer) clearTimeout(_usersFlushTimer);
  _usersFlushTimer = setTimeout(() => {
    if (_usersDirty) {
      ensureDataDir();
      fs.writeFileSync(USERS_FILE, JSON.stringify(_usersCache, null, 2), "utf-8");
      _usersDirty = false;
    }
  }, FLUSH_DELAY);
}

// Force flush (for shutdown or critical operations)
export function flushUsers() {
  if (_usersDirty && _usersCache) {
    ensureDataDir();
    fs.writeFileSync(USERS_FILE, JSON.stringify(_usersCache, null, 2), "utf-8");
    _usersDirty = false;
  }
}

// ── User CRUD ──────────────────────────────────────────

export function findUserByEmail(email) {
  return loadUsers().find((u) => u.email === email) || null;
}

export function findUserById(id) {
  return loadUsers().find((u) => u.id === id) || null;
}

export function createUser({ name, email, password, role = "student" }) {
  const users = loadUsers();
  if (users.find((u) => u.email === email)) {
    return { error: "This email is already registered." };
  }
  const newUser = {
    id: Date.now(),
    name,
    email,
    password,
    role,
    profile: {},
    saved: [],
    applied: [],
    checklist: {},
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveUsers(users);
  const { password: _, ...safeUser } = newUser;
  return { user: safeUser };
}

export function authenticateUser(email, password) {
  const user = loadUsers().find((u) => u.email === email && u.password === password);
  if (!user) return { error: "Invalid email or password." };
  const { password: _, ...safeUser } = user;
  return { user: safeUser };
}

export function updateUserProfile(userId, profileData) {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return { error: "User not found." };
  users[idx].profile = { ...users[idx].profile, ...profileData };
  saveUsers(users);
  const { password: _, ...safeUser } = users[idx];
  return { user: safeUser };
}

export function toggleSavedScholarship(userId, scholarshipId) {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return { error: "User not found." };
  const saved = users[idx].saved || [];
  users[idx].saved = saved.includes(scholarshipId)
    ? saved.filter((s) => s !== scholarshipId)
    : [...saved, scholarshipId];
  saveUsers(users);
  const { password: _, ...safeUser } = users[idx];
  return { user: safeUser };
}

export function getAllUsers() {
  return loadUsers().map(({ password, ...u }) => u);
}

// ── Checklist (Roadmap) ────────────────────────────────

export function updateUserChecklist(userId, checklist) {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === userId);
  if (idx === -1) return { error: "User not found." };
  users[idx].checklist = { ...(users[idx].checklist || {}), ...checklist };
  saveUsers(users);
  const { password: _, ...safeUser } = users[idx];
  return { user: safeUser };
}

// ── Community Micro-Scholarships ───────────────────────

function loadCommunityScholarships() {
  if (_communityCache) return _communityCache;
  ensureDataDir();
  try {
    if (!fs.existsSync(COMMUNITY_FILE)) { _communityCache = []; return []; }
    _communityCache = JSON.parse(fs.readFileSync(COMMUNITY_FILE, "utf-8"));
    return _communityCache;
  } catch {
    _communityCache = [];
    return [];
  }
}

function saveCommunityScholarships(scholarships) {
  _communityCache = scholarships;
  _communityDirty = true;
  if (_communityFlushTimer) clearTimeout(_communityFlushTimer);
  _communityFlushTimer = setTimeout(() => {
    if (_communityDirty) {
      ensureDataDir();
      fs.writeFileSync(COMMUNITY_FILE, JSON.stringify(_communityCache, null, 2), "utf-8");
      _communityDirty = false;
    }
  }, FLUSH_DELAY);
}

export { loadCommunityScholarships, saveCommunityScholarships };

export function createCommunityScholarship({
  name, amount, description, eligibility, deadline,
  donorName, donorEmail, donorId, category, state, course,
}) {
  const scholarships = loadCommunityScholarships();
  const newScholarship = {
    id: Date.now(),
    name,
    amount: Number(amount),
    description,
    eligibility: eligibility || "",
    deadline,
    donorName,
    donorEmail,
    donorId,
    category: category || "General",
    state: state || "All India",
    course: course || "Any",
    interested: [],
    createdAt: new Date().toISOString(),
  };
  scholarships.push(newScholarship);
  saveCommunityScholarships(scholarships);
  return { scholarship: newScholarship };
}

export function toggleCommunityInterest(scholarshipId, userId) {
  const scholarships = loadCommunityScholarships();
  const idx = scholarships.findIndex((s) => s.id === scholarshipId);
  if (idx === -1) return { error: "Scholarship not found." };
  const interested = scholarships[idx].interested || [];
  scholarships[idx].interested = interested.includes(userId)
    ? interested.filter((id) => id !== userId)
    : [...interested, userId];
  saveCommunityScholarships(scholarships);
  return { scholarship: scholarships[idx] };
}
