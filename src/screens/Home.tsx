"use client";

import { useState } from "react";
import Button from "@/components/Button";
import { IconArrowDown, IconArrowRight, IconChevronsDown, IconKeypad, IconPackage, IconQr, IconTruck } from "@/components/Icons";
import { Lines } from "@/components/Lines";
import Screen from "@/components/Screen";
import { useKiosk } from "@/lib/store";

export default function Home() {
  const { actions, t } = useKiosk();
  const [shake, setShake] = useState(0);

  return (
    <Screen
      className="px-16 pb-10 pt-14"
      footer={
        <footer className="flex h-30 flex-none items-center justify-between border-t-2 border-line bg-card px-16">
          <Button variant="outline" size="sm" onClick={() => actions.go("staffLogin")}>
            <IconTruck size={34} color="#1E1430" />
            {t("home.courier")}
          </Button>
          <span className="text-caption font-medium text-muted">{t("common.branch")}</span>
        </footer>
      }
    >
      <div className="animate-rise flex items-center gap-3 text-label font-bold text-brand">
        <IconPackage size={32} color="#62318F" stroke={2.4} />
        {t("home.tag")}
      </div>

      <h1 className="animate-rise mt-6 text-display font-extrabold">
        <Lines text={t("home.title")} />
      </h1>
      <p className="mt-6 max-w-[860px] text-lead font-medium text-muted">{t("home.sub")}</p>

      <div className="mt-14 flex flex-col gap-6">
        {/* Primary path: the code */}
        <button
          type="button"
          onClick={() => actions.go("code")}
          className="press flex h-[380px] items-center gap-9 rounded-card bg-brand px-10 text-left text-white"
        >
          <span className="flex size-40 flex-none items-center justify-center rounded-key bg-lime">
            <IconKeypad size={96} />
          </span>
          <span className="flex flex-1 flex-col gap-2">
            <span className="text-heading font-bold">{t("home.code.title")}</span>
            <span className="text-body font-medium text-[#E4D7F1]">{t("home.code.sub")}</span>
          </span>
          <span className="flex size-28 flex-none items-center justify-center rounded-full bg-white">
            <IconArrowRight size={56} color="#62318F" stroke={2.8} />
          </span>
        </button>

        {/* The scanner is a physical reader under the screen — scanning needs no tap. Tapping just points at it. */}
        <button
          type="button"
          onClick={() => {
            setShake((n) => n + 1);
            actions.toast("home.qrToast", "info");
          }}
          className="press flex h-[380px] items-center gap-9 rounded-card border-2 border-line-strong bg-card px-10 text-left text-ink"
        >
          <span className="flex size-40 flex-none items-center justify-center rounded-key bg-brand-tint">
            <IconQr size={96} color="#62318F" stroke={2.2} />
          </span>
          <span className="flex flex-1 flex-col gap-2">
            <span className="text-heading font-bold">{t("home.qr.title")}</span>
            <span className="text-body font-medium text-muted">{t("home.qr.sub")}</span>
          </span>
          <span className="flex size-28 flex-none items-center justify-center rounded-full bg-lime">
            <IconArrowDown size={56} color="#1E1430" stroke={2.8} />
          </span>
        </button>
      </div>

      <div className="flex-1" />

      <div
        key={shake}
        className={`flex flex-col items-center gap-1 rounded-card bg-brand-tint pb-3 pt-6 ${shake ? "animate-shake" : ""}`}
      >
        <span className="text-lead font-bold text-brand">{t("home.scanner")}</span>
        <IconChevronsDown size={64} color="#62318F" stroke={2.6} className="animate-nudge" />
      </div>
    </Screen>
  );
}
