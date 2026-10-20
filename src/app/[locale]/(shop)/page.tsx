import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default async function HomePage({ params: { locale } }: { params: { locale: string } }) {
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <section className="container py-20 text-center">
      <h1 className="text-4xl font-extrabold sm:text-5xl">{t("heroTitle")}</h1>
      <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{t("heroSubtitle")}</p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/shop">{t("shopNow")}</Link>
      </Button>
    </section>
  );
}
