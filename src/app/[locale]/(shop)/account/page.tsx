import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function AccountPage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = await getTranslations("account");
  return <h1 className="text-3xl font-bold">{t("dashboard")}</h1>;
}
