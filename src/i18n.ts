/**
 * Bilingual copy for KARTATUN landing (Arabic + French).
 */
export type Locale = "ar" | "fr";

export type Messages = {
  metaDescription: string;
  documentTitle: string;
  navProduct: string;
  navDetails: string;
  navRules: string;
  navOrder: string;
  langSwitchFr: string;
  langSwitchAr: string;
  heroKicker: string;
  heroTitle: string;
  heroBody: string;
  ctaWhatsApp: string;
  ctaDiscover: string;
  statCards: string;
  statPlayers: string;
  statTime: string;
  productTitle: string;
  productBody: string;
  feature1Title: string;
  feature1Body: string;
  feature2Title: string;
  feature2Body: string;
  detail1Title: string;
  detail1Body: string;
  detail2Title: string;
  detail2Body: string;
  detail3Title: string;
  detail3Body: string;
  footerTagline: string;
  footerWebLabel: string;
  footerSocialLabel: string;
  footerHandle: string;
  footerDisclaimer: string;
  floatWhatsApp: string;
  ariaOrderWhatsApp: string;
  waMessage: string;
  socialAriaFacebook: string;
  socialAriaInstagram: string;
  socialAriaYoutube: string;
};

export const messages: Record<Locale, Messages> = {
  ar: {
    metaDescription:
      "KARTATUN — اشترِ لعبة SOU9 التونسية. الطلب حصريًا عبر واتساب.",
    documentTitle: "KARTATUN · SOU9",
    navProduct: "المنتج",
    navDetails: "التفاصيل",
    navRules: "القواعد",
    navOrder: "اطلب",
    langSwitchFr: "Français",
    langSwitchAr: "العربية",
    heroKicker: "شريك رسمي · لعبة ورق تونسية",
    heroTitle: "KARTATUN يوصِل لك SOU9 إلى المنزل",
    heroBody:
      "لعبة ورق سريعة بطابع تونسي: تبادل ذكي، خداع، والفوز بالسوق — مثالية للأمسيات مع العائلة والأصدقاء.",
    ctaWhatsApp: "الطلب عبر واتساب",
    ctaDiscover: "اكتشف اللعبة",
    statCards: "🎴 110 ورقة",
    statPlayers: "👥 2–6 لاعبين",
    statTime: "⏱️ 15–25 دقيقة · 8+",
    productTitle: "تصميم راقٍ",
    productBody:
      "كل بطاقة تحكي إحساس السوق: إطارات ذهبية، ألوان صحراوية، والتميمة الفنك — جاهزة لطاولة مليئة بالضحك والمزايدة.",
    feature1Title: "سوق حيّ",
    feature1Body:
      "المزاد والخداع يضفيان الإثارة — من يبقى هادئًا يخطف أفضل الصفقات.",
    feature2Title: "استراتيجية ومتعة",
    feature2Body:
      "سهلة الدخول، عميقة للعودة إليها — مثالية لأمسيات اللعب والمناسبات.",
    detail1Title: "التوصيل والاستلام",
    detail1Body:
      "راسلنا للتوفر، الشحن أو موعد الاستلام — نرد بسرعة.",
    detail2Title: "المجتمع",
    detail2Body: "تابع أخبار SOU9 على @kartatun وعلى www.kartatun.com.",
    detail3Title: "الدعم",
    detail3Body:
      "أسئلة عن الطبعة أو القواعد؟ واتساب هو أسرع طريق إلينا.",
    footerTagline:
      "توزيع SOU9 — لعبة ورق تونسية بحماس السوق ولمسة شرقية.",
    footerWebLabel: "الموقع",
    footerSocialLabel: "تواصل",
    footerHandle: "@kartatun",
    footerDisclaimer:
      "SOU9 علامة تجارية لأصحاب الحقوق. KARTATUN نقطة الطلب لهذه المنطقة.",
    floatWhatsApp: "واتساب",
    ariaOrderWhatsApp: "الطلب — واتساب فقط",
    waMessage: "مرحبًا KARTATUN، أريد طلب لعبة SOU9.",
    socialAriaFacebook: "فيسبوك — @kartatun",
    socialAriaInstagram: "إنستغرام — @kartatun",
    socialAriaYoutube: "يوتيوب — @kartatun"
  },
  fr: {
    metaDescription:
      "KARTATUN — achetez SOU9, le jeu de cartes tunisien. Commande uniquement par WhatsApp.",
    documentTitle: "KARTATUN · SOU9",
    navProduct: "Produit",
    navDetails: "Détails",
    navRules: "Règles",
    navOrder: "Commander",
    langSwitchFr: "Français",
    langSwitchAr: "العربية",
    heroKicker: "Partenaire officiel · Tunisian Card Game",
    heroTitle: "KARTATUN vous livre SOU9 à la maison",
    heroBody:
      "Un jeu de cartes rythmé, aux couleurs de la Tunisie : négocier, bluffer et remporter le souk — parfait pour vos soirées entre proches.",
    ctaWhatsApp: "Commander sur WhatsApp",
    ctaDiscover: "Découvrir le jeu",
    statCards: "🎴 110 cartes",
    statPlayers: "👥 2–6 joueurs",
    statTime: "⏱️ 15–25 min · 8+",
    productTitle: "Le jeu en édition soignée",
    productBody:
      "Chaque visuel raconte l’ambiance du souk : cadres dorés, tons désert et mascotte fennec — prêt pour une table pleine de rires et de surenchères.",
    feature1Title: "Souk en direct",
    feature1Body:
      "Enchères et bluff donnent le tempo — celui qui garde son calme décroche les meilleures affaires.",
    feature2Title: "Stratégie & fun",
    feature2Body:
      "Accessible tout de suite, profond pour les parties suivantes — idéal pour vos game nights.",
    detail1Title: "Livraison & retrait",
    detail1Body:
      "Écrivez-nous pour la dispo, l’expédition ou un créneau de retrait — réponse rapide.",
    detail2Title: "Communauté",
    detail2Body: "Suivez l’actu SOU9 via @kartatun et www.kartatun.com.",
    detail3Title: "Support",
    detail3Body:
      "Questions sur la version ou les règles ? WhatsApp est le canal le plus rapide.",
    footerTagline:
      "Distribution de SOU9 — le jeu tunisien du souk, ambiance orientale.",
    footerWebLabel: "Web",
    footerSocialLabel: "Réseaux",
    footerHandle: "@kartatun",
    footerDisclaimer:
      "SOU9 est une marque déposée de ses titulaires. KARTATUN assure la prise de commande pour cette zone.",
    floatWhatsApp: "WhatsApp",
    ariaOrderWhatsApp: "Commander — WhatsApp uniquement",
    waMessage: "Bonjour KARTATUN, je souhaite commander le jeu SOU9.",
    socialAriaFacebook: "Facebook — @kartatun",
    socialAriaInstagram: "Instagram — @kartatun",
    socialAriaYoutube: "YouTube — @kartatun"
  }
};

export const defaultLocale: Locale = "ar";
