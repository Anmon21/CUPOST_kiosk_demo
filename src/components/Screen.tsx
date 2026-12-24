"use client";

import { createContext, useContext } from "react";
import Header from "./Header";

export type Tone = "light" | "dark" | "brand";

const ToneContext = createContext<Tone>("light");
export const useTone = () => useContext(ToneContext);

const ROOT: Record<Tone, string> = {
  light: "bg-canvas text-ink",
  dark: "bg-staff-ink text-white",
  brand: "bg-brand text-white",
};

interface Props {
  tone?: Tone;
  /** Header variant. `false` hides the header (idle loop). */
  header?: "customer" | "staff" | false;
  /** Extra classes for <main> (padding etc.). Defaults to the standard page padding. */
  className?: string;
  /** Pinned below <main> (e.g. the courier link on Home). */
  footer?: React.ReactNode;
  children: React.ReactNode;
}

/**
 * The 1080×1920 page shell every screen sits in: header + main column.
 * `tone` also drives Button colours and the focus ring, so screens never repeat theme classes.
 */
export default function Screen({ tone = "light", header = "customer", className = "px-16 pb-12 pt-12", footer, children }: Props) {
  return (
    <ToneContext.Provider value={tone}>
      <div data-theme={tone} className={`relative flex h-[1920px] w-[1080px] flex-col overflow-hidden ${ROOT[tone]}`}>
        {header && <Header variant={header} tone={tone} />}
        <main className={`flex flex-1 flex-col ${className}`}>{children}</main>
        {footer}
      </div>
    </ToneContext.Provider>
  );
}
