import { getLocale } from "next-intl/server";

import { getSession } from "@/features/auth/session/getSession";
import { redirect } from "@/i18n/navigation";
import { satisfies, type Requirement } from "@/lib/rbac/policy";

import AccessDenied from "./AccessDenied";

type PermissionGuardProps = Requirement & { children: React.ReactNode };

/**
 * Page-level gate for Server Components. Signed-out users go to /login; signed-in users
 * without the permission see an access-denied message instead of the page.
 *
 *   <PermissionGuard permission={PERMISSIONS.SETTINGS_READ}>...page...</PermissionGuard>
 */
export default async function PermissionGuard({ children, ...requirement }: PermissionGuardProps) {
  const session = await getSession();

  if (!session) {
    redirect({ href: "/login", locale: await getLocale() });
    return null;
  }

  return satisfies(session.role, requirement as Requirement) ? children : <AccessDenied />;
}
