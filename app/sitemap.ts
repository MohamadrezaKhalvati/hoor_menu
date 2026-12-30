import type { MetadataRoute } from "next";
import { locales } from "../lib/menu";
import { siteOrigin } from "../lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  const languages = Object.fromEntries(locales.map((locale) => [locale, new URL(`/${locale}`, origin).href]));
  return locales.map((locale) => ({
    url: new URL(`/${locale}`, origin).href,
    alternates: { languages },
  }));
}
