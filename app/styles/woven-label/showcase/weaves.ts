type Text = { zh: string; en: string };

const mod = (a: number, n: number) => ((a % n) + n) % n;

/**
 * Where warp i passes over weft j. `code` is the same weave in label-shader.ts.
 * Houndstooth is a 2/2 twill; its pattern comes from two colours of yarn, so it cannot be a one-colour ground.
 */
export const WEAVES = [
  { id: "plain", code: 0, name: { zh: "平纹", en: "Plain" }, over: (i: number, j: number) => mod(i + j, 2) === 0,
    note: { zh: "一上一下，交织点最多。布面平，结实，两面一样。", en: "Over one, under one, with the most crossings there can be. Flat, firm and the same on both sides." } },
  { id: "twill", code: 1, name: { zh: "斜纹", en: "Twill" }, over: (i: number, j: number) => mod(i + j, 3) !== 0,
    note: { zh: "每一行错开一根，布面就出现斜线。比平纹软，垂感好。", en: "Each row steps over by one yarn, which draws the diagonal. Softer than plain weave, and it drapes." } },
  { id: "denim", code: 2, name: { zh: "牛仔斜纹", en: "Denim" }, over: (i: number, j: number) => mod(i + j, 4) !== 0,
    note: { zh: "三上一下。蓝色经纱大多在正面，白色纬纱留在背面。", en: "Over three, under one. The blue warp stays mostly on the face and the white weft on the back." } },
  { id: "herringbone", code: 7, name: { zh: "人字纹", en: "Herringbone" }, over: (i: number, j: number) => mod((mod(Math.floor(i / 6), 2) === 0 ? i : 6000 - i) + j, 4) < 2,
    note: { zh: "斜纹每六根经纱掉一次头，左右拼成人字。", en: "A twill that turns back every six warps, so the diagonals meet in a V." } },
  { id: "satin", code: 4, name: { zh: "缎纹", en: "Satin" }, over: (i: number, j: number) => mod(i * 3 + j, 8) !== 0,
    note: { zh: "经纱长长地浮在表面，所以最亮，也最容易勾丝。", en: "Long floats lie on the surface. That makes it the shiniest weave, and the easiest to snag." } },
  { id: "hopsack", code: 6, name: { zh: "方平", en: "Hopsack" }, over: (i: number, j: number) => mod(Math.floor(i / 2) + Math.floor(j / 2), 2) === 0,
    note: { zh: "两根并一根地织平纹，像小方格的席子。松软透气。", en: "Plain weave with yarns in pairs, like a fine basket. Loose, soft and airy." } },
  { id: "oxford", code: 8, name: { zh: "牛津纺", en: "Oxford" }, over: (i: number, j: number) => mod(Math.floor(i / 2) + j, 2) === 0,
    note: { zh: "两根细经纱配一根粗纬纱，衬衫常用。", en: "Two fine warps to one thicker weft. A shirt cloth." } },
  { id: "houndstooth", code: null, name: { zh: "千鸟格", en: "Houndstooth" }, over: (i: number, j: number) => mod(i + j, 4) < 2,
    note: { zh: "组织是二上二下斜纹，花样来自四根深、四根浅的排线，所以不能单独做底纹。", en: "The weave is a 2/2 twill. The pattern comes from four dark and four light yarns in turn, so it cannot be a one-colour ground." } },
] as const satisfies readonly { id: string; code: number | null; name: Text; note: Text; over: (i: number, j: number) => boolean }[];

export type Weave = (typeof WEAVES)[number];
/** Labels are woven on the denim twill unless someone picks another ground. */
export const TWILL: Weave = WEAVES[2];

/** The longest run a warp yarn makes over the weft before it goes under again. */
export function longestFloat({ over }: Pick<Weave, "over">) {
  let longest = 0;
  for (let i = 0; i < 24; i++) {
    let run = 0;
    for (let j = 0; j < 48; j++) {
      run = over(i, j) ? run + 1 : 0;
      longest = Math.max(longest, run);
    }
  }
  return longest;
}
