export type Words = { en: string; zh: string };

export const LEATHERS = [
  { id: "green", en: "Forest", zh: "松绿", colour: "#2d4a3a" },
  { id: "madder", en: "Madder", zh: "茜红", colour: "#8e2a2e" },
  { id: "tan", en: "Tan", zh: "棕黄", colour: "#a8693a" },
  { id: "navy", en: "Navy", zh: "藏青", colour: "#27395c" },
  { id: "black", en: "Black", zh: "墨黑", colour: "#2b2725" },
] as const;
export const BINDINGS = [
  { id: "paper", en: "Paper boards", zh: "全纸面", price: 28 },
  { id: "quarter", en: "Quarter leather", zh: "皮脊", price: 38 },
  { id: "half", en: "Half leather", zh: "皮脊皮角", price: 52 },
] as const;
export const EDGES = [
  { id: "plain", en: "Plain", zh: "素边", price: 0 },
  { id: "marbled", en: "Marbled", zh: "染纹", price: 9 },
  { id: "gilt", en: "Gilt", zh: "烫金", price: 14 },
] as const;

export type Book = { title: string; owner: string; leather: (typeof LEATHERS)[number]; binding: (typeof BINDINGS)[number]; edge: (typeof EDGES)[number] };
export const NAMES = { en: { title: "Commonplace", owner: "Ada Wren" }, zh: { title: "札记", owner: "林青" } };
export const BOOK: Omit<Book, "title" | "owner"> = { leather: LEATHERS[0], binding: BINDINGS[2], edge: EDGES[1] };
export const bookPrice = ({ binding, edge }: Book) => binding.price + edge.price;

export const GOODS = [
  { id: "envelopes", en: "Lined envelopes, ten", zh: "衬里信封，十只", price: 14 },
  { id: "notebook", en: "Pocket notebook", zh: "口袋本", price: 11 },
  { id: "box", en: "Covered gift box", zh: "裱纸礼盒", price: 18 },
  { id: "bookmarks", en: "Bookmarks, three", zh: "书签，三枚", price: 6 },
  { id: "roll", en: "Wrapping paper, 2 m", zh: "包装纸，2 米", price: 12 },
] as const;
export type Good = (typeof GOODS)[number]["id"];

export type Order = { book: Book | null; goods: Partial<Record<Good, number>>; post: boolean; wrap: boolean };
export const MOST = 9;
export const POSTAGE = 5;
export const FREE_FROM = 80;
export const WRAP = 3;

export function bill({ book, goods, post, wrap }: Order) {
  const lines: (Words & { id: string; count: number; amount: number })[] = GOODS.flatMap(({ id, en, zh, price }) => {
    const count = goods[id] ?? 0;
    return count ? [{ id, en, zh, count, amount: count * price }] : [];
  });
  if (book) lines.unshift({ id: "book", en: `“${book.title.trim() || "Untitled"}”, ${book.binding.en.toLowerCase()}`, zh: `《${book.title.trim() || "无题"}》，${book.binding.zh}`, count: 1, amount: bookPrice(book) });
  const goodsTotal = lines.reduce((sum, line) => sum + line.amount, 0);
  const postage = post && goodsTotal > 0 && goodsTotal < FREE_FROM ? POSTAGE : 0;
  return { lines, postage, untilFree: Math.max(0, FREE_FROM - goodsTotal), total: goodsTotal + postage + (wrap && goodsTotal ? WRAP : 0) };
}
