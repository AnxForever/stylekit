/** ISO 780 handling marks on a 100-unit square, already bridged for a plate. */
export const HANDLING_MARKS = {
  up: {
    en: "This way up", zh: "向上",
    rule: { en: "Keep the arrows pointing up in stacking and transit.", zh: "堆放和运输时箭头始终朝上。" },
    place: { en: "Upper left corner. When Fragile is there too, this one sits nearer the corner.", zh: "喷在左上角。和易碎标志一起用时，它更靠近箱角。" },
    path: "M15 42L32 14L49 42H37V80H27V42ZM51 42L68 14L85 42H73V80H63V42ZM14 85H86V93H14Z",
  },
  fragile: {
    en: "Fragile", zh: "易碎",
    rule: { en: "Lift by hand and set down flat. No rolling, no drops.", zh: "手搬轻放，不滚动、不抛掷。" },
    place: { en: "Upper left corner, on all four sides.", zh: "喷在左上角，四个侧面都要有。" },
    path: "M28 10H46L51 21L43 32L49 43L47.5 51.6C35 49 28 36 28 10ZM51 10H72C72 36 65 49 52 51.8L54 43L48 32L56 21ZM47 52H53V80H47ZM30 90C34 83 42 80 50 80C58 80 66 83 70 90Z",
  },
  dry: {
    en: "Keep dry", zh: "怕雨",
    rule: { en: "Store under cover. Sheet it before crossing the yard.", zh: "室内存放，过露天堆场前先盖雨布。" },
    place: { en: "In the same row, after Fragile.", zh: "跟在易碎标志后面，和它同一行。" },
    path: "M12 54C14 34 30 22 50 22C70 22 86 34 88 54C82 49 76 49 70 54C64 49 56 49 50 54C44 49 36 49 30 54C24 49 18 49 12 54ZM47.5 52H52.5V84C52.5 93 40 95 37 87L41.5 85.5C43 89 47.5 88.5 47.5 84ZM26 3C27.5 6 30 9 30 11.5C30 14 28 15.5 26 15.5C24 15.5 22 14 22 11.5C22 9 24.5 6 26 3ZM50 1C51.5 4 54 7 54 9.5C54 12 52 13.5 50 13.5C48 13.5 46 12 46 9.5C46 7 48.5 4 50 1ZM74 3C75.5 6 78 9 78 11.5C78 14 76 15.5 74 15.5C72 15.5 70 14 70 11.5C70 9 72.5 6 74 3Z",
  },
  sling: {
    en: "Sling here", zh: "由此吊起",
    rule: { en: "Pass the chain at the marked points and nowhere else.", zh: "吊链只挂在标记的位置。" },
    place: { en: "Exactly where the chain passes, on at least two opposite sides.", zh: "喷在吊链实际经过的位置，至少两个相对的侧面。" },
    path: "M50 3A13 18 0 1 1 49.9 3ZM50 9.5A6.5 11.5 0 1 0 50.1 9.5ZM46 30H54V70H46ZM50 61A13 18 0 1 1 49.9 61ZM50 67.5A6.5 11.5 0 1 0 50.1 67.5Z",
  },
} as const;

export type HandlingMark = keyof typeof HANDLING_MARKS;
export const HANDLING_KEYS = Object.keys(HANDLING_MARKS) as HandlingMark[];
