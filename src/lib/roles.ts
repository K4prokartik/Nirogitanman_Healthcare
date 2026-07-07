export type UserRole = "doctor" | "paid_user" | "free_user";

export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  doctor:    ["dashboard", "consultations", "medicines", "ai", "doctor"],
  paid_user: ["dashboard", "consultations", "medicines", "ai"],
  free_user: ["dashboard", "ai_limited"],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  doctor:    "Doctor",
  paid_user: "Premium",
  free_user: "Free",
};

export const ROLE_COLORS: Record<UserRole, string> = {
  doctor:    "bg-indigo-100 text-indigo-700 border-indigo-200",
  paid_user: "bg-teal-100 text-teal-700 border-teal-200",
  free_user: "bg-slate-100 text-slate-600 border-slate-200",
};

export function canAccess(role: UserRole, feature: string): boolean {
  return ROLE_PERMISSIONS[role]?.includes(feature) ?? false;
}

export function hasAIAccess(role: UserRole): boolean {
  return canAccess(role, "ai") || canAccess(role, "ai_limited");
}

export function isDoctorRole(role: UserRole): boolean {
  return role === "doctor";
}
