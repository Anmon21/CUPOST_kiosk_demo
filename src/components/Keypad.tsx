"use client";

import { useKiosk } from "@/lib/store";
import { IconBackspace } from "./Icons";

interface Props {
  onDigit: (d: string) => void;
  onBack: () => void;
  onClear: () => void;
  variant?: "light" | "dark";
  disabled?: boolean;
  keyHeight?: number;
}

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

/** Big numeric keypad — keys are ≥130 px tall so they work with gloves. */
export default function Keypad({ onDigit, onBack, onClear, variant = "light", disabled, keyHeight = 144 }: Props) {
  const { t } = useKiosk();
  const dark = variant === "dark";
  const digitCls = dark ? "border-2 border-staff-line bg-staff text-white" : "border-2 border-line bg-card text-ink";
  const sideCls = dark ? "border-2 border-transparent bg-transparent text-staff-muted" : "border-2 border-transparent bg-brand-tint text-ink";

  return (
    <div className={`grid grid-cols-3 gap-4 transition-opacity ${disabled ? "pointer-events-none opacity-40" : ""}`}>
      {DIGITS.map((d) => (
        <button
          key={d}
          type="button"
          disabled={disabled}
          onClick={() => onDigit(d)}
          className={`press tabular rounded-key text-[68px] font-semibold ${digitCls}`}
          style={{ height: keyHeight }}
        >
          {d}
        </button>
      ))}
      <button
        type="button"
        disabled={disabled}
        onClick={onClear}
        className={`press rounded-key text-body font-bold ${sideCls}`}
        style={{ height: keyHeight }}
      >
        {t("common.clear")}
      </button>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onDigit("0")}
        className={`press tabular rounded-key text-[68px] font-semibold ${digitCls}`}
        style={{ height: keyHeight }}
      >
        0
      </button>
      <button
        type="button"
        disabled={disabled}
        aria-label={t("common.deleteDigit")}
        onClick={onBack}
        className={`press flex items-center justify-center rounded-key ${sideCls}`}
        style={{ height: keyHeight }}
      >
        <IconBackspace size={60} color={dark ? "#CFC6DC" : "#1E1430"} />
      </button>
    </div>
  );
}
