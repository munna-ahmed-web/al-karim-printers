import { LayoutDashboard, Settings, type LucideIcon } from "lucide-react";

import { PERMISSIONS, type Permission } from "@/lib/rbac/permissions";
import { hasPermission } from "@/lib/rbac/policy";
import type { Role } from "@/lib/rbac/roles";

export type DashboardNavItem = {
  /** Translation key under `dashboard.nav.items` */
  key: string;
  href: string;
  icon: LucideIcon;
  /** Hidden from the sidebar unless the user has this permission. */
  permission: Permission;
};

export type DashboardNavGroup = {
  /** Translation key under `dashboard.nav.groups` */
  key: string;
  items: readonly DashboardNavItem[];
};

// Add new sections here (orders, customers, ...). Each item needs a matching
// `dashboard.nav.items.<key>` entry in every messages/*.json file.
export const DASHBOARD_NAV: readonly DashboardNavGroup[] = [
  {
    key: "overview",
    items: [
      {
        key: "dashboard",
        href: "/dashboard",
        icon: LayoutDashboard,
        permission: PERMISSIONS.DASHBOARD_VIEW,
      },
    ],
  },
  {
    key: "account",
    items: [
      {
        key: "settings",
        href: "/dashboard/settings",
        icon: Settings,
        permission: PERMISSIONS.SETTINGS_READ,
      },
    ],
  },
];

/** The nav for one role: items without permission are dropped, and so are emptied groups. */
export function getNavForRole(role: Role): DashboardNavGroup[] {
  return DASHBOARD_NAV.map((group) => ({
    ...group,
    items: group.items.filter((item) => hasPermission(role, item.permission)),
  })).filter((group) => group.items.length > 0);
}

const DASHBOARD_NAV_ITEMS = DASHBOARD_NAV.flatMap((group) => group.items);

/** The nav item whose href is the longest prefix of `pathname` (locale already stripped). */
export function getActiveNavItem(pathname: string): DashboardNavItem | undefined {
  return DASHBOARD_NAV_ITEMS.filter(
    ({ href }) => pathname === href || pathname.startsWith(`${href}/`),
  ).sort((a, b) => b.href.length - a.href.length)[0];
}
