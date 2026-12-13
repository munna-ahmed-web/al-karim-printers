// Every role the app knows about. To add one: append it here, give it an entry in
// ROLE_PERMISSIONS (policy.ts) and a label under `dashboard.roles` in messages/*.json.
export const ROLES = ["admin", "moderator", "staff"] as const;

export type Role = (typeof ROLES)[number];

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}
