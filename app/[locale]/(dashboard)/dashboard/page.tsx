import type { Metadata } from "next";
import { ClipboardList } from "lucide-react";
import { getTranslations } from "next-intl/server";

import EmptyState from "@/components/feedback/EmptyState";
import PageHeader from "@/components/layout/PageHeader";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Can from "@/features/rbac/components/Can";
import { PERMISSIONS } from "@/lib/rbac/permissions";

// Each card is only shown to roles that hold its permission.
const STATS = [
  { key: "openOrders", permission: PERMISSIONS.ORDERS_READ },
  { key: "pendingQuotes", permission: PERMISSIONS.QUOTES_READ },
  { key: "dueToday", permission: PERMISSIONS.ORDERS_READ },
  { key: "revenue", permission: PERMISSIONS.REPORTS_READ },
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("dashboard.nav.items");
  return { title: t("dashboard") };
}

export default async function DashboardPage() {
  const t = await getTranslations("dashboard.overview");

  return (
    <>
      <PageHeader title={t("title")} description={t("description")} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STATS.map(({ key, permission }) => (
          <Can key={key} permission={permission}>
            <Card>
              <CardHeader>
                <CardDescription>{t(`stats.${key}`)}</CardDescription>
                <CardTitle className="font-heading text-3xl tabular-nums">—</CardTitle>
              </CardHeader>
            </Card>
          </Can>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>{t("recent.title")}</CardTitle>
        </CardHeader>
        <CardContent>
          <EmptyState
            icon={ClipboardList}
            title={t("recent.emptyTitle")}
            description={t("recent.emptyDescription")}
          />
        </CardContent>
      </Card>
    </>
  );
}
