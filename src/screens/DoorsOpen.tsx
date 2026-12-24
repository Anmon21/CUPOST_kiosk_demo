"use client";

import Button from "@/components/Button";
import { IconCheck, IconHelp, IconUnlock } from "@/components/Icons";
import LockerMap from "@/components/LockerMap";
import Screen from "@/components/Screen";
import { DOOR_BY_ID } from "@/lib/locker";
import { useKiosk } from "@/lib/store";

export default function DoorsOpen() {
  const { state, actions, t } = useKiosk();
  const pickup = state.pickup;
  if (!pickup) return null;

  const many = pickup.doorIds.length > 1;

  return (
    <Screen className="px-16 pb-10 pt-10">
      <div className="flex items-center gap-8">
        <span className="animate-pop flex size-28 flex-none items-center justify-center rounded-full bg-lime">
          <IconUnlock size={60} color="#1E1430" stroke={2.4} />
        </span>
        <div className="flex flex-col gap-2">
          <h1 className="animate-rise m-0 text-title font-extrabold">
            {many ? t("opened.titleMany", { n: pickup.doorIds.length }) : t("opened.titleOne")}
          </h1>
          <p className="m-0 text-body font-medium text-muted">{many ? t("opened.subMany") : t("opened.subOne")}</p>
        </div>
      </div>

      <ul className="m-0 mt-12 flex list-none gap-5 p-0">
        {pickup.doorIds.map((id) => {
          const closed = pickup.closed.includes(id);
          const size = DOOR_BY_ID[id].size;
          return (
            <li
              key={id}
              className={`animate-rise flex h-[300px] flex-1 flex-col justify-between rounded-card border-2 px-8 py-8 transition-colors duration-300 ${
                closed ? "border-line bg-card text-ink" : "border-lime-dark bg-lime text-ink"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-label font-bold">{t("common.door")}</span>
                <span
                  className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-caption font-bold ${
                    closed ? "bg-lime-tint text-lime-ink" : "bg-ink text-lime"
                  }`}
                >
                  {closed ? <IconCheck size={22} color="#2F4207" stroke={3} /> : <span className="size-2.5 rounded-full bg-lime" />}
                  {closed ? t("common.closed") : t("common.open")}
                </span>
              </div>
              <div className="flex items-end justify-between">
                <span className="tabular text-[168px] font-extrabold leading-[0.85] tracking-[-0.04em]">{id}</span>
                <span className="text-label font-bold">
                  {t(`common.size.${size}`)} · {size}
                </span>
              </div>
            </li>
          );
        })}
      </ul>

      <section className="mt-8 flex items-center gap-8 rounded-card border-2 border-line bg-card p-10">
        <LockerMap highlight={pickup.doorIds} closed={pickup.closed} theme="light" />
        <div className="flex flex-1 flex-col gap-6">
          <h2 className="m-0 text-caption font-bold tracking-[0.08em] text-muted">{t("opened.mapTitle")}</h2>
          <div className="flex items-center gap-4">
            <span className="flex size-12 flex-none items-center justify-center rounded-[10px] border-2 border-lime-dark bg-lime">
              <IconUnlock size={26} color="#1E1430" stroke={2.6} />
            </span>
            <span className="text-label font-semibold">{t("opened.legendYours")}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="size-12 flex-none rounded-[10px] border-2 border-[#D5CEE0] bg-card" />
            <span className="text-label font-semibold">{t("opened.legendOther")}</span>
          </div>
          <div className="h-0.5 bg-line" />
          <div className="flex flex-col gap-2 text-label font-medium text-muted">
            {(["S", "M", "L"] as const).map((s) => (
              <span key={s}>
                <b className="text-ink">{s}</b> · {t(`common.sizeKey.${s}`)}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="flex-1" />

      <Button className="w-full" onClick={actions.pickupAllTaken}>
        <IconCheck size={56} color="#1E1430" stroke={3} />
        {many ? t("opened.doneMany") : t("opened.doneOne")}
      </Button>
      <Button variant="ghost" className="mt-4 self-center" onClick={() => actions.go("doorHelp")}>
        <IconHelp size={34} color="#62318F" stroke={2.2} />
        {t("opened.problem")}
      </Button>
    </Screen>
  );
}
