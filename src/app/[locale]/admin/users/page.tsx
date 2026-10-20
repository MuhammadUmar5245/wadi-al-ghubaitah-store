import { getTranslations, setRequestLocale } from "next-intl/server";
import { requireRole } from "@/lib/auth-guard";

export default async function AdminUsersPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  await requireRole("ADMIN", "/admin/users");
  const t = await getTranslations("admin");
  return <h1 className="p-8 text-3xl font-bold">{t("users")}</h1>;
}
