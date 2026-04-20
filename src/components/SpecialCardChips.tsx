import type { SpecialCard } from "../types";

interface SpecialCardChipsProps {
  cards: SpecialCard[];
  selected: SpecialCard[];
  disabled?: boolean;
  onToggle: (card: SpecialCard) => void;
}

export const SpecialCardChips = ({
  cards,
  selected,
  disabled = false,
  onToggle
}: SpecialCardChipsProps) => {
  return (
    <div className="flex flex-wrap gap-2">
      {cards.map((card) => {
        const active = selected.includes(card);
        return (
          <button
            key={card}
            type="button"
            disabled={disabled}
            onClick={() => onToggle(card)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
              active
                ? "border-amber-200 bg-amber-300 text-black"
                : "border-amber-300/50 text-amber-100 hover:bg-white/10"
            } ${disabled ? "cursor-not-allowed opacity-50" : ""}`}
          >
            {card}
          </button>
        );
      })}
    </div>
  );
};

