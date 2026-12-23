import s from "./showcase.module.css";

export const STITCHES = [
  { id: "lock", at: 16, zh: "平缝", en: "Lockstitch", code: "301", note: { zh: "上下两根线在布里互锁，又紧又平，不容易脱线。几乎没有弹性，别用在针织布的侧缝。", en: "Two threads lock inside the cloth. Tight, flat and slow to unravel, but with little give, so keep it off knit side seams." } },
  { id: "twin", at: 120, zh: "双针", en: "Twin needle", code: "301 × 2", note: { zh: "两根针并排走，两道平缝间距始终一样。牛仔裤的明线就是它。", en: "Two needles side by side keep both rows evenly apart. This is the topstitching on jeans." } },
  { id: "chain", at: 224, zh: "链式", en: "Chainstitch", code: "401", note: { zh: "一圈套一圈，比平缝有弹性。线头没收好，会一路拆开。图上是背面的线圈。", en: "Loop through loop, with more stretch than a lockstitch. An unsecured end can run all the way back. Shown from the looped side." } },
  { id: "zigzag", at: 328, zh: "之字", en: "Zigzag", code: "304", note: { zh: "左右摆着走，拉开时线会跟着伸长。常用来缝松紧带和内衣。", en: "It swings from side to side, so it lengthens as the cloth stretches. Used on elastic and underwear." } },
  { id: "bartack", at: 432, zh: "打枣", en: "Bar tack", code: null, note: { zh: "一小段来回密缝，专门加固受力的地方，像袋口和裤袢。", en: "A short, dense run back and forth that reinforces stress points such as pocket corners and belt loops." } },
  { id: "overlock", at: 551, zh: "包缝", en: "Overlock", code: "504", note: { zh: "三根线把布边包住，不散边，弹性也好。用在衣服里面的毛边。", en: "Three threads wrap the raw edge so it cannot fray, and it stretches well. Used inside the garment." } },
] as const;
export type Stitch = (typeof STITCHES)[number];

export function StitchSection({ zh, stitch, setStitch }: { zh: boolean; stitch: Stitch; setStitch: (stitch: Stitch) => void }) {
  const language = zh ? "zh" : "en";
  return (
    <section id="stitches" className={s.stitches} aria-labelledby="stitches-title">
      <div className={s.inner}>
        <div className={s.stitchNote}>
          <h2 id="stitches-title">{zh ? "缝线" : "Stitches"}</h2>
          <div aria-live="polite">
            <h3>{stitch[language]}</h3>
            {stitch.code && <p className={s.code}>ISO 4915 · {stitch.code}</p>}
            <p>{stitch.note[language]}</p>
          </div>
        </div>
        <div className={s.runs} role="radiogroup" aria-labelledby="stitches-title">
          {STITCHES.map((item) => (
            <label key={item.id}>
              <input type="radio" name="run" checked={item.id === stitch.id} onChange={() => setStitch(item)} />
              <span>{item[language]}</span>
              <i aria-hidden="true"><b style={{ backgroundPosition: `50% -${item.at + 6}px` }} /></i>
            </label>
          ))}
        </div>
      </div>
    </section>
  );
}
