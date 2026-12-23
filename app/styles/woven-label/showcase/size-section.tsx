import { ean13, modules } from "./barcode";
import type { Colourway } from "./colourways";
import { MiniLabel } from "./mini-label";
import s from "./showcase.module.css";

/** Chinese size codes give height and chest in centimetres, then the build. */
export const SIZES = [
  { id: "XS", code: "160/84A" }, { id: "S", code: "165/88A" }, { id: "M", code: "170/92A" }, { id: "L", code: "175/96A" }, { id: "XL", code: "180/100A" },
] as const;
export type Size = (typeof SIZES)[number];

const STYLE_NO = "OS-0042";

function Barcode({ code }: { code: string }) {
  const bars = [...modules(code)].map((bit, i) => (bit === "1" ? `M${i} 0h1v${i < 3 || i > 91 || (i > 44 && i < 50) ? 34 : 30}h-1z` : "")).join("");
  return (
    <svg viewBox="-9 0 113 42" aria-hidden="true">
      <path d={bars} shapeRendering="crispEdges" />
      <text x="-8" y="41">{code[0]}</text>
      <text x="4" y="41" textLength="40">{code.slice(1, 7)}</text>
      <text x="51" y="41" textLength="40">{code.slice(7)}</text>
    </svg>
  );
}

export function SizeSection({ zh, name, line, colourway, size, setSize }: {
  zh: boolean;
  name: string;
  line: string;
  colourway: Colourway;
  size: Size;
  setSize: (size: Size) => void;
}) {
  const [height, chest] = size.code.split("/");
  // Prefix 200 is set aside for restricted circulation, so a sample can never match a real product.
  const code = ean13(`200004200${String(SIZES.indexOf(size) + 1).padStart(3, "0")}`);
  return (
    <section id="sizes" className={s.sizes} aria-labelledby="sizes-title">
      <div className={s.inner}>
        <div>
          <h2 id="sizes-title">{zh ? "尺码标和吊牌" : "Size tab and hang tag"}</h2>
          <div className={s.tabs} role="radiogroup" aria-labelledby="sizes-title">
            {SIZES.map((item) => (
              <label key={item.id}>
                <input type="radio" name="size" checked={item.id === size.id} onChange={() => setSize(item)} />
                <i>{item.id}</i>
              </label>
            ))}
          </div>
          <p aria-live="polite">
            {zh ? `${size.id} 码，号型 ${size.code}：适合身高 ${height} 厘米、胸围 ${parseInt(chest, 10)} 厘米左右，A 是标准体型。`
              : `Size ${size.id}, coded ${size.code}: about ${height} cm tall with a ${parseInt(chest, 10)} cm chest. A is the regular build.`}
          </p>
        </div>
        <div className={s.collar} aria-hidden="true">
          <MiniLabel name={name} line={line} colourway={colourway} />
          <span key={size.id} className={s.tab}>{size.id}</span>
        </div>
        <div className={s.hang}>
          <div key={size.id} className={s.tag} role="img" aria-label={zh ? `吊牌：${size.id} 码，款号 ${STYLE_NO}，条码 ${code}` : `Hang tag: size ${size.id}, style ${STYLE_NO}, barcode ${code}`}>
            <b>{name}</b>
            <strong>{size.id}</strong>
            <span>{size.code}</span>
            <span>{zh ? "款号" : "Style"} {STYLE_NO}</span>
            <Barcode code={code} />
          </div>
        </div>
      </div>
    </section>
  );
}
