import type { HandlingMark } from "./handling-marks";
import type { Load } from "./stowage";

export type Case = {
  number: number;
  contents: { zh: string; en: string };
  gross: number;
  net: number;
  handling: HandlingMark[];
};

export type Painted = { ink: InkId; consignee: string; port: string; gross: number; net: number; handling: HandlingMark[] };

export const INKS = [
  { id: "black", zh: "黑", en: "Black", value: "#171512" },
  { id: "red", zh: "红", en: "Red", value: "#a5211a" },
  { id: "blue", zh: "蓝", en: "Blue", value: "#1c4870" },
] as const;
export type InkId = (typeof INKS)[number]["id"];

/** Two people from this weight up. */
export const TEAM_LIFT = 50;

export const CONSIGNEE = "North Quay";
export const PORT = "Rotterdam";

export const CASES: Case[] = [
  { number: 1, contents: { zh: "搪瓷灯罩，24 只", en: "Enamel shades, 24" }, gross: 46, net: 39, handling: ["up", "fragile", "dry"] },
  { number: 2, contents: { zh: "搪瓷灯罩，24 只", en: "Enamel shades, 24" }, gross: 46, net: 39, handling: ["up", "fragile", "dry"] },
  { number: 3, contents: { zh: "铸铁支架，60 件", en: "Cast-iron brackets, 60" }, gross: 72, net: 66, handling: ["sling"] },
  { number: 4, contents: { zh: "玻璃灯筒，36 支", en: "Glass chimneys, 36" }, gross: 48, net: 42, handling: ["up", "fragile", "dry"] },
  { number: 5, contents: { zh: "编织电线，40 盘", en: "Woven cable, 40 drums" }, gross: 58, net: 51, handling: ["dry"] },
  { number: 6, contents: { zh: "备件与工具", en: "Spares and tools" }, gross: 35, net: 28, handling: ["up"] },
];

const asPlanned = ({ gross, net, handling }: Case): Painted => ({ ink: "black", consignee: CONSIGNEE, port: PORT, gross, net, handling });

/** The morning shift has already finished three. */
export const MORNING: Record<number, Painted> = {
  1: asPlanned(CASES[0]),
  2: asPlanned(CASES[1]),
  3: asPlanned(CASES[2]),
};

/** They also got the brackets onto the floor with a case of shades on top. */
export const MORNING_LOAD: Load = [3, null, null, null, 1, null, null, null];
