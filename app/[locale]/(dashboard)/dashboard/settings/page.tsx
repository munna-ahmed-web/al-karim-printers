import type { Metadata } from "next";
import { Settings } from "lucide-react";
import { getTranslations } from "next-intl/server";

import EmptyState from "@/components/feedback/EmptyState";
import PageHeader from "@/components/layout/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import PermissionGuard from "@/features/rbac/components/PermissionGuard";
import { PERMISSIONS } from "@/lib/rbac/permissions";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("dashboard.nav.items");
  return { title: t("settings") };
}

export default async function SettingsPage() {
  const t = await getTranslations("dashboard.settings");

  return (
    <PermissionGuard permission={PERMISSIONS.SETTINGS_READ}>
      <PageHeader title={t("title")} description={t("description")} />
      <Card>
        <CardContent>
          <EmptyState icon={Settings} title={t("emptyTitle")} description={t("emptyDescription")} />
        </CardContent>
      </Card>
    </PermissionGuard>
  );
}
