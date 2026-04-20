import { animalDeck } from "./gameData";
import type { AnimalCard, GameState, PlayerState, SpecialCard } from "./types";

const BID_OPTIONS = [10, 20, 50, 100, 200];

const pickNextAnimal = (currentId: string): AnimalCard => {
  const options = animalDeck.filter((animal) => animal.id !== currentId);
  return options[Math.floor(Math.random() * options.length)] ?? animalDeck[0];
};

const applySpecialCards = (
  baseBids: Record<string, number>,
  selectedCards: Record<string, SpecialCard[]>
): Record<string, number> => {
  const adjusted = { ...baseBids };
  const playerIds = Object.keys(baseBids);

  // Priority order requested by game rules.
  const priority: SpecialCard[] = ["Cancel", "Trap", "Double", "Steal", "Fake Bid", "Secret Bid"];

  priority.forEach((card) => {
    playerIds.forEach((playerId) => {
      const enemyId = playerIds.find((id) => id !== playerId);
      if (!enemyId) return;
      const hasCard = selectedCards[playerId]?.includes(card);
      if (!hasCard) return;

      if (card === "Cancel") adjusted[enemyId] = 0;
      if (card === "Trap") adjusted[enemyId] = Math.max(0, adjusted[enemyId] - 30);
      if (card === "Double") adjusted[playerId] *= 2;
      if (card === "Steal") adjusted[playerId] += 20;
      if (card === "Fake Bid") adjusted[playerId] += 10;
      if (card === "Secret Bid") adjusted[playerId] += 15;
    });
  });

  return adjusted;
};

const updateScoreWithBonus = (player: PlayerState, wonAnimal: AnimalCard): PlayerState => {
  const nextCollection = [...player.collection, wonAnimal];
  const sameAnimalCount = nextCollection.filter((animal) => animal.id === wonAnimal.id).length;
  const bonus = sameAnimalCount >= 2 ? 20 : 0;

  return {
    ...player,
    collection: nextCollection,
    score: player.score + wonAnimal.baseValue + bonus
  };
};

export const runAuctionRound = (
  game: GameState,
  playerBid: number,
  selectedCards: Record<string, SpecialCard[]>
): GameState => {
  const safeBid = BID_OPTIONS.includes(playerBid) ? playerBid : 10;
  const aiBid = BID_OPTIONS[Math.floor(Math.random() * BID_OPTIONS.length)];

  const baseBids: Record<string, number> = {
    [game.players[0].id]: safeBid,
    [game.players[1].id]: aiBid
  };

  const finalBids =
    game.mode === "Chaos" ? applySpecialCards(baseBids, selectedCards) : { ...baseBids };

  const [human, ai] = game.players;
  const humanFinal = finalBids[human.id];
  const aiFinal = finalBids[ai.id];
  const winnerId = humanFinal >= aiFinal ? human.id : ai.id;

  const updatedPlayers = game.players.map((player) => {
    const spent = baseBids[player.id] ?? 0;
    const nextCoins = Math.max(0, player.coins - spent);
    const basePlayer = { ...player, bid: finalBids[player.id] ?? 0, coins: nextCoins };

    if (player.id === winnerId) {
      return updateScoreWithBonus(basePlayer, game.activeAnimal);
    }
    return basePlayer;
  });

  return {
    ...game,
    players: updatedPlayers,
    activeAnimal: pickNextAnimal(game.activeAnimal.id),
    phase: "resolved",
    log: [
      `${human.name} bid ${baseBids[human.id]} (${humanFinal} after effects).`,
      `${ai.name} bid ${baseBids[ai.id]} (${aiFinal} after effects).`,
      `${updatedPlayers.find((player) => player.id === winnerId)?.name} won ${game.activeAnimal.name}.`,
      ...game.log
    ].slice(0, 8)
  };
};

export const startNewRound = (game: GameState): GameState => ({
  ...game,
  phase: "bidding",
  players: game.players.map((player) => ({ ...player, bid: 0 }))
});

