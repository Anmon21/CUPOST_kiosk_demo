"use client";

import Button from "@/components/Button";
import { IconCheck, IconPhone } from "@/components/Icons";
import Screen from "@/components/Screen";
import { CountdownRing } from "@/components/Ui";
import { useCountdown } from "@/hooks/useKioskHooks";
import { DOOR_BY_ID } from "@/lib/locker";
import { useKiosk } from "@/lib/store";

const BACK_AFTER = 8;

export default function Done() {
  const { state, actions, t } = useKiosk();
  const left = useCountdown(BACK_AFTER, !state.demoOpen, actions.reset);
  const doors = state.pickup?.doorIds ?? [];

  return (
    <Screen className="items-center px-16 pb-10 pt-24">
      <div className="animate-pop flex size-[220px] items-center justify-center rounded-full bg-lime">
        <IconCheck size={120} color="#1E1430" stroke={3} />
      </div>

      <h1 className="animate-rise m-0 mt-14 text-display font-extrabold">{t("done.title")}</h1>
      <p className="m-0 mt-3 text-lead font-semibold text-muted">{t("done.sub")}</p>

      {doors.length > 0 && (
        <ul className="m-0 mt-16 flex w-full list-none flex-col rounded-card border-2 border-line bg-card px-10 py-2">
          {doors.map((id, i) => (
            <li key={id} className={`flex h-28 items-center justify-between ${i < doors.length - 1 ? "border-b-2 border-line" : ""}`}>
              <div className="flex items-center gap-5">
                <span className="tabular rounded-key bg-brand-tint px-5 py-2 text-heading font-extrabold text-brand">{id}</span>
                <span className="text-label font-semibold text-muted">
                  {t(`common.size.${DOOR_BY_ID[id].size}`)} · {DOOR_BY_ID[id].size}
                </span>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-lead font-bold">{t("common.closed")}</span>
                <span className="flex size-12 items-center justify-center rounded-full bg-lime">
                  <IconCheck size={28} color="#1E1430" stroke={3} />
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="m-0 mt-8 flex items-center gap-3 text-label font-medium text-muted">
        <IconPhone size={34} color="#625A70" stroke={2.2} />
        {t("done.app")}
      </p>

      <div className="flex-1" />

      <div className="flex items-center gap-6">
        <CountdownRing seconds={left} total={BACK_AFTER} size={104} stroke={10} fontSize={44} />
        <span className="text-label font-medium text-muted">{t("done.countdown")}</span>
      </div>

      <Button variant="solid" className="mt-8 w-full" onClick={actions.reset}>
        {t("done.finish")}
      </Button>
    </Screen>
  );
}
