"use client";

import { useTone } from "./Screen";

type Variant = "primary" | "solid" | "outline" | "ghost";
type Size = "lg" | "md" | "sm";

interface Props extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> {
  /** primary = lime "go" action · solid = brand/neutral confirm · outline = secondary · ghost = text link */
  variant?: Variant;
  size?: Size;
  className?: string;
}

const SIZE: Record<Size, string> = {
  lg: "h-34 gap-5 rounded-card px-10 text-heading",
  md: "h-28 gap-4 rounded-card px-8 text-lead font-bold",
  sm: "h-22 gap-3 rounded-full px-8 text-label font-bold",
};

const VARIANT: Record<"light" | "dark", Record<Variant, string>> = {
  light: {
    primary: "bg-lime text-ink disabled:bg-line disabled:text-[#6f6780]",
    solid: "bg-brand text-white disabled:bg-line disabled:text-[#6f6780]",
    outline: "border-2 border-line-strong bg-card text-ink",
    ghost: "min-h-16 bg-transparent px-4 text-brand underline underline-offset-8",
  },
  dark: {
    primary: "bg-lime text-ink disabled:bg-staff disabled:text-[#8a7fa0]",
    solid: "bg-white text-ink disabled:bg-staff disabled:text-[#8a7fa0]",
    outline: "border-2 border-staff-border bg-transparent text-white",
    ghost: "min-h-16 bg-transparent px-4 text-staff-muted underline underline-offset-8",
  },
};

/** The one button for the whole kiosk. Colours follow the surrounding <Screen tone>. */
export default function Button({ variant = "primary", size = "lg", className = "", type = "button", children, ...rest }: Props) {
  const tone = useTone() === "light" ? "light" : "dark";
  // On the brand (purple) tone, "solid" flips to white so it stays visible.
  const solidOnBrand = useTone() === "brand" && variant === "solid" ? "!bg-white !text-brand" : "";
  const isGhost = variant === "ghost";
  return (
    <button
      type={type}
      {...rest}
      className={`press inline-flex items-center justify-center font-bold ${
        isGhost ? "text-label" : SIZE[size]
      } ${VARIANT[tone][variant]} ${solidOnBrand} ${className}`}
    >
      {children}
    </button>
  );
}
