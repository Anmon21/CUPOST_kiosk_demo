// Physical layout of the Storabox parcel locker (front elevation, 900 × 1980 mm): 15 doors, screen in the right column.
// Door heights: S 120 mm ×6, M 200 mm ×5, L 285.5 mm ×4 (all 385 mm wide). Numbers run down the left column, then down the right.

export type Size = "S" | "M" | "L";

export interface Door {
  id: string;
  size: Size;
}

export type ColumnCell = { kind: "door"; door: Door } | { kind: "screen" };

const d = (id: string, size: Size): ColumnCell => ({ kind: "door", door: { id, size } });

export const LEFT_COLUMN: ColumnCell[] = [
  d("01", "L"),
  d("02", "M"),
  d("03", "S"),
  d("04", "S"),
  d("05", "S"),
  d("06", "S"),
  d("07", "S"),
  d("08", "M"),
  d("09", "M"),
  d("10", "L"),
];

export const RIGHT_COLUMN: ColumnCell[] = [
  d("11", "L"),
  { kind: "screen" },
  d("12", "S"),
  d("13", "M"),
  d("14", "M"),
  d("15", "L"),
];

export const DOORS: Door[] = [...LEFT_COLUMN, ...RIGHT_COLUMN]
  .flatMap((c) => (c.kind === "door" ? [c.door] : []))
  .sort((a, b) => a.id.localeCompare(b.id));

export const DOOR_BY_ID: Record<string, Door> = Object.fromEntries(DOORS.map((x) => [x.id, x]));

export const SIZES: Size[] = ["S", "M", "L"];

/** Height in px of each door on the 502 px locker map (≈0.283 px per mm, so the left column is 574 px with gaps). */
export const MAP_DOOR_HEIGHT: Record<Size, number> = { S: 34, M: 57, L: 81 };
