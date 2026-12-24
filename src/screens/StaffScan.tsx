"use client";

import { useState } from "react";
import Button from "@/components/Button";
import { IconBarcode, IconCheck, IconChevronDown, IconKeyboard, IconLogout, IconPackage } from "@/components/Icons";
import Keypad from "@/components/Keypad";
import { Lines } from "@/components/Lines";
import Screen from "@/components/Screen";
import { maskTracking } from "@/lib/demo";
import { DOORS, DOOR_BY_ID, SIZES } from "@/lib/locker";
import { useKiosk } from "@/lib/store";

export default function StaffScan() {
  const { state, actions, t } = useKiosk();
  const [manualOpen, setManualOpen] = useState(false);
  const placed = state.staff?.placed ?? [];

  const busy = new Set(state.openDoors);
  for (const p of state.parcels) if (p.status === "stored" && p.doorId) busy.add(p.doorId);
  const free = Object.fromEntries(SIZES.map((s) => [s, DOORS.filter((d) => d.size === s && !busy.has(d.id)).length]));

  return (
    <Screen tone="dark" header="staff" className="px-16 pb-10 pt-12">
      <span className="text-label font-semibold text-staff-muted">{t("staff.scan.hello", { name: t("staff.scan.name") })}</span>
      <h1 className="m-0 mt-2 text-title font-extrabold">{t("staff.scan.title")}</h1>

      {/* On the real kiosk the barcode reader triggers this; in the demo, tapping simulates a scan. */}
      <button
        type="button"
        onClick={() => actions.staffScan()}
        className="press mt-9 flex h-[380px] flex-col items-center justify-center gap-5 rounded-card border-[3px] border-dashed border-staff-border bg-staff text-white"
      >
        <IconBarcode size={160} color="#A6CE39" stroke={1.6} />
        <span className="text-center text-body font-semibold">
          <Lines text={t("staff.scan.hint")} />
        </span>
        <IconChevronDown size={48} color="#A6CE39" stroke={2.6} className="animate-nudge" />
      </button>

      <Button variant="outline" size="md" className="mt-5" onClick={() => setManualOpen(true)}>
        <IconKeyboard size={40} color="#FFFFFF" />
        {t("staff.scan.manual")}
      </Button>

      <h2 className="m-0 mt-9 text-label font-bold text-staff-muted">{t("staff.scan.free")}</h2>
      <div className="mt-3 grid grid-cols-3 gap-4">
        {SIZES.map((s) => (
          <div key={s} className="flex h-36 flex-col justify-between rounded-key border-2 border-staff-line bg-staff px-6 py-5">
            <span className="text-caption font-semibold text-staff-muted">
              {s} · {t(`common.sizeKey.${s}`)}
            </span>
            <span className="tabular text-[60px] font-extrabold leading-none">{free[s]}</span>
          </div>
        ))}
      </div>

      <section className="mt-8 flex flex-col rounded-card border-2 border-staff-line bg-staff px-8 pb-2 pt-4">
        <div className="flex h-16 items-center justify-between">
          <h2 className="m-0 text-label font-bold text-staff-muted">{t("staff.scan.placed")}</h2>
          <span className="flex h-12 min-w-12 items-center justify-center rounded-full bg-lime px-4 text-label font-extrabold text-ink">
            {placed.length}
          </span>
        </div>
        {placed.length === 0 && (
          <div className="flex h-24 items-center border-t-2 border-staff-line text-label font-medium text-staff-muted">
            {t("staff.scan.none")}
          </div>
        )}
        {placed.slice(0, 3).map((p) => (
          <div key={p.tracking} className="animate-rise flex h-24 items-center gap-5 border-t-2 border-staff-line">
            <IconPackage size={38} color="#CFC6DC" />
            <span className="tabular text-lead font-bold tracking-[0.04em]">{maskTracking(p.tracking)}</span>
            <span className="tabular rounded-[12px] bg-lime px-4 py-1.5 text-caption font-extrabold text-ink">
              {p.doorId} · {DOOR_BY_ID[p.doorId].size}
            </span>
            <span className="flex-1" />
            <span className="flex items-center gap-2 text-caption font-semibold text-lime">
              <IconCheck size={28} color="#A6CE39" stroke={3} />
              {t("staff.scan.codeSent")}
            </span>
          </div>
        ))}
      </section>

      <div className="flex-1" />

      <Button variant="outline" size="md" onClick={actions.staffLogout}>
        <IconLogout size={40} color="#FFFFFF" stroke={2.4} />
        {t("staff.scan.finish")}
      </Button>

      {manualOpen && <ManualBarcode onClose={() => setManualOpen(false)} />}
    </Screen>
  );
}

function ManualBarcode({ onClose }: { onClose: () => void }) {
  const { actions, t } = useKiosk();
  const [value, setValue] = useState("");
  const ok = value.length >= 6;

  return (
    <div className="animate-fade-in absolute inset-0 z-30 flex items-end bg-[rgba(10,6,18,0.8)]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="manual-title"
        className="animate-rise w-full rounded-t-card border-t-2 border-staff-line bg-[#241A35] px-16 pb-12 pt-10"
      >
        <h2 id="manual-title" className="m-0 text-title font-extrabold">
          {t("staff.manual.title")}
        </h2>
        <p className="m-0 mt-2 text-label font-medium text-staff-muted">{t("staff.manual.sub")}</p>
        <div
          aria-live="polite"
          className="tabular mt-7 flex h-32 items-center rounded-key border-[3px] border-staff-border bg-staff px-9 text-[68px] font-extrabold tracking-[0.08em]"
        >
          {value || <span className="text-lead font-semibold tracking-normal text-staff-border">UB2611…</span>}
        </div>
        <div className="mt-6">
          <Keypad
            variant="dark"
            keyHeight={124}
            onDigit={(d) => setValue((v) => (v.length < 12 ? v + d : v))}
            onBack={() => setValue((v) => v.slice(0, -1))}
            onClear={() => setValue("")}
          />
        </div>
        <div className="mt-6 flex gap-5">
          <Button variant="outline" size="md" className="flex-1" onClick={onClose}>
            {t("common.cancel")}
          </Button>
          <Button
            size="md"
            className="flex-1"
            disabled={!ok}
            onClick={() => {
              actions.staffScan("UB" + value);
              onClose();
            }}
          >
            {t("common.continue")}
          </Button>
        </div>
      </div>
    </div>
  );
}
