import { setRequestLocale } from "next-intl/server";
import { requireRole } from "@/lib/auth-guard";

export default async function AdminLayout({ children, params: { locale } }: { children: React.ReactNode; params: { locale: string } }) {
  setRequestLocale(locale);
  await requireRole("STAFF", "/admin");
  return <div className="min-h-screen bg-muted/40">{children}</div>;
}
