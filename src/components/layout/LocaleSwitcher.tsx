"use client";

import { Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { usePathname, useRouter } from "@/i18n/navigation";

// Endonyms: each language is always shown in its own script.
const LOCALE_LABELS = { en: "English", bn: "বাংলা" } as const;

export default function LocaleSwitcher() {
  const t = useTranslations("common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const target = locale === "bn" ? "en" : "bn";

  return (
    <Button
      variant="ghost"
      size="sm"
      aria-label={t("switchLanguage")}
      onClick={() => router.replace(pathname, { locale: target })}
    >
      <Languages />
      {LOCALE_LABELS[target]}
    </Button>
  );
}
