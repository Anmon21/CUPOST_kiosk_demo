"use client";

import Button from "@/components/Button";
import { IconArrowDown, IconIdCard, IconTruck } from "@/components/Icons";
import Keypad from "@/components/Keypad";
import Screen from "@/components/Screen";
import { useKiosk } from "@/lib/store";

export default function StaffLogin() {
  const { state, actions, t } = useKiosk();
  const pin = state.pinValue;
  const complete = pin.length === 6;

  return (
    <Screen tone="dark" header="staff" className="px-16 pb-10 pt-12">
      <div className="flex items-center gap-7">
        <span className="flex size-28 flex-none items-center justify-center rounded-key bg-lime">
          <IconTruck size={60} color="#1E1430" stroke={2.2} />
        </span>
        <div className="flex flex-col gap-1">
          <h1 className="m-0 text-title font-extrabold">{t("staff.login.title")}</h1>
          <span className="text-body font-medium text-staff-muted">{t("staff.login.sub")}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={actions.staffQrLogin}
        className="press mt-10 flex items-center gap-7 rounded-card border-2 border-staff-line bg-staff px-9 py-8 text-left text-white"
      >
        <span className="flex size-28 flex-none items-center justify-center rounded-key bg-staff-raised">
          <IconIdCard size={60} color="#A6CE39" />
        </span>
        <span className="flex flex-1 flex-col gap-1.5">
          <span className="text-heading font-bold">{t("staff.login.qrTitle")}</span>
          <span className="text-label font-medium text-staff-muted">{t("staff.login.qrSub")}</span>
        </span>
        <span className="flex size-22 flex-none items-center justify-center rounded-full bg-lime">
          <IconArrowDown size={44} color="#1E1430" stroke={2.8} className="animate-nudge" />
        </span>
      </button>

      <div className="flex-1" />

      <div className="flex items-center gap-5">
        <span className="h-0.5 flex-1 bg-staff-line" />
        <span className="text-label font-bold text-staff-muted">{t("staff.login.orPin")}</span>
        <span className="h-0.5 flex-1 bg-staff-line" />
      </div>

      <div
        key={state.pinError ? "err" : "ok"}
        role="group"
        aria-label={t("staff.login.pinAria", { n: pin.length })}
        className={`mt-9 flex justify-center gap-7 ${state.pinError ? "animate-shake" : ""}`}
      >
        {Array.from({ length: 6 }, (_, i) => {
          const on = i < pin.length;
          return (
            <span
              key={i}
              className={`size-11 rounded-full border-[3px] transition-colors ${
                state.pinError ? "border-[#F87171] bg-transparent" : on ? "border-lime bg-lime" : "border-staff-border bg-transparent"
              }`}
            />
          );
        })}
      </div>
      <div aria-live="polite" className="mt-3 h-10 text-center text-label font-bold text-[#FCA5A5]">
        {state.pinError ? t("staff.login.pinWrong") : ""}
      </div>

      <div className="mt-4">
        <Keypad variant="dark" keyHeight={140} onDigit={actions.pinDigit} onBack={actions.pinBack} onClear={actions.pinClear} />
      </div>

      <Button className="mt-7 w-full" disabled={!complete} onClick={actions.submitPin}>
        {t("staff.login.submit")}
      </Button>
    </Screen>
  );
}
