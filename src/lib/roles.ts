export type UserRole = "admin" | "doctor" | "paid_user" | "free_user";

export const USER_ROLES: UserRole[] = ["admin", "doctor", "paid_user", "free_user"];

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  admin:     ["dashboard", "consultations", "medicines", "ai", "doctor", "admin", "records", "vitals", "family", "notifications", "chat", "payments", "video"],
  doctor:    ["dashboard", "consultations", "medicines", "ai", "doctor", "records", "vitals", "notifications", "chat", "video"],
  paid_user: ["dashboard", "consultations", "medicines", "ai", "records", "vitals", "family", "notifications", "chat", "payments", "video"],
  free_user: ["dashboard", "ai_limited"],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  admin:     "Admin",
  doctor:    "Doctor",
  paid_user: "Premium",
  free_user: "Free",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  admin:     "bg-rose-100 text-rose-700 border-rose-200",
  doctor:    "bg-indigo-100 text-indigo-700 border-indigo-200",
  paid_user: "bg-teal-100 text-teal-700 border-teal-200",
  free_user: "bg-slate-100 text-slate-600 border-slate-200",
};

export function canAccess(role: UserRole, feature: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(feature) ?? false;
}

export function isUserRole(role: unknown): role is UserRole {
  return typeof role === "string" && USER_ROLES.includes(role as UserRole);
}

export function normalizeRole(role: unknown): UserRole {
  return isUserRole(role) ? role : "free_user";
}

export function hasAIAccess(role: UserRole): boolean {
  return canAccess(role, "ai") || canAccess(role, "ai_limited");
}

export function isDoctorRole(role: UserRole): boolean {
  return role === "doctor";
}
