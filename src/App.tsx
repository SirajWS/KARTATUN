import { useEffect, useMemo, useState } from "react";
import { SocialLinks } from "./components/SocialLinks";
import { Sou9RulesSection } from "./components/Sou9RulesSection";
import { defaultLocale, messages, type Locale } from "./i18n";

/**
 * KARTATUN storefront — SOU9 sales. Orders go through WhatsApp only.
 */
const WA_NUMBER = "21600000000";
const WEBSITE_URL = "https://www.kartatun.com";

const assets = {
  logoSou9: "/assets/logo-sou9.png",
  boxArt: "/assets/box-art.png",
  heroBrandCard: "/assets/hero-brand-card.png",
  productSample: "/assets/product-card-sample.png"
};

const App = () => {
  const [locale, setLocale] = useState<Locale>(() => {
    if (typeof window === "undefined") return defaultLocale;
    const saved = window.localStorage.getItem("kartatun-locale");
    return saved === "fr" || saved === "ar" ? saved : defaultLocale;
  });

  const t = messages[locale];

  const whatsappHref = useMemo(() => {
    const text = encodeURIComponent(t.waMessage);
    return `https://wa.me/${WA_NUMBER}?text=${text}`;
  }, [t.waMessage]);

  useEffect(() => {
    window.localStorage.setItem("kartatun-locale", locale);
  }, [locale]);

  useEffect(() => {
    document.documentElement.lang = locale === "ar" ? "ar" : "fr";
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title = t.documentTitle;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t.metaDescription);
  }, [locale, t.documentTitle, t.metaDescription]);

  const detailBlocks = useMemo(
    () => [
      { title: t.detail1Title, body: t.detail1Body },
      { title: t.detail2Title, body: t.detail2Body },
      { title: t.detail3Title, body: t.detail3Body }
    ],
    [t]
  );

  return (
    <div
      className={`sou9-bg min-h-screen text-orange-50 ${locale === "ar" ? "font-arabic" : "font-sans"}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale === "ar" ? "ar" : "fr"}
    >
      <header className="sticky top-0 z-30 border-b border-amber-700/35 bg-[#120805]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <a href={WEBSITE_URL} className="flex items-center gap-3">
            <span className="kartatun-wordmark gold-shimmer-text text-xl font-black tracking-[0.12em] sm:text-2xl">
              KARTATUN
            </span>
          </a>
          <div className="flex flex-wrap items-center gap-2">
            <div className="me-1 flex rounded-full border border-amber-600/40 bg-black/30 p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLocale("ar")}
                className={`rounded-full px-3 py-1.5 transition ${
                  locale === "ar" ? "bg-amber-400 text-black" : "text-amber-100 hover:bg-white/10"
                }`}
              >
                {t.langSwitchAr}
              </button>
              <button
                type="button"
                onClick={() => setLocale("fr")}
                className={`rounded-full px-3 py-1.5 transition ${
                  locale === "fr" ? "bg-amber-400 text-black" : "text-amber-100 hover:bg-white/10"
                }`}
              >
                {t.langSwitchFr}
              </button>
            </div>
            <nav className="flex flex-wrap items-center gap-2 text-sm font-semibold">
              <a className="rounded-full px-3 py-2 text-amber-100/90 hover:bg-white/10" href="#produkt">
                {t.navProduct}
              </a>
              <a className="rounded-full px-3 py-2 text-amber-100/90 hover:bg-white/10" href="#details">
                {t.navDetails}
              </a>
              <a className="rounded-full px-3 py-2 text-amber-100/90 hover:bg-white/10" href="#rules">
                {t.navRules}
              </a>
              <a className="sou9-button px-4 py-2 text-sm" href={whatsappHref} target="_blank" rel="noreferrer">
                {t.navOrder}
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-8">
          <span
            className={`fennek-decoration absolute top-24 hidden opacity-40 lg:block ${locale === "ar" ? "right-[8%]" : "left-[8%]"}`}
            aria-hidden
          />
          <span
            className={`fennek-decoration absolute bottom-16 opacity-25 ${locale === "ar" ? "left-[10%]" : "right-[10%]"}`}
            aria-hidden
          />

          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.05fr] lg:items-center">
            <div className="section-pattern sou9-gold-card relative rounded-[28px] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/90">{t.heroKicker}</p>
              <h1 className="kartatun-hero-headline gold-shimmer-text mt-4 text-4xl font-black leading-tight sm:text-5xl">
                {t.heroTitle}
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-orange-100/85">{t.heroBody}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  className="sou9-button shimmer-cta relative overflow-hidden px-7"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.ctaWhatsApp}
                </a>
                <a className="sou9-button-secondary px-6" href="#produkt">
                  {t.ctaDiscover}
                </a>
              </div>
              <ul className="mt-10 grid gap-3 text-sm text-orange-100/80 sm:grid-cols-3">
                <li className="rounded-2xl bg-black/25 px-4 py-3">{t.statCards}</li>
                <li className="rounded-2xl bg-black/25 px-4 py-3">{t.statPlayers}</li>
                <li className="rounded-2xl bg-black/25 px-4 py-3">{t.statTime}</li>
              </ul>
            </div>

            <div className="kartatun-showcase-frame mx-auto max-w-md px-2">
              <div className="kartatun-inner-pattern relative overflow-hidden rounded-[22px]">
                <img
                  src={assets.heroBrandCard}
                  alt="SOU9 Tunisian Card Game"
                  className="relative z-[1] w-full object-cover"
                />
              </div>
              <img
                src={assets.logoSou9}
                alt="SOU9"
                className="mx-auto mt-6 max-h-16 w-auto object-contain opacity-95"
              />
            </div>
          </div>
        </section>

        <section id="produkt" className="scroll-mt-24 px-4 pb-16 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <div className="section-pattern sou9-gold-card rounded-[28px] p-8 sm:p-10">
              <div className="flex flex-col gap-10 lg:flex-row lg:items-start">
                <div className="kartatun-showcase-frame mx-auto max-w-xs shrink-0 lg:mx-0">
                  <div className="kartatun-inner-pattern overflow-hidden rounded-[22px]">
                    <img
                      src={assets.productSample}
                      alt="SOU9 card sample"
                      className="w-full object-cover"
                    />
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="gold-shimmer-text text-3xl font-black sm:text-4xl">{t.productTitle}</h2>
                  <p className="mt-4 max-w-prose text-orange-100/85">{t.productBody}</p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <article className="rounded-2xl border border-amber-600/35 bg-black/25 p-5">
                      <h3 className="font-bold text-amber-100">{t.feature1Title}</h3>
                      <p className="mt-2 text-sm text-orange-100/75">{t.feature1Body}</p>
                    </article>
                    <article className="rounded-2xl border border-amber-600/35 bg-black/25 p-5">
                      <h3 className="font-bold text-amber-100">{t.feature2Title}</h3>
                      <p className="mt-2 text-sm text-orange-100/75">{t.feature2Body}</p>
                    </article>
                  </div>
                  <div className="mt-8 overflow-hidden rounded-2xl border border-amber-600/40">
                    <img src={assets.boxArt} alt="SOU9 box" className="w-full object-cover object-center" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="details" className="scroll-mt-24 px-4 pb-20 sm:px-8">
          <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
            {detailBlocks.map((item) => (
              <article key={item.title} className="section-pattern sou9-gold-card rounded-[22px] p-6">
                <h3 className="text-lg font-bold text-amber-100">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-orange-100/78">{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <Sou9RulesSection locale={locale} />
      </main>

      <footer className="border-t border-amber-800/40 bg-[#0c0604]/95 px-4 py-12 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="kartatun-wordmark gold-shimmer-text text-lg font-black tracking-[0.15em]">KARTATUN</p>
            <p className="mt-2 max-w-sm text-sm text-orange-100/65">{t.footerTagline}</p>
          </div>
          <div className="space-y-4 text-sm text-orange-100/70">
            <p>
              <span className="text-amber-200/90">{t.footerWebLabel}:</span>{" "}
              <a
                className="underline decoration-amber-600/80 hover:text-amber-100"
                href={WEBSITE_URL}
                target="_blank"
                rel="noreferrer"
              >
                www.kartatun.com
              </a>
            </p>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="text-amber-200/90">{t.footerSocialLabel}:</span>
              <span className="font-semibold text-amber-100/90">{t.footerHandle}</span>
              <SocialLinks
                labels={{
                  facebook: t.socialAriaFacebook,
                  instagram: t.socialAriaInstagram,
                  youtube: t.socialAriaYoutube
                }}
              />
            </div>
          </div>
        </div>
        <p className="mx-auto mt-10 max-w-6xl text-center text-xs text-orange-200/45">{t.footerDisclaimer}</p>
      </footer>

      <a
        href={whatsappHref}
        className="whatsapp-float shimmer-cta relative overflow-hidden"
        target="_blank"
        rel="noreferrer"
        aria-label={t.ariaOrderWhatsApp}
      >
        {t.floatWhatsApp}
      </a>
    </div>
  );
};

export default App;
