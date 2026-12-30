import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale, locales, copy } from "../../lib/menu";
import { siteOrigin } from "../../lib/seo";
import "../globals.css";

type LocaleLayoutProps = Readonly<{
  children: ReactNode;
  params: Promise<{ locale: string }>;
}>;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const origin = siteOrigin();
  const title = copy[locale].title;
  const description = copy[locale].description;
  return {
    title,
    description,
    ...(origin ? {
      metadataBase: origin,
      alternates: { canonical: `/${locale}`, languages: { fa: "/fa", en: "/en", "x-default": "/fa" } },
    } : {}),
    openGraph: { type: "website", title, description, siteName: "Hoor Coffee", locale: locale === "fa" ? "fa_IR" : "en_US", ...(origin ? { url: `/${locale}`, images: ["/assets/hoor-logo.webp"] } : {}) },
    icons: { icon: "/assets/hoor-logo.webp" },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}><body>{children}</body></html>;
}
