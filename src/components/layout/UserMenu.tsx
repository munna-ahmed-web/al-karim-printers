"use client";

import { ChevronsUpDown, LogOut, Settings, User } from "lucide-react";
import { useTranslations } from "next-intl";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useLogout } from "@/features/auth/hooks/useLogout";
import { Link } from "@/i18n/navigation";
import { useSession } from "@/features/auth/components/SessionProvider";
import Can from "@/features/rbac/components/Can";
import { PERMISSIONS } from "@/lib/rbac/permissions";

export default function UserMenu() {
  const t = useTranslations("dashboard.user");
  const tRoles = useTranslations("dashboard.roles");
  const { isMobile } = useSidebar();
  const user = useSession();
  const logout = useLogout();

  const name = user.name || t("account");
  const roleLabel = tRoles(user.role);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton size="lg" className="data-[state=open]:bg-sidebar-accent">
              <Avatar className="size-8">
                <AvatarFallback>
                  <User className="size-4" />
                </AvatarFallback>
              </Avatar>
              <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{name}</span>
                <span className="text-muted-foreground truncate text-xs">
                  {user.email || roleLabel}
                </span>
              </div>
              <ChevronsUpDown className="ml-auto size-4" />
            </SidebarMenuButton>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={isMobile ? "bottom" : "right"}
            align="end"
            sideOffset={8}
            className="min-w-56"
          >
            <DropdownMenuLabel className="flex flex-col gap-0.5">
              <span className="truncate">{name}</span>
              <span className="text-muted-foreground text-xs font-normal">{roleLabel}</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <Can permission={PERMISSIONS.SETTINGS_READ}>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings">
                  <Settings />
                  {t("settings")}
                </Link>
              </DropdownMenuItem>
            </Can>
            <DropdownMenuItem onSelect={logout}>
              <LogOut />
              {t("signOut")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
