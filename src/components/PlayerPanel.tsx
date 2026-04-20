import type { PlayerState } from "../types";

interface PlayerPanelProps {
  player: PlayerState;
}

export const PlayerPanel = ({ player }: PlayerPanelProps) => {
  return (
    <article className="sou9-gold-card rounded-3xl p-4">
      <h4 className="text-lg font-bold text-amber-100">{player.name}</h4>
      <div className="mt-3 grid grid-cols-3 gap-2 text-sm">
        <div className="rounded-xl bg-black/25 p-2">
          <p className="text-xs text-orange-100/70">Coins</p>
          <p className="font-semibold text-amber-200">{player.coins}</p>
        </div>
        <div className="rounded-xl bg-black/25 p-2">
          <p className="text-xs text-orange-100/70">Bid</p>
          <p className="font-semibold text-amber-200">{player.bid}</p>
        </div>
        <div className="rounded-xl bg-black/25 p-2">
          <p className="text-xs text-orange-100/70">Score</p>
          <p className="font-semibold text-amber-200">{player.score}</p>
        </div>
      </div>
    </article>
  );
};

