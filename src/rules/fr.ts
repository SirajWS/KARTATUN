import type { RuleBlock } from "./types";

/** French translation of SOU9 rules (aligned with Arabic structure). */
export const frenchRuleBlocks: RuleBlock[] = [
  { type: "h1", text: "🎮 Règles de SOU9 — le souk tunisien" },
  { type: "h2", text: "🧩 Concept" },
  {
    type: "p",
    text: "SOU9 est un jeu de cartes qui repose sur :"
  },
  {
    type: "ul",
    items: ["🪙 Les enchères (auction)", "🎭 Le bluff", "⚡ Les cartes spéciales (Power Cards)"]
  },
  {
    type: "p",
    text: "🎯 Objectif : marquer un maximum de points en remportant les animaux et en dominant le marché."
  },
  { type: "divider" },
  { type: "h2", text: "👥 Joueurs" },
  {
    type: "ul",
    items: ["De **2 à 6 joueurs**"]
  },
  {
    type: "p",
    text: "⏱ Durée d’une partie :"
  },
  {
    type: "ul",
    items: ["Environ **15 à 25 minutes**"]
  },
  { type: "divider" },
  { type: "h2", text: "🃏 Contenu de la boîte" },
  {
    type: "p",
    text: "Le jeu comprend :"
  },
  {
    type: "ul",
    items: [
      "🐪 **Cartes Animaux (45)** — valeurs du plus faible au plus fort",
      "💰 **Cartes Argent (45)** — (10 / 20 / 50 / 100 / 200)",
      "⚡ **Cartes spéciales (20)** — par ex. Trap, Double, Steal, Cancel, Fake, Secret"
    ]
  },
  {
    type: "ul",
    items: [
      "Trap (piège)",
      "Double",
      "Steal (vol)",
      "Cancel (annulation)",
      "Fake (feinte)",
      "Secret (enchère secrète)"
    ]
  },
  { type: "divider" },
  { type: "h2", text: "▶️ Début de partie" },
  {
    type: "p",
    text: "Chaque joueur reçoit :"
  },
  {
    type: "ul",
    items: ["🎴 **7 cartes Argent**", "⚡ **1 carte spéciale**"]
  },
  { type: "divider" },
  { type: "h2", text: "🔄 Déroulé d’un tour" },
  { type: "h3", text: "1️⃣ Révéler l’animal" },
  {
    type: "p",
    text: "Une nouvelle carte Animal est révélée au centre de la table."
  },
  { type: "h3", text: "2️⃣ Enchères (secrètes)" },
  {
    type: "p",
    text: "Chaque joueur pose des cartes Argent face cachée. Possibilité d’ajouter :"
  },
  {
    type: "ul",
    items: ["Trap 😈", "Double 💰", "Fake 🎭"]
  },
  { type: "h3", text: "3️⃣ Révélation" },
  {
    type: "p",
    text: "Tous les joueurs révèlent leurs cartes en même temps."
  },
  { type: "h3", text: "4️⃣ Activation des cartes spéciales ⚡" },
  {
    type: "p",
    text: "Ordre d’activation :"
  },
  {
    type: "ol",
    items: ["🛑 Cancel", "😈 Trap", "💰 Double", "Les autres effets"]
  },
  { type: "h3", text: "5️⃣ Déterminer le gagnant 🏆" },
  {
    type: "p",
    text: "La mise la plus élevée remporte l’animal."
  },
  { type: "h3", text: "6️⃣ Fin du tour" },
  {
    type: "ul",
    items: [
      "Les cartes utilisées sont défaussées",
      "Chaque joueur pioche une nouvelle carte Argent",
      "(Si vous perdez **3 fois de suite**, vous piochez **2** cartes 🔥)"
    ]
  },
  { type: "divider" },
  { type: "h2", text: "⚡ Cartes spéciales" },
  { type: "h3", text: "😈 Trap (piège)" },
  {
    type: "p",
    text: "Si vous gagnez : vous perdez l’animal ou sa valeur diminue."
  },
  { type: "h3", text: "💰 Double" },
  {
    type: "p",
    text: "Double la valeur de votre mise."
  },
  { type: "h3", text: "🐍 Steal (vol)" },
  {
    type: "p",
    text: "Vole un animal à un autre joueur."
  },
  { type: "h3", text: "🛑 Cancel" },
  {
    type: "p",
    text: "Annule une carte spéciale adverse."
  },
  { type: "h3", text: "🎭 Fake (feinte)" },
  {
    type: "p",
    text: "Carte sans valeur (0) — utilisée pour bluffer."
  },
  { type: "h3", text: "🕵️ Secret (enchère secrète)" },
  {
    type: "p",
    text: "Vous voyez l’enchère d’un joueur avant la révélation."
  },
  { type: "divider" },
  { type: "h2", text: "🎯 Points" },
  {
    type: "p",
    text: "Chaque animal rapporte des points selon sa valeur."
  },
  { type: "h3", text: "🎁 Bonus" },
  {
    type: "ul",
    items: [
      "2 fois le même animal → **+100**",
      "3 fois le même animal → **+300**",
      "4 fois le même animal → **+700**"
    ]
  },
  { type: "divider" },
  { type: "h2", text: "🏁 Fin de partie" },
  {
    type: "p",
    text: "La partie se termine quand les cartes sont épuisées ou après un nombre de tours défini."
  },
  {
    type: "p",
    text: "🏆 Vainqueur : le joueur avec le total de points le plus élevé."
  },
  { type: "divider" },
  { type: "h2", text: "🎮 Modes de jeu" },
  { type: "h3", text: "🟢 Classic Mode" },
  {
    type: "p",
    text: "Sans cartes spéciales."
  },
  { type: "h3", text: "🔥 Chaos Mode" },
  {
    type: "p",
    text: "Toutes les cartes spéciales sont actives."
  },
  { type: "divider" },
  { type: "h2", text: "🧠 Conseils pour gagner" },
  {
    type: "ul",
    items: [
      "Ne misez pas toujours au maximum",
      "Utilisez le bluff avec intelligence",
      "Observez bien vos adversaires"
    ]
  },
  { type: "divider" },
  {
    type: "p",
    text: "👉 **Gagnez le souk avant les autres… le bluff est la voie de la victoire !**"
  }
];
