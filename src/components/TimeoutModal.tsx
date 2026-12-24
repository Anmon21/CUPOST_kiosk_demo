"use client";

import { useCountdown } from "@/hooks/useKioskHooks";
import { useKiosk } from "@/lib/store";
import Button from "./Button";
import { CountdownRing } from "./Ui";

const SECONDS = 10;

/** "Are you still there?" — clears the screen so the next person can't see the last one's code. */
export default function TimeoutModal() {
  const { state, actions, t } = useKiosk();
  const left = useCountdown(SECONDS, state.timeoutOpen, actions.reset);

  if (!state.timeoutOpen) return null;

  return (
    <div className="animate-fade-in absolute inset-0 z-30 flex items-center justify-center bg-[rgba(23,16,34,0.8)]">
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="timeout-title"
        aria-describedby="timeout-desc"
        className="animate-pop flex w-[880px] flex-col items-center rounded-card bg-card px-14 pb-14 pt-16 text-ink"
      >
        <CountdownRing seconds={left} total={SECONDS} size={200} stroke={14} track="#EDE5F6" fontSize={96} />
        <h2 id="timeout-title" className="m-0 mt-10 text-center text-heading font-bold">
          {t("timeout.title")}
        </h2>
        <p id="timeout-desc" className="m-0 mt-4 text-center text-body font-medium text-muted">
          {t("timeout.desc", { s: left })}
        </p>
        <div className="mt-12 flex w-full flex-col gap-5">
          <Button autoFocus onClick={() => actions.setTimeoutOpen(false)}>
            {t("common.continue")}
          </Button>
          <Button variant="outline" onClick={actions.reset}>
            {t("timeout.backStart")}
          </Button>
        </div>
      </section>
    </div>
  );
}
