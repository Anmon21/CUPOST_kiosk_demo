"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/Button";
import { IconAlert, IconClock, IconHelp, IconMessage, IconRetry, IconSpinner, IconUnlock } from "@/components/Icons";
import Keypad from "@/components/Keypad";
import Screen from "@/components/Screen";
import { BackButton } from "@/components/Ui";
import { useNow } from "@/hooks/useKioskHooks";
import { useKiosk } from "@/lib/store";

export default function CodeEntry() {
  const { state, actions, t } = useKiosk();
  const { codeValue: code, codeError: err } = state;
  const [checking, setChecking] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const now = useNow(250);

  const locked = err === "locked";
  const lockLeft = state.lockedUntil ? Math.max(0, Math.ceil((state.lockedUntil - now) / 1000)) : 0;

  useEffect(() => {
    if (locked && state.lockedUntil && now >= state.lockedUntil) actions.unlock();
  }, [locked, now, state.lockedUntil, actions]);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const submit = () => {
    if (code.length !== 6 || checking) return;
    setChecking(true);
    timer.current = setTimeout(() => {
      setChecking(false);
      actions.submitCode(code);
    }, 700);
  };

  const complete = code.length === 6;

  return (
    <Screen className="px-16 pb-10 pt-10">
      <BackButton onClick={() => actions.go("home")} />

      <h1 className="mt-8 text-title font-extrabold">{t("code.title")}</h1>
      <p className="mt-3 flex items-center gap-3 text-body font-medium text-muted">
        <IconMessage size={34} color="#625A70" stroke={2.2} className="flex-none" />
        {t("code.sub")}
      </p>

      <div
        key={`boxes-${state.attemptsLeft}-${err ?? "ok"}`}
        role="group"
        aria-label={t("code.group")}
        className={`mt-10 flex justify-between ${err ? "animate-shake" : ""}`}
      >
        {Array.from({ length: 6 }, (_, i) => {
          const ch = code[i] ?? "";
          const active = !err && !checking && i === code.length;
          let cls = "border-field bg-card";
          if (err) cls = "border-danger bg-danger-tint text-danger-ink";
          else if (ch) cls = "border-ink bg-card";
          else if (active) cls = "border-brand bg-card ring-[6px] ring-brand/20";
          return (
            <div
              key={i}
              className={`tabular flex h-44 w-[148px] items-center justify-center rounded-key border-[3px] text-[92px] font-bold leading-none transition-colors ${cls}`}
            >
              {ch ? <span className="animate-pop">{ch}</span> : null}
              {active && <span className="animate-blink block h-20 w-1.5 rounded-full bg-brand" />}
            </div>
          );
        })}
      </div>

      <div aria-live="polite" className="mt-6 flex h-28 items-center">
        {!err && (
          <p className="m-0 flex items-center gap-3 text-label font-medium text-muted">
            <IconClock size={32} color="#625A70" stroke={2.2} className="flex-none" />
            {t("code.hint")}
          </p>
        )}
        {err && (
          <div className="animate-fade-in flex h-28 w-full items-center gap-5 rounded-key border-2 border-danger-line bg-danger-tint px-7">
            <IconAlert size={48} color="#C62828" stroke={2.4} className="flex-none" />
            <div className="flex flex-col gap-0.5">
              <span className="text-lead font-bold text-danger-ink">{locked ? t("code.locked.title") : t("code.wrong.title")}</span>
              <span className="text-caption font-medium text-[#7F1D1D]">
                {locked ? t("code.locked.sub", { s: lockLeft }) : t("code.wrong.sub", { n: state.attemptsLeft })}
              </span>
            </div>
          </div>
        )}
      </div>

      <div className="mt-6">
        <Keypad onDigit={actions.codeDigit} onBack={actions.codeBack} onClear={actions.codeClear} disabled={locked || checking} />
      </div>

      <div className="mt-6">
        {err === "wrong" ? (
          <Button variant="solid" className="w-full" onClick={actions.codeClear}>
            <IconRetry size={52} color="#FFFFFF" stroke={2.6} />
            {t("code.retry")}
          </Button>
        ) : (
          <Button className="w-full" disabled={!complete || locked || checking} onClick={submit}>
            {checking ? (
              <>
                <IconSpinner size={52} color="#1E1430" stroke={2.6} className="animate-spin-slow" />
                {t("code.checking")}
              </>
            ) : (
              <>
                {complete && !locked && <IconUnlock size={52} color="#1E1430" stroke={2.6} />}
                {t("code.open")}
              </>
            )}
          </Button>
        )}
      </div>

      <div className="flex-1" />

      <Button variant="ghost" className="self-center" onClick={() => actions.toast("code.helpToast", "info")}>
        <IconHelp size={34} color="#62318F" stroke={2.2} />
        {t("code.help")}
      </Button>
    </Screen>
  );
}
