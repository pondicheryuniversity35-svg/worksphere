import { c as createLucideIcon } from "./index-BClJqh9G.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
];
const Shield = createLucideIcon("shield", __iconNode);
function sanitizeInput(str) {
  if (!str) return "";
  const stripped = str.replace(/<[^>]*>/g, "");
  return stripped.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#x2F;/g, "/").trim();
}
function generateSalt() {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function hashPassword(password, salt) {
  const effectiveSalt = salt ?? "worksphere-salt-v1";
  const encoder = new TextEncoder();
  const data = encoder.encode(`${password}${effectiveSalt}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function hashPasswordWithSalt(password) {
  const salt = generateSalt();
  const hash = await hashPassword(password, salt);
  return { hash, salt };
}
function checkPasswordStrength(password) {
  const errors = [];
  if (password.length < 8) errors.push("At least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("At least one uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("At least one lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("At least one number");
  if (!/[^A-Za-z0-9]/.test(password))
    errors.push("At least one special character");
  return { score: 5 - errors.length, valid: errors.length === 0, errors };
}
const ACCOUNTS_KEY = "worksphere-accounts";
const GROUPS_KEY = "ws_groups";
function getAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
function saveAccounts(accounts) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}
function hasAdminAccount() {
  return getAccounts().some((a) => a.role === "admin");
}
function getAdminAccount() {
  return getAccounts().find((a) => a.role === "admin") ?? null;
}
async function createAdminAccountWithPrincipal(email, name, icpPrincipal) {
  const account = {
    id: `user-admin-${Date.now()}`,
    email: sanitizeInput(email).toLowerCase(),
    name: sanitizeInput(name),
    role: "admin",
    passwordHash: "",
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    icpPrincipal
  };
  const accounts = getAccounts();
  const existing = accounts.findIndex((a) => a.role === "admin");
  if (existing >= 0) {
    accounts[existing] = { ...accounts[existing], ...account };
  } else {
    accounts.push(account);
  }
  saveAccounts(accounts);
  return account;
}
function updateAdminPrincipal(icpPrincipal) {
  const accounts = getAccounts().map(
    (a) => a.role === "admin" ? { ...a, icpPrincipal } : a
  );
  saveAccounts(accounts);
}
function validateAdminPrincipal(icpPrincipal) {
  const admin = getAdminAccount();
  if (!admin) return false;
  if (!admin.icpPrincipal) {
    updateAdminPrincipal(icpPrincipal);
    return true;
  }
  return admin.icpPrincipal === icpPrincipal;
}
async function createAccount(email, name, role, password, groupId) {
  const { hash, salt } = await hashPasswordWithSalt(password);
  const account = {
    id: `user-${role}-${Date.now()}`,
    email: sanitizeInput(email).toLowerCase(),
    name: sanitizeInput(name),
    role,
    passwordHash: hash,
    passwordSalt: salt,
    createdAt: (/* @__PURE__ */ new Date()).toISOString(),
    ...{}
  };
  const accounts = getAccounts();
  const existing = accounts.findIndex((a) => a.email === account.email);
  if (existing >= 0) {
    accounts[existing] = { ...accounts[existing], ...account };
  } else {
    accounts.push(account);
  }
  saveAccounts(accounts);
  return account;
}
async function validateCredentials(email, password) {
  const accounts = getAccounts();
  const account = accounts.find(
    (a) => a.email === sanitizeInput(email).toLowerCase()
  );
  if (!account) return null;
  const hash = await hashPassword(password, account.passwordSalt);
  if (account.passwordHash !== hash) return null;
  if (account.role === "viewer" && account.groupId) {
    const groups = getGroups();
    const group = groups.find((g) => g.id === account.groupId);
    return { ...account, groupName: group == null ? void 0 : group.name };
  }
  return account;
}
function deleteAccount(email) {
  const normalised = sanitizeInput(email).toLowerCase();
  saveAccounts(getAccounts().filter((a) => a.email !== normalised));
}
function setViewerDepartment(viewerId, department) {
  saveAccounts(
    getAccounts().map((a) => a.id === viewerId ? { ...a, department } : a)
  );
}
function getViewerAccounts() {
  return getAccounts().filter((a) => a.role === "viewer");
}
const DEFAULT_PERMISSIONS = {
  employees: true,
  attendance: true,
  leave: true,
  payroll: true,
  performance: true,
  tasks: true,
  documents: true,
  dashboard: true
};
function getGroups() {
  try {
    const raw = localStorage.getItem(GROUPS_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}
function saveGroups(groups) {
  localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
}
function createGroup(name, description, permissions) {
  const group = {
    id: `group-${Date.now()}`,
    name: sanitizeInput(name),
    description: sanitizeInput(description),
    memberIds: [],
    permissions,
    createdAt: (/* @__PURE__ */ new Date()).toISOString()
  };
  const groups = getGroups();
  groups.push(group);
  saveGroups(groups);
  return group;
}
function updateGroup(id, updates) {
  const safe = {
    ...updates,
    ...updates.name !== void 0 ? { name: sanitizeInput(updates.name) } : {},
    ...updates.description !== void 0 ? { description: sanitizeInput(updates.description) } : {}
  };
  saveGroups(getGroups().map((g) => g.id === id ? { ...g, ...safe } : g));
}
function deleteGroup(id) {
  saveAccounts(
    getAccounts().map(
      (a) => a.groupId === id ? { ...a, groupId: void 0 } : a
    )
  );
  saveGroups(getGroups().filter((g) => g.id !== id));
}
function addViewerToGroup(viewerId, groupId) {
  const groups = getGroups().map((g) => ({
    ...g,
    memberIds: g.memberIds.filter((m) => m !== viewerId)
  }));
  saveGroups(
    groups.map(
      (g) => g.id === groupId ? { ...g, memberIds: [...g.memberIds, viewerId] } : g
    )
  );
  saveAccounts(
    getAccounts().map((a) => a.id === viewerId ? { ...a, groupId } : a)
  );
}
function removeViewerFromGroup(viewerId, groupId) {
  saveGroups(
    getGroups().map(
      (g) => g.id === groupId ? { ...g, memberIds: g.memberIds.filter((m) => m !== viewerId) } : g
    )
  );
  saveAccounts(
    getAccounts().map(
      (a) => a.id === viewerId ? { ...a, groupId: void 0 } : a
    )
  );
}
export {
  DEFAULT_PERMISSIONS as D,
  Shield as S,
  getViewerAccounts as a,
  addViewerToGroup as b,
  createGroup as c,
  deleteGroup as d,
  checkPasswordStrength as e,
  createAccount as f,
  getGroups as g,
  getAccounts as h,
  deleteAccount as i,
  hasAdminAccount as j,
  validateAdminPrincipal as k,
  getAdminAccount as l,
  createAdminAccountWithPrincipal as m,
  removeViewerFromGroup as r,
  setViewerDepartment as s,
  updateGroup as u,
  validateCredentials as v
};
