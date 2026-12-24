"use client";

import Image from "next/image";
import { useSecretTaps } from "@/hooks/useKioskHooks";
import { useKiosk, type Screen } from "@/lib/store";
import { IconHelp, IconIdCard, IconLogout } from "./Icons";
import type { Tone } from "./Screen";

/** Where each customer screen sits in the pickup journey: choose → code → take parcel → done. */
const STEP: Partial<Record<Screen, number>> = { home: 1, code: 2, expired: 2, opened: 3, doorHelp: 3, done: 4 };
const STEPS = 4;

/** Top bar on every screen except the idle loop. Tap the logo 5× to open the demo panel. */
export default function Header({ variant = "customer", tone = "light" }: { variant?: "customer" | "staff"; tone?: Tone }) {
  const { state, actions, t } = useKiosk();
  const secretTap = useSecretTaps(() => actions.setDemoOpen(true));
  const step = variant === "customer" ? STEP[state.screen] : undefined;

  return (
    <header className="relative flex h-34 flex-none items-center justify-between border-b-2 border-line bg-card px-14 text-ink" data-tone={tone}>
      <div className="flex items-center gap-6">
        <button type="button" onClick={secretTap} aria-label="CU POST" className="rounded-key p-0">
          <Image src="/cupost-logo.png" alt="CU POST" width={279} height={68} priority className="h-14 w-auto" style={{ width: "auto" }} />
        </button>
        {variant === "staff" && (
          <span className="flex items-center gap-2.5 rounded-full bg-ink px-6 py-2.5 text-caption font-bold text-lime">
            <IconIdCard size={26} color="#A6CE39" stroke={2.2} />
            {t("header.staffMode")}
          </span>
        )}
      </div>

      {variant === "customer" ? (
        <div className="flex items-center gap-4">
          <div role="group" aria-label={t("header.langGroup")} className="flex rounded-full bg-canvas p-2">
            {(["mn", "en"] as const).map((l) => {
              const active = state.lang === l;
              return (
                <button
                  key={l}
                  type="button"
                  aria-pressed={active}
                  onClick={() => actions.setLang(l)}
                  className={`press h-20 rounded-full px-7 text-label font-bold ${active ? "bg-ink text-white" : "bg-transparent text-ink"}`}
                >
                  {l === "mn" ? "МОН" : "ENG"}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => actions.toast("header.helpToast", "info")}
            className="press flex h-24 items-center gap-3 rounded-full border-2 border-line-strong bg-card px-7 text-label font-bold text-ink"
          >
            <IconHelp size={34} color="#1E1430" stroke={2.2} />
            {t("header.help")}
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={actions.staffLogout}
          className="press flex h-24 items-center gap-3 rounded-full bg-ink px-8 text-label font-bold text-white"
        >
          <IconLogout size={32} color="#FFFFFF" stroke={2.2} />
          {t("header.logout")}
        </button>
      )}

      {step && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-0.5 flex h-1.5 gap-1"
        >
          {Array.from({ length: STEPS }, (_, i) => (
            <span key={i} className={`flex-1 transition-colors duration-500 ${i < step ? "bg-brand" : "bg-transparent"}`} />
          ))}
        </div>
      )}
    </header>
  );
}
