"use client";

import Button from "@/components/Button";
import { IconCall, IconCheck, IconFlag, IconRetry } from "@/components/Icons";
import { Lines } from "@/components/Lines";
import Screen from "@/components/Screen";
import { BackButton } from "@/components/Ui";
import { DOOR_BY_ID } from "@/lib/locker";
import { useKiosk } from "@/lib/store";

export default function DoorHelp() {
  const { state, actions, t } = useKiosk();
  const doors = state.pickup?.doorIds ?? [];
  const sel = state.help.selected ?? doors[0];

  return (
    <Screen className="px-16 pb-10 pt-10">
      <BackButton onClick={() => actions.go("opened")} />

      <h1 className="mt-8 text-title font-extrabold">
        <Lines text={t("help.title")} />
      </h1>
      <p className="mt-3 text-body font-medium text-muted">{t("help.sub")}</p>

      <div role="radiogroup" aria-label={t("help.group")} className="mt-9 flex gap-5">
        {doors.map((id) => {
          const selected = id === sel;
          const size = DOOR_BY_ID[id].size;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => actions.helpSelect(id)}
              className={`press relative flex h-[240px] flex-1 flex-col items-start justify-between rounded-card border-[3px] px-8 py-7 text-left ${
                selected ? "border-brand bg-brand-tint" : "border-line bg-card"
              }`}
            >
              <span className="text-label font-bold text-muted">{t("common.door")}</span>
              <span className="tabular text-numeral font-extrabold text-brand">{id}</span>
              <span className="text-label font-semibold text-muted">
                {t(`common.size.${size}`)} · {size}
              </span>
              {selected && (
                <span className="absolute right-6 top-6 flex size-14 items-center justify-center rounded-full bg-brand">
                  <IconCheck size={32} color="#FFFFFF" stroke={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <Button className="mt-8" onClick={actions.helpRetry}>
        <IconRetry size={52} color="#1E1430" stroke={2.6} />
        {t("help.retry", { d: sel })}
      </Button>

      <div aria-live="polite" className="mt-5 h-28">
        {state.help.retried && (
          <div className="animate-rise flex h-28 items-center gap-5 rounded-key border-2 border-lime-line bg-lime-tint px-7">
            <IconCheck size={44} color="#3F5A0A" stroke={2.8} className="flex-none" />
            <span className="text-label font-bold text-lime-ink">{t("help.retried", { d: sel })}</span>
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center gap-5">
        <span className="h-0.5 flex-1 bg-line" />
        <span className="text-label font-bold text-muted">{t("help.stuck")}</span>
        <span className="h-0.5 flex-1 bg-line" />
      </div>

      <section className="mt-6 flex flex-col gap-6 rounded-card border-2 border-line bg-card p-9">
        <div className="flex items-center gap-6">
          <span className="flex size-22 flex-none items-center justify-center rounded-full bg-brand-tint">
            <IconCall size={44} color="#62318F" stroke={2.2} />
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-lead font-extrabold text-brand">{t("help.line")}</span>
            <span className="text-label font-medium text-muted">{t("help.note")}</span>
          </div>
        </div>
        {state.help.ticket ? (
          <div className="animate-rise flex min-h-28 items-center gap-5 rounded-key border-2 border-lime-line bg-lime-tint px-7 py-5">
            <IconCheck size={44} color="#3F5A0A" stroke={2.8} className="flex-none" />
            <div className="flex flex-col gap-1">
              <span className="text-lead font-extrabold text-lime-ink">{t("help.reported", { t: state.help.ticket })}</span>
              <span className="text-caption font-medium text-[#3F5A0A]">{t("help.reportedSub")}</span>
            </div>
          </div>
        ) : (
          <Button variant="outline" size="md" className="!border-brand !text-brand" onClick={actions.helpReport}>
            <IconFlag size={40} color="#62318F" stroke={2.4} />
            {t("help.report")}
          </Button>
        )}
      </section>

      <div className="flex-1" />

      <Button variant="ghost" className="self-center" onClick={actions.reset}>
        {t("help.backHome")}
      </Button>
    </Screen>
  );
}
