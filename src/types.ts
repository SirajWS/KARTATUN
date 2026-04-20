export type SpecialCard = "Trap" | "Double" | "Steal" | "Cancel" | "Fake Bid" | "Secret Bid";

export type Mode = "Classic" | "Chaos";

export interface AnimalCard {
  id: string;
  name: string;
  baseValue: number;
}

export interface PlayerState {
  id: string;
  name: string;
  coins: number;
  bid: number;
  score: number;
  hand: SpecialCard[];
  collection: AnimalCard[];
}

export interface GameState {
  mode: Mode;
  players: PlayerState[];
  activeAnimal: AnimalCard;
  phase: "idle" | "bidding" | "resolved";
  log: string[];
}
