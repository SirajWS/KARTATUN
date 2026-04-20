/**
 * Bilingual copy for KARTATUN website (Arabic + French).
 */
export type Locale = "ar" | "fr";

export type Messages = {
  metaDescription: string;
  documentTitle: string;
  navHome: string;
  navProducts: string;
  navAbout: string;
  navContact: string;
  navOrderWhatsapp: string;
  langSwitchFr: string;
  langSwitchAr: string;
  homeHeroKicker: string;
  homeHeroTitle: string;
  homeHeroBody: string;
  homeCtaDiscoverSou9: string;
  homeCtaOrder: string;
  homeProductsTitle: string;
  homeSou9Title: string;
  homeSou9Body: string;
  homeSou9DetailsButton: string;
  homeOtherGamesTitle: string;
  homeOtherGamesBody: string;
  homeComingSoonButton: string;
  productsPageTitle: string;
  productsPageIntro: string;
  productsSou9Title: string;
  productsSou9Body: string;
  productsSou9Button: string;
  productsRamiTitle: string;
  productsRamiBody: string;
  productsChkobaTitle: string;
  productsChkobaBody: string;
  comingSoon: string;
  sou9PageTitle: string;
  sou9PageBody: string;
  sou9StatPlayers: string;
  sou9StatDuration: string;
  sou9StatCards: string;
  sou9OrderButton: string;
  sou9RulesNavLabel: string;
  aboutPageTitle: string;
  aboutPageBody: string;
  contactPageTitle: string;
  contactPageBody: string;
  contactWhatsappOnly: string;
  contactFollowUs: string;
  gameRamiTitle: string;
  gameChkobaTitle: string;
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
      "KARTATUN — شركة تونسية لألعاب الورق. الطلب حصريًا عبر واتساب.",
    documentTitle: "KARTATUN · SOU9",
    navHome: "الرئيسية",
    navProducts: "المنتجات",
    navAbout: "عن كارتاتون",
    navContact: "تواصل",
    navOrderWhatsapp: "اطلب عبر واتساب",
    langSwitchFr: "Français",
    langSwitchAr: "العربية",
    homeHeroKicker: "KARTATUN · ألعاب ورق تونسية",
    homeHeroTitle: "نبني علامة تونسية قوية لألعاب الورق",
    homeHeroBody:
      "SOU9 هو منتجنا الرئيسي اليوم، ومعه نطوّر مجموعة ألعاب حديثة وتقليدية بجودة عالية وهوية تونسية.",
    homeCtaDiscoverSou9: "اكتشف SOU9",
    homeCtaOrder: "اطلب عبر واتساب",
    homeProductsTitle: "منتجاتنا",
    homeSou9Title: "SOU9 — اللعبة الرئيسية ⭐",
    homeSou9Body:
      "لعبة ورق تونسية تعتمد على المزايدة والخداع والكروت الخاصة. سريعة، ممتعة، ومليئة بالتحدي.",
    homeSou9DetailsButton: "تفاصيل اللعبة",
    homeOtherGamesTitle: "ألعاب أخرى",
    homeOtherGamesBody: "الرمي + الشكبة — قريبًا ضمن سلسلة KARTATUN.",
    homeComingSoonButton: "قريبًا",
    productsPageTitle: "جميع الألعاب",
    productsPageIntro: "منتجات كارتاتون الحالية والمستقبلية.",
    productsSou9Title: "SOU9",
    productsSou9Body: "اللعبة المتوفرة الآن — مزايدة، خداع، وكروت خاصة.",
    productsSou9Button: "تفاصيل",
    productsRamiTitle: "الرَّمِي (Coming Soon)",
    productsRamiBody: "لعبة معروفة تعتمد على الذكاء وترتيب الأوراق.",
    productsChkobaTitle: "الشَّكْبَة (Coming Soon)",
    productsChkobaBody: "لعبة تونسية تقليدية تعتمد على الحساب والتركيز.",
    comingSoon: "قريبًا / Coming Soon",
    sou9PageTitle: "SOU9 — لعبة السوق",
    sou9PageBody: "لعبة ورق تونسية تعتمد على المزايدة والخداع.",
    sou9StatPlayers: "👥 2–6 لاعبين",
    sou9StatDuration: "⏱️ 15–25 دقيقة",
    sou9StatCards: "🎴 110 كرت",
    sou9OrderButton: "اطلب SOU9 عبر واتساب",
    sou9RulesNavLabel: "قواعد اللعبة",
    aboutPageTitle: "عن كارتاتون",
    aboutPageBody:
      "كارتاتون هي شركة تونسية ناشئة متخصصة في تصميم وتطوير ألعاب الورق العصرية والمستوحاة من الثقافة التونسية. نهدف إلى تقديم ألعاب ممتعة، ذكية، وسهلة التعلم، تجمع بين الترفيه والتفكير الاستراتيجي.",
    contactPageTitle: "تواصل معنا",
    contactPageBody: "للطلب والاستفسار، تواصل معنا مباشرة عبر واتساب.",
    contactWhatsappOnly: "الطلب متاح عبر واتساب فقط.",
    contactFollowUs: "تابعنا على المنصات الاجتماعية:",
    gameRamiTitle: "الرَّمِي (Rami)",
    gameChkobaTitle: "الشَّكْبَة (Chkoba)",
    footerTagline: "شركة تونسية تبني عالم ألعاب ورق حديثة وتقليدية.",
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
      "KARTATUN — marque tunisienne de jeux de cartes. Commande uniquement par WhatsApp.",
    documentTitle: "KARTATUN · SOU9",
    navHome: "Accueil",
    navProducts: "Produits",
    navAbout: "À propos",
    navContact: "Contact",
    navOrderWhatsapp: "Commander sur WhatsApp",
    langSwitchFr: "Français",
    langSwitchAr: "العربية",
    homeHeroKicker: "KARTATUN · Jeux de cartes tunisiens",
    homeHeroTitle: "Une vraie marque tunisienne de jeux de cartes",
    homeHeroBody:
      "SOU9 est notre produit principal, et nous construisons une gamme de jeux modernes et traditionnels avec une identité tunisienne.",
    homeCtaDiscoverSou9: "Découvrir SOU9",
    homeCtaOrder: "Commander sur WhatsApp",
    homeProductsTitle: "Nos produits",
    homeSou9Title: "SOU9 — produit principal ⭐",
    homeSou9Body:
      "Jeu de cartes tunisien basé sur l'enchère, le bluff et des cartes spéciales.",
    homeSou9DetailsButton: "Détails du jeu",
    homeOtherGamesTitle: "Autres jeux",
    homeOtherGamesBody: "Rami + Chkoba — bientôt dans la gamme KARTATUN.",
    homeComingSoonButton: "Bientôt",
    productsPageTitle: "Tous les jeux",
    productsPageIntro: "Les produits actuels et futurs de KARTATUN.",
    productsSou9Title: "SOU9",
    productsSou9Body: "Le jeu disponible maintenant : enchère, bluff et cartes spéciales.",
    productsSou9Button: "Détails",
    productsRamiTitle: "Rami (Coming Soon)",
    productsRamiBody: "Jeu populaire basé sur l'intelligence et les combinaisons.",
    productsChkobaTitle: "Chkoba (Coming Soon)",
    productsChkobaBody: "Jeu traditionnel tunisien basé sur le calcul et la concentration.",
    comingSoon: "Bientôt / Coming Soon",
    sou9PageTitle: "SOU9 — Jeu du Souk",
    sou9PageBody: "Jeu de cartes tunisien basé sur l'enchère et le bluff.",
    sou9StatPlayers: "👥 2–6 joueurs",
    sou9StatDuration: "⏱️ 15–25 min",
    sou9StatCards: "🎴 110 cartes",
    sou9OrderButton: "Commander SOU9 sur WhatsApp",
    sou9RulesNavLabel: "Règles du jeu",
    aboutPageTitle: "À propos de KARTATUN",
    aboutPageBody:
      "KARTATUN est une startup tunisienne spécialisée dans la conception et le développement de jeux de cartes modernes inspirés de la culture tunisienne. Notre objectif est de proposer des jeux fun, intelligents et faciles à apprendre, qui combinent divertissement et réflexion stratégique.",
    contactPageTitle: "Contact",
    contactPageBody: "Pour commander ou poser une question, contactez-nous directement sur WhatsApp.",
    contactWhatsappOnly: "Commande disponible uniquement via WhatsApp.",
    contactFollowUs: "Suivez-nous sur les réseaux :",
    gameRamiTitle: "Rami (الرَّمِي)",
    gameChkobaTitle: "Chkoba (الشَّكْبَة)",
    footerTagline: "Une marque tunisienne dédiée aux jeux de cartes modernes et traditionnels.",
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
