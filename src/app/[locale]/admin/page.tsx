import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function AdminDashboard({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = await getTranslations("admin");
  return <h1 className="p-8 text-3xl font-bold">{t("dashboard")}</h1>;
}
