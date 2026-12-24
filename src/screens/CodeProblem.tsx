"use client";

import Button from "@/components/Button";
import { IconClock, IconHome, IconInfo, IconX } from "@/components/Icons";
import { Lines } from "@/components/Lines";
import Screen from "@/components/Screen";
import { useKiosk } from "@/lib/store";

/** Code expired (48 h passed) or already used. */
export default function CodeProblem() {
  const { state, actions, t } = useKiosk();
  const used = state.expiredReason === "used";

  return (
    <Screen className="items-center px-16 pb-10 pt-20">
      <div
        className={`animate-pop flex size-[180px] items-center justify-center rounded-full ${used ? "bg-brand-tint" : "bg-warn-tint"}`}
      >
        {used ? <IconX size={92} color="#62318F" stroke={2.2} /> : <IconClock size={92} color="#B45309" stroke={2.2} />}
      </div>

      <h1 className="animate-rise m-0 mt-12 text-center text-title font-extrabold">
        <Lines text={used ? t("used.title") : t("expired.title")} />
      </h1>
      <p className="m-0 mt-5 max-w-[880px] text-center text-lead font-medium text-muted">{used ? t("used.sub") : t("expired.sub")}</p>

      <section className="mt-14 flex w-full flex-col gap-7 rounded-card border-2 border-line bg-card p-10">
        <h2 className="m-0 text-heading font-bold">{t("expired.whatNow")}</h2>
        <ol className="m-0 flex list-none flex-col gap-6 p-0">
          <li className="flex items-start gap-6">
            <span className="flex size-14 flex-none items-center justify-center rounded-full bg-brand-tint text-lead font-extrabold text-brand">1</span>
            <p className="m-0 mt-1.5 text-body font-medium">{t("expired.step1")}</p>
          </li>
          <li className="flex items-start gap-6">
            <span className="flex size-14 flex-none items-center justify-center rounded-full bg-brand-tint text-lead font-extrabold text-brand">2</span>
            <p className="m-0 mt-1.5 text-body font-medium">
              {t("expired.step2")} <b className="font-extrabold text-brand">{t("common.helpPhone")}</b>
            </p>
          </li>
        </ol>
        {!used && (
          <div className="flex items-center gap-4 rounded-key bg-canvas px-6 py-5">
            <IconInfo size={34} color="#625A70" stroke={2.2} className="flex-none" />
            <span className="text-label font-medium text-muted">{t("expired.note")}</span>
          </div>
        )}
      </section>

      <div className="flex-1" />

      <div className="flex w-full gap-5">
        <Button
          variant="outline"
          size="md"
          className="flex-1"
          onClick={() => {
            actions.codeClear();
            actions.go("code");
          }}
        >
          {t("expired.otherCode")}
        </Button>
        <Button variant="solid" size="md" className="flex-1" onClick={actions.reset}>
          <IconHome size={40} color="#FFFFFF" stroke={2.4} />
          {t("expired.home")}
        </Button>
      </div>
    </Screen>
  );
}
