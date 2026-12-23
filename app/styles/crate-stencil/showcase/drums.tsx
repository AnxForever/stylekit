import { useState } from "react";
import s from "./showcase.module.css";

const DRUMS = [
  { id: "3", image: "drum-3", un: "UN 1263", zh: "油漆稀释剂", en: "Paint thinner", kind: { zh: "第 3 类，易燃液体", en: "Class 3, flammable liquid" } },
  { id: "5.1", image: "drum-51", un: "UN 1495", zh: "氯酸钠", en: "Sodium chlorate", kind: { zh: "第 5.1 类，氧化剂", en: "Class 5.1, oxidizer" } },
  { id: "9", image: "drum-9", un: "UN 3077", zh: "危害环境的固体", en: "Environ\u00admentally hazardous solid", kind: { zh: "第 9 类，杂项危险品", en: "Class 9, miscellaneous" } },
] as const;
type DrumId = (typeof DRUMS)[number]["id"];

function verdict(chosen: DrumId[], zh: boolean) {
  if (chosen.includes("3") && chosen.includes("5.1")) return {
    clash: true,
    title: zh ? "不能同箱" : "Keep apart",
    text: zh ? "氧化剂会让易燃液体烧得更猛。第 3 类和第 5.1 类要隔离，不能装进同一个集装箱。" : "An oxidizer feeds a flammable liquid fire. Classes 3 and 5.1 must be separated and cannot share a container.",
  };
  if (chosen.length > 1) return {
    clash: false,
    title: zh ? "可以同箱" : "May travel together",
    text: zh ? "类别之间没有隔离要求。装箱前仍要核对每种货物自己的条款。" : "These classes have no general segregation rule. Check the entry for each substance before packing.",
  };
  return {
    clash: false,
    title: zh ? "能放一起吗？" : "Can they share?",
    text: zh ? "选两只桶放上托盘，看它们能不能装进同一个集装箱。" : "Put two drums on the pallet to see whether they can go in the same container.",
  };
}

export function Drums({ zh }: { zh: boolean }) {
  const [chosen, setChosen] = useState<DrumId[]>([]);
  const result = verdict(chosen, zh);
  const toggle = (id: DrumId) => setChosen((previous) => (previous.includes(id) ? previous.filter((other) => other !== id) : [...previous, id]));

  return (
    <section id="hazard" className={s.hazard} aria-labelledby="hazard-title">
      <div className={s.hazardInner}>
        <div className={s.verdict}>
          <h2 id="hazard-title" className={s.floor}>{zh ? "危险品" : "Dangerous goods"}</h2>
          <div aria-live="polite" data-clash={result.clash || undefined}>
            <h3>{result.title}</h3>
            <p>{result.text}</p>
          </div>
          <small>{zh ? "依据 49 CFR 176.83 的类别隔离表，仅作示例。" : "Based on the class segregation table in 49 CFR 176.83. Sample only."}</small>
        </div>
        <ul className={s.drums}>
          {DRUMS.map((drum) => {
            const on = chosen.includes(drum.id);
            return (
              <li key={drum.id} data-on={on || undefined}>
                <div className={s.drum} style={{ backgroundImage: `url("/styles/crate-stencil/${drum.image}.webp")` }} />
                <div className={s.pallet} aria-hidden="true" />
                <h3>{zh ? drum.zh : drum.en}</h3>
                <p>{drum.un}<br />{drum.kind[zh ? "zh" : "en"]}</p>
                <button type="button" aria-pressed={on} onClick={() => toggle(drum.id)}>
                  {on ? (zh ? "已在托盘上" : "On the pallet") : (zh ? "放上托盘" : "Put on the pallet")}
                  <span className="sr-only">{zh ? `：${drum.zh}` : `: ${drum.en}`}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
