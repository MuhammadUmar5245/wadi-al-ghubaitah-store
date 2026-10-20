import { useTranslations } from "next-intl";
import { Phone, Truck } from "lucide-react";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";
import { Suspense } from "react";

export function TopBar() {
  const t = useTranslations("topbar");

  return (
    <div className="bg-primary text-primary-foreground no-print">
      <div className="container flex h-9 items-center justify-between gap-3 text-xs">
        <p className="flex min-w-0 items-center gap-1.5 truncate">
          <Truck className="h-3.5 w-3.5 shrink-0" aria-hidden />
          <span className="truncate">{t("delivery")}</span>
        </p>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          <a href="tel:+96824000000" className="hidden items-center gap-1.5 hover:underline sm:inline-flex">
            <Phone className="h-3.5 w-3.5" aria-hidden />
            <span dir="ltr">+968 2400 0000</span>
          </a>
          <Suspense fallback={null}>
            <LanguageSwitcher />
          </Suspense>
          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}
