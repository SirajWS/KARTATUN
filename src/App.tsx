import { useEffect, useMemo, useState } from "react";
import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import { SocialLinks } from "./components/SocialLinks";
import { Sou9RulesSection } from "./components/Sou9RulesSection";
import { defaultLocale, messages, type Locale } from "./i18n";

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

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-sm font-semibold transition ${
      isActive ? "bg-amber-300 text-black" : "text-amber-100/90 hover:bg-white/10"
    }`;

  return (
    <div
      className={`sou9-bg min-h-screen text-orange-50 ${locale === "ar" ? "font-arabic" : "font-sans"}`}
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale === "ar" ? "ar" : "fr"}
    >
      <header className="sticky top-0 z-30 border-b border-amber-700/35 bg-[#120805]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-8">
          <a href={WEBSITE_URL} className="flex items-center gap-3">
            <span className="gold-shimmer-text text-xl font-black tracking-[0.12em] sm:text-2xl">KARTATUN</span>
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

            <nav className="flex flex-wrap items-center gap-2">
              <NavLink className={navItemClass} to="/">
                {t.navHome}
              </NavLink>
              <NavLink className={navItemClass} to="/products">
                {t.navProducts}
              </NavLink>
              <NavLink className={navItemClass} to="/about">
                {t.navAbout}
              </NavLink>
              <NavLink className={navItemClass} to="/contact">
                {t.navContact}
              </NavLink>
              <a className="sou9-button px-4 py-2 text-sm" href={whatsappHref} target="_blank" rel="noreferrer">
                {t.navOrderWhatsapp}
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <section className="px-4 pb-16 pt-12 sm:px-8">
                <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
                  <div className="section-pattern sou9-gold-card rounded-[28px] p-8">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-300/90">{t.homeHeroKicker}</p>
                    <h1 className="gold-shimmer-text mt-4 text-4xl font-black leading-tight sm:text-5xl">{t.homeHeroTitle}</h1>
                    <p className="mt-5 text-lg leading-relaxed text-orange-100/85">{t.homeHeroBody}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <NavLink className="sou9-button-secondary px-6" to="/sou9">
                        {t.homeCtaDiscoverSou9}
                      </NavLink>
                      <a className="sou9-button px-6" href={whatsappHref} target="_blank" rel="noreferrer">
                        {t.homeCtaOrder}
                      </a>
                    </div>
                  </div>

                  <div className="kartatun-showcase-frame mx-auto max-w-md px-2">
                    <div className="kartatun-inner-pattern relative overflow-hidden rounded-[22px]">
                      <img src={assets.heroBrandCard} alt="SOU9 card" className="relative z-[1] w-full object-cover" />
                    </div>
                    <img src={assets.logoSou9} alt="SOU9" className="mx-auto mt-6 max-h-16 w-auto object-contain opacity-95" />
                  </div>
                </div>

                <div className="mx-auto mt-10 max-w-6xl">
                  <h2 className="gold-shimmer-text text-3xl font-black">{t.homeProductsTitle}</h2>
                  <div className="mt-6 grid gap-5 md:grid-cols-2">
                    <article className="sou9-gold-card rounded-2xl p-6">
                      <h3 className="text-xl font-bold text-amber-100">{t.homeSou9Title}</h3>
                      <p className="mt-3 text-orange-100/80">{t.homeSou9Body}</p>
                      <NavLink className="sou9-button mt-5 inline-flex px-5 py-2" to="/sou9">
                        {t.homeSou9DetailsButton}
                      </NavLink>
                    </article>
                    <article className="sou9-gold-card rounded-2xl p-6">
                      <h3 className="text-xl font-bold text-amber-100">{t.homeOtherGamesTitle}</h3>
                      <p className="mt-3 text-orange-100/80">{t.homeOtherGamesBody}</p>
                      <span className="mt-5 inline-flex rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">
                        {t.homeComingSoonButton}
                      </span>
                    </article>
                  </div>
                </div>
              </section>
            }
          />

          <Route
            path="/products"
            element={
              <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-6xl section-pattern sou9-gold-card rounded-[28px] p-8 sm:p-10">
                  <h1 className="gold-shimmer-text text-3xl font-black sm:text-4xl">{t.productsPageTitle}</h1>
                  <p className="mt-3 text-orange-100/85">{t.productsPageIntro}</p>
                  <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <article className="rounded-2xl border border-amber-600/35 bg-black/25 p-5">
                      <h3 className="text-xl font-bold text-amber-100">{t.productsSou9Title}</h3>
                      <p className="mt-2 text-sm text-orange-100/80">{t.productsSou9Body}</p>
                      <NavLink to="/sou9" className="sou9-button mt-5 inline-flex px-4 py-2 text-sm">
                        {t.productsSou9Button}
                      </NavLink>
                    </article>
                    <article className="rounded-2xl border border-amber-600/35 bg-black/25 p-5">
                      <h3 className="text-xl font-bold text-amber-100">{t.productsRamiTitle}</h3>
                      <p className="mt-2 text-sm text-orange-100/80">{t.productsRamiBody}</p>
                      <span className="mt-5 inline-flex rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">
                        {t.comingSoon}
                      </span>
                    </article>
                    <article className="rounded-2xl border border-amber-600/35 bg-black/25 p-5">
                      <h3 className="text-xl font-bold text-amber-100">{t.productsChkobaTitle}</h3>
                      <p className="mt-2 text-sm text-orange-100/80">{t.productsChkobaBody}</p>
                      <span className="mt-5 inline-flex rounded-full border border-amber-400/60 bg-amber-500/20 px-3 py-1 text-xs font-semibold text-amber-200">
                        {t.comingSoon}
                      </span>
                    </article>
                  </div>
                </div>
              </section>
            }
          />

          <Route
            path="/sou9"
            element={
              <>
                <section className="px-4 pb-12 pt-12 sm:px-8">
                  <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_1.1fr]">
                    <div className="kartatun-showcase-frame mx-auto max-w-xs">
                      <div className="kartatun-inner-pattern overflow-hidden rounded-[22px]">
                        <img src={assets.productSample} alt="SOU9 sample card" className="w-full object-cover" />
                      </div>
                    </div>
                    <div className="section-pattern sou9-gold-card rounded-[28px] p-8">
                      <h1 className="gold-shimmer-text text-3xl font-black sm:text-4xl">{t.sou9PageTitle}</h1>
                      <p className="mt-4 text-orange-100/85">{t.sou9PageBody}</p>
                      <ul className="mt-6 grid gap-3 text-sm text-orange-100/85 sm:grid-cols-3">
                        <li className="rounded-2xl bg-black/25 px-4 py-3">{t.sou9StatPlayers}</li>
                        <li className="rounded-2xl bg-black/25 px-4 py-3">{t.sou9StatDuration}</li>
                        <li className="rounded-2xl bg-black/25 px-4 py-3">{t.sou9StatCards}</li>
                      </ul>
                      <a className="sou9-button mt-6 inline-flex px-6 py-2" href={whatsappHref} target="_blank" rel="noreferrer">
                        {t.sou9OrderButton}
                      </a>
                    </div>
                  </div>
                </section>

                <Sou9RulesSection locale={locale} />
              </>
            }
          />

          <Route
            path="/about"
            element={
              <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-4xl section-pattern sou9-gold-card rounded-[28px] p-8 sm:p-10">
                  <h1 className="gold-shimmer-text text-3xl font-black sm:text-4xl">{t.aboutPageTitle}</h1>
                  <p className="mt-4 leading-relaxed text-orange-100/85">{t.aboutPageBody}</p>
                </div>
              </section>
            }
          />

          <Route
            path="/contact"
            element={
              <section className="px-4 py-12 sm:px-8">
                <div className="mx-auto max-w-4xl section-pattern sou9-gold-card rounded-[28px] p-8 sm:p-10">
                  <h1 className="gold-shimmer-text text-3xl font-black sm:text-4xl">{t.contactPageTitle}</h1>
                  <p className="mt-4 text-orange-100/85">{t.contactPageBody}</p>
                  <p className="mt-2 text-sm text-amber-200/80">{t.contactWhatsappOnly}</p>
                  <a className="sou9-button mt-6 inline-flex px-6 py-2" href={whatsappHref} target="_blank" rel="noreferrer">
                    {t.navOrderWhatsapp}
                  </a>

                  <div className="mt-8">
                    <p className="mb-3 text-sm text-orange-100/80">{t.contactFollowUs}</p>
                    <SocialLinks
                      labels={{
                        facebook: t.socialAriaFacebook,
                        instagram: t.socialAriaInstagram,
                        youtube: t.socialAriaYoutube
                      }}
                    />
                  </div>
                </div>
              </section>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className="border-t border-amber-800/40 bg-[#0c0604]/95 px-4 py-12 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="gold-shimmer-text text-lg font-black tracking-[0.15em]">KARTATUN</p>
            <p className="mt-2 max-w-sm text-sm text-orange-100/65">{t.footerTagline}</p>
          </div>
          <div className="space-y-4 text-sm text-orange-100/70">
            <p>
              <span className="text-amber-200/90">{t.footerWebLabel}:</span>{" "}
              <a className="underline decoration-amber-600/80 hover:text-amber-100" href={WEBSITE_URL} target="_blank" rel="noreferrer">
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
