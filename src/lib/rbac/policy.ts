import { PERMISSIONS, type Permission } from "./permissions";
import type { Role } from "./roles";

const P = PERMISSIONS;

// The single source of truth for "who can do what" in the UI.
// NOTE: this only shapes the interface. The API must enforce the same rules.
export const ROLE_PERMISSIONS: Record<Role, readonly Permission[]> = {
  admin: Object.values(PERMISSIONS),
  moderator: [
    P.DASHBOARD_VIEW,
    P.ORDERS_READ,
    P.ORDERS_WRITE,
    P.QUOTES_READ,
    P.QUOTES_WRITE,
    P.CUSTOMERS_READ,
    P.CUSTOMERS_WRITE,
    P.SETTINGS_READ,
  ],
  staff: [P.DASHBOARD_VIEW, P.ORDERS_READ, P.QUOTES_READ, P.CUSTOMERS_READ],
};

type MaybeRole = Role | null | undefined;

/** Deny by default: no role (signed out / unknown) means no permissions. */
export function hasPermission(role: MaybeRole, permission: Permission): boolean {
  return role ? ROLE_PERMISSIONS[role].includes(permission) : false;
}

export function hasAnyPermission(role: MaybeRole, permissions: readonly Permission[]): boolean {
  return permissions.some((permission) => hasPermission(role, permission));
}

export function hasAllPermissions(role: MaybeRole, permissions: readonly Permission[]): boolean {
  return permissions.every((permission) => hasPermission(role, permission));
}

/** What a gate (component, nav item, page) asks for. Exactly one form per gate. */
export type Requirement =
  { permission: Permission } | { anyOf: readonly Permission[] } | { allOf: readonly Permission[] };

export function satisfies(role: MaybeRole, requirement: Requirement): boolean {
  if ("permission" in requirement) return hasPermission(role, requirement.permission);
  if ("anyOf" in requirement) return hasAnyPermission(role, requirement.anyOf);
  return hasAllPermissions(role, requirement.allOf);
}
