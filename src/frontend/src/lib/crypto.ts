// ─── Crypto Utilities ─────────────────────────────────────────────────────────
// SHA-256 password hashing via Web Crypto API — no external dependencies

import type { GroupPermissions, ViewerGroup } from "@/types";

// ─── Input Sanitization ───────────────────────────────────────────────────────

/**
 * Strips HTML tags, decodes common entities, and trims whitespace.
 * Apply to every user-supplied string before storing or displaying.
 */
export function sanitizeInput(str: string): string {
  if (!str) return "";
  const stripped = str.replace(/<[^>]*>/g, "");
  return stripped
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, "/")
    .trim();
}

// ─── Password Hashing ─────────────────────────────────────────────────────────

/** Generates a cryptographically random hex salt (16 bytes). */
export function generateSalt(): string {
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

/**
 * SHA-256 hash of `password + salt`.
 * @param salt  Per-account salt. Omit only for legacy compat (uses global salt).
 */
export async function hashPassword(
  password: string,
  salt?: string,
): Promise<string> {
  const effectiveSalt = salt ?? "worksphere-salt-v1";
  const encoder = new TextEncoder();
  const data = encoder.encode(`${password}${effectiveSalt}`);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Generates a salt + hash pair. Store both alongside the account.
 */
export async function hashPasswordWithSalt(
  password: string,
): Promise<{ hash: string; salt: string }> {
  const salt = generateSalt();
  const hash = await hashPassword(password, salt);
  return { hash, salt };
}

// ─── Password Strength ────────────────────────────────────────────────────────

export interface PasswordStrength {
  score: number; // 0–5
  valid: boolean;
  errors: string[];
}

export function checkPasswordStrength(password: string): PasswordStrength {
  const errors: string[] = [];
  if (password.length < 8) errors.push("At least 8 characters");
  if (!/[A-Z]/.test(password)) errors.push("At least one uppercase letter");
  if (!/[a-z]/.test(password)) errors.push("At least one lowercase letter");
  if (!/[0-9]/.test(password)) errors.push("At least one number");
  if (!/[^A-Za-z0-9]/.test(password))
    errors.push("At least one special character");
  return { score: 5 - errors.length, valid: errors.length === 0, errors };
}

// ─── Accounts Storage ─────────────────────────────────────────────────────────

export type StoredRole = "admin" | "viewer";

export interface StoredAccount {
  id: string;
  email: string;
  name: string;
  role: StoredRole;
  passwordHash: string;
  /** Per-account password salt. Empty string for admin (ICP-only). */
  passwordSalt?: string;
  createdAt: string;
  groupId?: string;
  icpPrincipal?: string;
  department?: string | null;
}

const ACCOUNTS_KEY = "worksphere-accounts";
const GROUPS_KEY = "ws_groups";

export function getAccounts(): StoredAccount[] {
  try {
    const raw = localStorage.getItem(ACCOUNTS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredAccount[];
  } catch {
    return [];
  }
}

export function saveAccounts(accounts: StoredAccount[]): void {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
}

export function hasAdminAccount(): boolean {
  return getAccounts().some((a) => a.role === "admin");
}

export function getAdminAccount(): StoredAccount | null {
  return getAccounts().find((a) => a.role === "admin") ?? null;
}

export async function createAdminAccountWithPrincipal(
  email: string,
  name: string,
  icpPrincipal: string,
): Promise<StoredAccount> {
  const account: StoredAccount = {
    id: `user-admin-${Date.now()}`,
    email: sanitizeInput(email).toLowerCase(),
    name: sanitizeInput(name),
    role: "admin",
    passwordHash: "",
    createdAt: new Date().toISOString(),
    icpPrincipal,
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

export function updateAdminPrincipal(icpPrincipal: string): void {
  const accounts = getAccounts().map((a) =>
    a.role === "admin" ? { ...a, icpPrincipal } : a,
  );
  saveAccounts(accounts);
}

export function validateAdminPrincipal(icpPrincipal: string): boolean {
  const admin = getAdminAccount();
  if (!admin) return false;
  if (!admin.icpPrincipal) {
    updateAdminPrincipal(icpPrincipal);
    return true;
  }
  return admin.icpPrincipal === icpPrincipal;
}

/**
 * Creates a viewer account with a per-account salted password hash.
 * The salt is stored on the account record alongside the hash.
 */
export async function createAccount(
  email: string,
  name: string,
  role: StoredRole,
  password: string,
  groupId?: string,
): Promise<StoredAccount> {
  const { hash, salt } = await hashPasswordWithSalt(password);
  const account: StoredAccount = {
    id: `user-${role}-${Date.now()}`,
    email: sanitizeInput(email).toLowerCase(),
    name: sanitizeInput(name),
    role,
    passwordHash: hash,
    passwordSalt: salt,
    createdAt: new Date().toISOString(),
    ...(groupId ? { groupId } : {}),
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

/**
 * Validates viewer credentials.
 * Supports salted hashes (new) and the legacy global salt (old) transparently.
 */
export async function validateCredentials(
  email: string,
  password: string,
): Promise<(StoredAccount & { groupName?: string }) | null> {
  const accounts = getAccounts();
  const account = accounts.find(
    (a) => a.email === sanitizeInput(email).toLowerCase(),
  );
  if (!account) return null;

  // Use per-account salt when available; fall back to legacy global salt
  const hash = await hashPassword(password, account.passwordSalt);
  if (account.passwordHash !== hash) return null;

  if (account.role === "viewer" && account.groupId) {
    const groups = getGroups();
    const group = groups.find((g) => g.id === account.groupId);
    return { ...account, groupName: group?.name };
  }

  return account;
}

export function deleteAccount(email: string): void {
  const normalised = sanitizeInput(email).toLowerCase();
  saveAccounts(getAccounts().filter((a) => a.email !== normalised));
}

export function setViewerDepartment(
  viewerId: string,
  department: string | null,
): void {
  saveAccounts(
    getAccounts().map((a) => (a.id === viewerId ? { ...a, department } : a)),
  );
}

export function getViewerAccounts(): StoredAccount[] {
  return getAccounts().filter((a) => a.role === "viewer");
}

// ─── Groups Storage ───────────────────────────────────────────────────────────

export const DEFAULT_PERMISSIONS: GroupPermissions = {
  employees: true,
  attendance: true,
  leave: true,
  payroll: true,
  performance: true,
  tasks: true,
  documents: true,
  dashboard: true,
};

export function getGroups(): ViewerGroup[] {
  try {
    const raw = localStorage.getItem(GROUPS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ViewerGroup[];
  } catch {
    return [];
  }
}

export function saveGroups(groups: ViewerGroup[]): void {
  localStorage.setItem(GROUPS_KEY, JSON.stringify(groups));
}

export function createGroup(
  name: string,
  description: string,
  permissions: GroupPermissions,
): ViewerGroup {
  const group: ViewerGroup = {
    id: `group-${Date.now()}`,
    name: sanitizeInput(name),
    description: sanitizeInput(description),
    memberIds: [],
    permissions,
    createdAt: new Date().toISOString(),
  };
  const groups = getGroups();
  groups.push(group);
  saveGroups(groups);
  return group;
}

export function updateGroup(
  id: string,
  updates: Partial<Omit<ViewerGroup, "id" | "createdAt">>,
): void {
  const safe = {
    ...updates,
    ...(updates.name !== undefined
      ? { name: sanitizeInput(updates.name) }
      : {}),
    ...(updates.description !== undefined
      ? { description: sanitizeInput(updates.description) }
      : {}),
  };
  saveGroups(getGroups().map((g) => (g.id === id ? { ...g, ...safe } : g)));
}

export function deleteGroup(id: string): void {
  saveAccounts(
    getAccounts().map((a) =>
      a.groupId === id ? { ...a, groupId: undefined } : a,
    ),
  );
  saveGroups(getGroups().filter((g) => g.id !== id));
}

export function addViewerToGroup(viewerId: string, groupId: string): void {
  // Remove from any existing group first
  const groups = getGroups().map((g) => ({
    ...g,
    memberIds: g.memberIds.filter((m) => m !== viewerId),
  }));
  saveGroups(
    groups.map((g) =>
      g.id === groupId ? { ...g, memberIds: [...g.memberIds, viewerId] } : g,
    ),
  );
  saveAccounts(
    getAccounts().map((a) => (a.id === viewerId ? { ...a, groupId } : a)),
  );
}

export function removeViewerFromGroup(viewerId: string, groupId: string): void {
  saveGroups(
    getGroups().map((g) =>
      g.id === groupId
        ? { ...g, memberIds: g.memberIds.filter((m) => m !== viewerId) }
        : g,
    ),
  );
  saveAccounts(
    getAccounts().map((a) =>
      a.id === viewerId ? { ...a, groupId: undefined } : a,
    ),
  );
}

export function getViewerGroup(viewerId: string): ViewerGroup | null {
  return getGroups().find((g) => g.memberIds.includes(viewerId)) ?? null;
}
