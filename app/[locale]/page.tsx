import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Menu } from "../../components/menu";
import { copy, isLocale } from "../../lib/menu";

export default async function MenuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const text = copy[locale];
  return (
    <>
      <header className="top">
        <div className="container top-inner">
          <Link className="wordmark" href={`/${locale}`} aria-label="Hoor Coffee">HOOR<span>COFFEE</span></Link>
          <nav className="languages" aria-label="Language">
            <Link href="/fa" lang="fa" aria-current={locale === "fa" ? "page" : undefined}>فارسی</Link>
            <Link href="/en" lang="en" aria-current={locale === "en" ? "page" : undefined}>EN</Link>
          </nav>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-text"><h1>{text.title}</h1><p>{text.description}</p></div>
            <div className="logo-wrap"><Image src="/assets/hoor-logo.webp" alt="Hoor Coffee — هور" width={1280} height={1280} preload unoptimized /></div>
          </div>
        </section>
        <Menu locale={locale} />
      </main>
      <footer><span className="footer-logo">HOOR</span><p>{text.footer}</p></footer>
    </>
  );
}
