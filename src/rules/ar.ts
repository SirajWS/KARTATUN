import type { RuleBlock } from "./types";

/** Arabic rules — source content provided for KARTATUN / SOU9. */
export const arabicRuleBlocks: RuleBlock[] = [
  { type: "h1", text: "🎮 قواعد لعبة SOU9 – لعبة السوق التونسية" },
  { type: "h2", text: "🧩 فكرة اللعبة" },
  {
    type: "p",
    text: "SOU9 هي لعبة كروت تعتمد على:"
  },
  {
    type: "ul",
    items: ["🪙 المزايدة (Auction)", "🎭 الخداع (Bluff)", "⚡ الكروت الخاصة (Power Cards)"]
  },
  {
    type: "p",
    text: "🎯 الهدف: جمع أكبر عدد من النقاط عبر الفوز بالحيوانات والتحكم في السوق."
  },
  { type: "divider" },
  { type: "h2", text: "👥 عدد اللاعبين" },
  {
    type: "ul",
    items: ["من **2 إلى 6 لاعبين**"]
  },
  {
    type: "p",
    text: "⏱ مدة اللعب:"
  },
  {
    type: "ul",
    items: ["حوالي **15 – 25 دقيقة**"]
  },
  { type: "divider" },
  { type: "h2", text: "🃏 مكونات اللعبة" },
  {
    type: "p",
    text: "اللعبة تحتوي على:"
  },
  {
    type: "ul",
    items: [
      "🐪 **كروت الحيوانات (45)** — قيم مختلفة من ضعيف إلى قوي",
      "💰 **كروت الفلوس (45)** — (10 / 20 / 50 / 100 / 200)",
      "⚡ **كروت خاصة (20)** مثل: Trap، Double، Steal، Cancel، Fake، Secret"
    ]
  },
  {
    type: "ul",
    items: [
      "Trap (فخ)",
      "Double (مضاعفة)",
      "Steal (سرقة)",
      "Cancel (إلغاء)",
      "Fake (خدعة)",
      "Secret (مزايدة مخفية)"
    ]
  },
  { type: "divider" },
  { type: "h2", text: "▶️ بداية اللعبة" },
  {
    type: "p",
    text: "كل لاعب يحصل على:"
  },
  {
    type: "ul",
    items: ["🎴 **7 كروت فلوس**", "⚡ **كرت خاص واحد**"]
  },
  { type: "divider" },
  { type: "h2", text: "🔄 طريقة اللعب (كل جولة)" },
  { type: "h3", text: "1️⃣ كشف الحيوان" },
  {
    type: "p",
    text: "يتم كشف كرت حيوان جديد في وسط الطاولة."
  },
  { type: "h3", text: "2️⃣ المزايدة (سرّية)" },
  {
    type: "p",
    text: "كل لاعب يضع كروت فلوس مقلوبة. يمكن إضافة:"
  },
  {
    type: "ul",
    items: ["Trap 😈", "Double 💰", "Fake 🎭"]
  },
  { type: "h3", text: "3️⃣ الكشف" },
  {
    type: "p",
    text: "كل اللاعبين يكشفون كروتهم في نفس الوقت."
  },
  { type: "h3", text: "4️⃣ تفعيل الكروت الخاصة ⚡" },
  {
    type: "p",
    text: "يتم التفعيل بالترتيب:"
  },
  {
    type: "ol",
    items: ["🛑 Cancel", "😈 Trap", "💰 Double", "باقي التأثيرات"]
  },
  { type: "h3", text: "5️⃣ تحديد الفائز 🏆" },
  {
    type: "p",
    text: "أعلى قيمة فلوس = يفوز بالحيوان."
  },
  { type: "h3", text: "6️⃣ نهاية الجولة" },
  {
    type: "ul",
    items: [
      "الكروت المستعملة → يتم التخلص منها",
      "كل لاعب يسحب كرت فلوس جديد",
      "(إذا خسر 3 مرات متتالية → يسحب 2 🔥)"
    ]
  },
  { type: "divider" },
  { type: "h2", text: "⚡ الكروت الخاصة" },
  { type: "h3", text: "😈 Trap (فخ)" },
  {
    type: "p",
    text: "إذا ربحت: تخسر الحيوان أو تقل قيمته."
  },
  { type: "h3", text: "💰 Double (مضاعفة)" },
  {
    type: "p",
    text: "تضاعف قيمة الفلوس."
  },
  { type: "h3", text: "🐍 Steal (سرقة)" },
  {
    type: "p",
    text: "تسرق حيوانًا من لاعب آخر."
  },
  { type: "h3", text: "🛑 Cancel (إلغاء)" },
  {
    type: "p",
    text: "تلغي كرتًا خاصًا لخصم."
  },
  { type: "h3", text: "🎭 Fake (خدعة)" },
  {
    type: "p",
    text: "كرت بلا قيمة (0) — يُستخدم للخداع."
  },
  { type: "h3", text: "🕵️ Secret (مزايدة مخفية)" },
  {
    type: "p",
    text: "ترى مزايدة لاعب قبل الكشف."
  },
  { type: "divider" },
  { type: "h2", text: "🎯 نظام النقاط" },
  {
    type: "p",
    text: "كل حيوان = نقاط حسب قيمته."
  },
  { type: "h3", text: "🎁 Bonus" },
  {
    type: "ul",
    items: [
      "2 نفس الحيوان → **+100**",
      "3 نفس الحيوان → **+300**",
      "4 نفس الحيوان → **+700**"
    ]
  },
  { type: "divider" },
  { type: "h2", text: "🏁 نهاية اللعبة" },
  {
    type: "p",
    text: "تنتهي اللعبة عند انتهاء الكروت أو بعد عدد جولات محدد."
  },
  {
    type: "p",
    text: "🏆 الفائز: اللاعب الذي يملك أعلى مجموع نقاط."
  },
  { type: "divider" },
  { type: "h2", text: "🎮 أنماط اللعب" },
  { type: "h3", text: "🟢 Classic Mode" },
  {
    type: "p",
    text: "بدون كروت خاصة."
  },
  { type: "h3", text: "🔥 Chaos Mode" },
  {
    type: "p",
    text: "كل الكروت مفعلة."
  },
  { type: "divider" },
  { type: "h2", text: "🧠 نصيحة للفوز" },
  {
    type: "ul",
    items: [
      "لا تلعب دائمًا بأعلى فلوس",
      "استعمل الخداع بذكاء",
      "راقب خصومك جيدًا"
    ]
  },
  { type: "divider" },
  {
    type: "p",
    text: "👉 **اربح السوق قبل غيرك... والخداع هو الطريق للفوز!**"
  }
];
