type Text = { zh: string; en: string };

export const FIBRES = [
  { id: "cotton", zh: "棉", en: "Cotton" },
  { id: "wool", zh: "羊毛", en: "Wool" },
  { id: "polyester", zh: "聚酯纤维", en: "Polyester" },
  { id: "nylon", zh: "锦纶", en: "Nylon" },
  { id: "elastane", zh: "氨纶", en: "Elastane" },
] as const;
export type Fibre = (typeof FIBRES)[number]["id"];
export type Blend = Record<Fibre, number>;

/** Symbols are printed in this order: wash, bleach, dry, iron, professional care. */
export const CARE = [
  { id: "wash", zh: "水洗", en: "Wash", options: [
    { id: "60", zh: "60 度以下水洗", en: "Wash at 60°C or below" }, { id: "40", zh: "40 度以下水洗", en: "Wash at 40°C or below" },
    { id: "30", zh: "30 度以下水洗", en: "Wash at 30°C or below" }, { id: "no", zh: "不可水洗", en: "Do not wash" },
  ] },
  { id: "bleach", zh: "漂白", en: "Bleach", options: [
    { id: "any", zh: "可以漂白", en: "Any bleach" }, { id: "oxygen", zh: "只用非氯漂白", en: "Non-chlorine only" }, { id: "no", zh: "不可漂白", en: "Do not bleach" },
  ] },
  { id: "dry", zh: "烘干", en: "Tumble dry", options: [
    { id: "normal", zh: "常温烘干", en: "Tumble dry, normal heat" }, { id: "low", zh: "低温烘干", en: "Tumble dry, low heat" }, { id: "no", zh: "不可烘干", en: "Do not tumble dry" },
  ] },
  { id: "iron", zh: "熨烫", en: "Iron", options: [
    { id: "high", zh: "高温熨烫", en: "Hot iron" }, { id: "medium", zh: "中温熨烫", en: "Medium iron" }, { id: "low", zh: "低温熨烫", en: "Cool iron" }, { id: "no", zh: "不可熨烫", en: "Do not iron" },
  ] },
  { id: "clean", zh: "干洗", en: "Dry clean", options: [
    { id: "yes", zh: "可以干洗", en: "Dry clean" }, { id: "no", zh: "不可干洗", en: "Do not dry clean" },
  ] },
] as const;
export type CareKey = (typeof CARE)[number]["id"];
export type Care = Record<CareKey, string>;

export const BLEND: Blend = { cotton: 98, wool: 0, polyester: 0, nylon: 0, elastane: 2 };
export const CARE_DEFAULT: Care = { wash: "30", bleach: "no", dry: "low", iron: "medium", clean: "no" };

export const total = (blend: Blend) => FIBRES.reduce((sum, { id }) => sum + blend[id], 0);

/** Fibres in the cloth, largest share first, as composition labels list them. */
export const composition = (blend: Blend) => FIBRES.filter(({ id }) => blend[id] > 0).sort((a, b) => blend[b.id] - blend[a.id]);

/** Settings that would harm a fibre in the blend. */
export function warnings(blend: Blend, care: Care): Text[] {
  const list: Text[] = [];
  const hot = care.wash === "60" || care.wash === "40";
  if (blend.wool && hot) list.push({ zh: "羊毛遇热水会缩，水洗最高选 30 度。", en: "Wool shrinks in hot water. Wash at 30°C or below." });
  if ((blend.wool || blend.elastane) && care.bleach === "any") {
    const [zh, en] = blend.wool ? ["羊毛", "Wool"] : ["氨纶", "Elastane"];
    list.push({ zh: `${zh}怕氯漂，改成非氯漂白或不可漂白。`, en: `${en} is damaged by chlorine. Allow non-chlorine bleach or none.` });
  }
  if ((blend.polyester || blend.nylon || blend.elastane) && care.iron === "high") {
    list.push({ zh: "有化纤，高温熨斗会烫坏，选中温或低温。", en: "The blend has synthetic fibre, which a hot iron can melt. Choose medium or cool." });
  }
  return list;
}
