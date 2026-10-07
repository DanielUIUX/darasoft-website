import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Document } from "@/components/i18n/Document";
import { isLocale, defaultLocale } from "@/lib/i18n";
export {
  rootMetadata as metadata,
  siteViewport as viewport,
} from "@/lib/metadata";
export default async function Layout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale) || locale === defaultLocale) notFound();
  return <Document locale={locale}>{children}</Document>;
}
