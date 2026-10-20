import { getTranslations, setRequestLocale } from "next-intl/server";
import { requireUser } from "@/lib/auth-guard";

export default async function AccountLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
  setRequestLocale(locale);
  const user = await requireUser("/account");
  const t = await getTranslations("account");

  return (
    <div className="container py-8 lg:py-12">
      <p className="text-sm text-muted-foreground">{t("greeting", { name: user.name.split(" ")[0] })}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
