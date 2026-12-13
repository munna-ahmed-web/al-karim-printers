import { cookies } from "next/headers";
import { getLocale } from "next-intl/server";

import DashboardLayout from "@/components/layout/DashboardLayout";
import { SessionProvider } from "@/features/auth/components/SessionProvider";
import { getSession } from "@/features/auth/session/getSession";
import AccessDenied from "@/features/rbac/components/AccessDenied";
import { redirect } from "@/i18n/navigation";
import { PERMISSIONS } from "@/lib/rbac/permissions";
import { hasPermission } from "@/lib/rbac/policy";

export default async function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  // Everything under the dashboard needs a signed-in user.
  if (!session) {
    redirect({ href: "/login", locale: await getLocale() });
    return null;
  }

  if (!hasPermission(session.role, PERMISSIONS.DASHBOARD_VIEW)) {
    return <AccessDenied />;
  }

  // The shadcn sidebar persists its open/collapsed state in this cookie.
  const cookieStore = await cookies();
  const defaultOpen = cookieStore.get("sidebar_state")?.value !== "false";

  return (
    <SessionProvider user={session}>
      <DashboardLayout defaultOpen={defaultOpen}>{children}</DashboardLayout>
    </SessionProvider>
  );
}
