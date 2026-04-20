import type { Mode } from "../types";

interface ModeSwitchProps {
  mode: Mode;
  onModeChange: (mode: Mode) => void;
}

export const ModeSwitch = ({ mode, onModeChange }: ModeSwitchProps) => {
  return (
    <div className="inline-flex rounded-full border border-amber-300/50 bg-black/20 p-1 text-sm">
      {(["Classic", "Chaos"] as const).map((item) => (
        <button
          key={item}
          type="button"
          onClick={() => onModeChange(item)}
          className={`rounded-full px-4 py-1.5 transition ${
            mode === item ? "bg-amber-400 text-black" : "text-amber-100 hover:bg-white/10"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

