import type { AnimalCard } from "../types";

interface AnimalCardViewProps {
  animal: AnimalCard;
  boxImageUrl: string;
}

export const AnimalCardView = ({ animal, boxImageUrl }: AnimalCardViewProps) => {
  return (
    <article className="sou9-gold-card relative overflow-hidden rounded-3xl p-4 sm:p-6">
      {/* Decorative fennek mark kept subtle in every major card block. */}
      <span className="fennek-decoration absolute -top-4 -right-3" aria-hidden />
      <p className="text-xs uppercase tracking-[0.3em] text-amber-200/80">Current Animal</p>
      <h3 className="gold-shimmer-text mt-2 text-2xl font-black">{animal.name}</h3>
      <p className="mt-2 text-sm text-orange-100/80">Base value: {animal.baseValue} pts</p>

      <div className="mt-4 overflow-hidden rounded-2xl border border-amber-400/40">
        <img src={boxImageUrl} alt="SOU9 box art" className="h-40 w-full object-cover sm:h-52" />
      </div>
    </article>
  );
};

