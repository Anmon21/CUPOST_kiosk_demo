"use client";

import Image from "next/image";
import { useKiosk } from "@/lib/store";
import { LEFT_COLUMN, MAP_DOOR_HEIGHT, RIGHT_COLUMN, type ColumnCell } from "@/lib/locker";
import { IconCheck, IconUnlock } from "./Icons";

interface Props {
  /** Doors to highlight in lime ("your door"). */
  highlight: string[];
  /** Highlighted doors that are already closed again. */
  closed?: string[];
  theme?: "dark" | "light";
}

/** Front view of the Storabox locker — same picture as the CU POST mini app. 502×672 px. */
export default function LockerMap({ highlight, closed = [], theme = "dark" }: Props) {
  const { t } = useKiosk();
  const dark = theme === "dark";
  const P = dark
    ? { frame: "#2A1145", frameBd: "#5B3A82", door: "#4B2A73", doorBd: "#6B4A93", fg: "#EFE6F9", screen: "#170A28", screenFg: "#CDBBE3" }
    : { frame: "#E7E2EE", frameBd: "#CBC3D8", door: "#FFFFFF", doorBd: "#D5CEE0", fg: "#3D3550", screen: "#1E1430", screenFg: "#CDBBE3" };

  const cell = (c: ColumnCell, i: number) => {
    if (c.kind === "screen") {
      return (
        <div
          key={`screen-${i}`}
          className="flex h-[224px] flex-col items-center justify-center gap-3 rounded-[10px]"
          style={{ background: P.screen }}
        >
          <div
            className="flex h-[64px] w-[108px] items-center justify-center rounded-[10px] border-[3px] text-[16px] font-semibold"
            style={{ borderColor: "#8F7BB0", color: P.screenFg, background: "#0F0719" }}
          >
            {t("map.screen")}
          </div>
          <div className="h-2 w-14 rounded-full" style={{ background: "#8F7BB0" }} />
        </div>
      );
    }
    const { id, size } = c.door;
    const on = highlight.includes(id);
    const isClosed = on && closed.includes(id);
    const bg = on ? (isClosed ? "#EEF6D7" : "#A6CE39") : P.door;
    const fg = on ? "#1E1430" : P.fg;
    const bd = on ? (isClosed ? "#A6CE39" : "#7FA024") : P.doorBd;
    const fs = size === "S" ? 20 : 26;
    return (
      <div
        key={id}
        className="tabular flex items-center justify-center gap-2 rounded-[10px] border-2 font-bold transition-colors duration-300"
        style={{ height: MAP_DOOR_HEIGHT[size], background: bg, color: fg, borderColor: bd, fontSize: fs }}
      >
        <span>
          {id} · {size}
        </span>
        {on && (isClosed ? <IconCheck size={fs} color="#1E1430" stroke={3} /> : <IconUnlock size={fs} color="#1E1430" stroke={2.6} />)}
      </div>
    );
  };

  return (
    <div
      role="img"
      aria-label={t("map.aria", { doors: highlight.join(", ") })}
      className="flex h-[672px] w-[502px] flex-none flex-col items-center"
    >
      <div className="flex w-[502px] flex-col gap-2 rounded-card border-[3px] p-3.5" style={{ background: P.frame, borderColor: P.frameBd }}>
        <div className="flex h-10 items-center justify-center rounded-[10px] bg-white">
          <Image src="/cupost-logo.png" alt="" width={107} height={26} className="h-[26px] w-auto" style={{ width: "auto" }} />
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex flex-col gap-2">{LEFT_COLUMN.map(cell)}</div>
          <div className="flex flex-col gap-2">{RIGHT_COLUMN.map(cell)}</div>
        </div>
      </div>
      <div className="h-3.5 w-[440px] rounded-b-xl" style={{ background: P.frameBd }} />
    </div>
  );
}
