import type { AnimalCard, GameState, PlayerState } from "./types";

export const animalDeck: AnimalCard[] = [
  { id: "fennek", name: "Fennek", baseValue: 80 },
  { id: "camel", name: "Camel", baseValue: 65 },
  { id: "falcon", name: "Falcon", baseValue: 90 },
  { id: "oryx", name: "Oryx", baseValue: 70 }
];

const createPlayer = (id: string, name: string): PlayerState => ({
  id,
  name,
  coins: 300,
  bid: 0,
  score: 0,
  hand: ["Trap", "Double", "Cancel", "Secret Bid", "Steal", "Fake Bid"],
  collection: []
});

export const createInitialGameState = (): GameState => ({
  mode: "Chaos",
  players: [createPlayer("p1", "You"), createPlayer("p2", "AI Merchant")],
  activeAnimal: animalDeck[0],
  phase: "bidding",
  log: ["New auction started for Fennek."]
});
