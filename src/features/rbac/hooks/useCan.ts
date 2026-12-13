"use client";

import { useMemo } from "react";

import { useSession } from "@/features/auth/components/SessionProvider";
import {
  hasAllPermissions,
  hasAnyPermission,
  hasPermission,
  satisfies,
  type Requirement,
} from "@/lib/rbac/policy";
import type { Permission } from "@/lib/rbac/permissions";

/** Permission checks for the current user, for use in client components and handlers. */
export function useCan() {
  const { role } = useSession();

  return useMemo(
    () => ({
      role,
      can: (permission: Permission) => hasPermission(role, permission),
      canAny: (permissions: readonly Permission[]) => hasAnyPermission(role, permissions),
      canAll: (permissions: readonly Permission[]) => hasAllPermissions(role, permissions),
      satisfies: (requirement: Requirement) => satisfies(role, requirement),
    }),
    [role],
  );
}
