"use client";

import Button from "@/components/Button";
import { IconAlert, IconCheck, IconMaximize, IconSpinner } from "@/components/Icons";
import { Lines } from "@/components/Lines";
import LockerMap from "@/components/LockerMap";
import Screen from "@/components/Screen";
import { maskTracking } from "@/lib/demo";
import { DOOR_BY_ID } from "@/lib/locker";
import { useKiosk } from "@/lib/store";

export default function StaffPlace() {
  const { state, actions, t } = useKiosk();
  const cur = state.staff?.current;
  if (!cur) return null;
  const size = DOOR_BY_ID[cur.doorId].size;

  return (
    <Screen tone="dark" header="staff" className="px-16 pb-10 pt-10">
      <div className="flex items-center gap-3 self-start rounded-full border-2 border-staff-line bg-staff px-6 py-3 text-label">
        <IconCheck size={30} color="#A6CE39" stroke={3} />
        <span className="font-bold">{t("staff.place.scanned")}</span>
        <span className="tabular font-medium text-staff-muted">· {maskTracking(cur.tracking)} · Partner</span>
      </div>

      <div key={cur.doorId} className="animate-pop mt-7 flex h-[280px] items-center gap-10 rounded-card bg-lime px-12 py-8 text-ink">
        <span className="tabular text-[200px] font-extrabold leading-[0.8] tracking-[-0.05em]">{cur.doorId}</span>
        <div className="flex flex-col gap-2">
          <span className="text-heading font-extrabold">
            <Lines text={t("staff.place.open")} />
          </span>
          <span className="text-lead font-bold">
            {t(`common.size.${size}`)} · {size}
          </span>
        </div>
      </div>

      <section className="mt-6 flex items-center gap-8 rounded-card border-2 border-staff-line bg-staff p-8">
        <LockerMap highlight={[cur.doorId]} theme="dark" />
        <div className="flex flex-1 flex-col gap-7">
          <h2 className="m-0 text-caption font-bold tracking-[0.08em] text-staff-muted">{t("staff.place.todo")}</h2>
          <ol className="m-0 flex list-none flex-col gap-7 p-0">
            {(["staff.place.step1", "staff.place.step2", "staff.place.step3"] as const).map((k, i) => (
              <li key={k} className="flex items-start gap-4">
                <span className="flex size-14 flex-none items-center justify-center rounded-full bg-lime text-lead font-extrabold text-ink">
                  {i + 1}
                </span>
                <span className="mt-1.5 text-label font-semibold">{t(k)}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <div role="status" className="mt-7 flex items-center justify-center gap-4">
        <IconSpinner size={40} color="#A6CE39" stroke={2.6} className="animate-spin-slow" />
        <span className="text-body font-semibold text-staff-muted">{t("staff.place.waiting")}</span>
      </div>

      <div className="flex-1" />

      <div className="flex gap-5">
        <Button variant="outline" size="md" className="flex-1 !text-label" onClick={actions.staffBigger}>
          <IconMaximize size={38} color="#FFFFFF" stroke={2.4} />
          {t("staff.place.bigger")}
        </Button>
        <Button variant="outline" size="md" className="flex-1 !text-label" onClick={actions.staffReopen}>
          <IconAlert size={38} color="#FFFFFF" stroke={2.4} />
          {t("staff.place.notOpen")}
        </Button>
      </div>
      <Button className="mt-5 w-full" onClick={actions.staffConfirmClosed}>
        <IconCheck size={48} color="#1E1430" stroke={3} />
        {t("staff.place.closed")}
      </Button>
    </Screen>
  );
}
