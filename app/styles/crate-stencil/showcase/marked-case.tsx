import { useState, type CSSProperties } from "react";
import { HANDLING_KEYS, HANDLING_MARKS, type HandlingMark } from "./handling-marks";
import { Mark } from "./mark";
import s from "./showcase.module.css";

type Spot = HandlingMark | "treated";

const TREATED = {
  zh: "熏蒸章", en: "Treated timber",
  rule: { zh: "说明木料经过检疫处理。HT 是热处理。图上编号仅作示例。", en: "Shows the timber was treated against pests. HT means heat treated. The number here is a sample." },
  place: { zh: "喷在看得见的侧面，最好两个相对的侧面都有。", en: "Where it can be seen, preferably on two opposite sides." },
};

const EAR = "M0 0C3.6-3.4 4.4-9.6 0-15.5C-4.4-9.6-3.6-3.4 0 0Z";

function TreatmentStamp() {
  return (
    <svg viewBox="0 0 190 92" aria-hidden="true" fill="currentColor">
      <path fillRule="evenodd" d="M0 0H190V92H0ZM5 5V87H185V5ZM60 5H65V87H60Z" />
      <path d="M31 24H34V80H31Z" />
      {[72, 60, 48, 36].map((y) => (
        <g key={y}>
          <path transform={`translate(31 ${y}) rotate(-34)`} d={EAR} />
          <path transform={`translate(34 ${y}) rotate(34)`} d={EAR} />
        </g>
      ))}
      <path transform="translate(32.5 26)" d={EAR} />
      <text x="124" y="42" textAnchor="middle" fontSize="27">XX-000</text>
      <text x="124" y="74" textAnchor="middle" fontSize="27">HT</text>
    </svg>
  );
}

/** One case with every mark where it belongs. Pick a mark to find it. */
export function MarkedCase({ zh, consignee, number, total }: { zh: boolean; consignee: string; number: number; total: number }) {
  const [spot, setSpot] = useState<Spot | null>(null);
  const language = zh ? "zh" : "en";
  const spots: Spot[] = [...HANDLING_KEYS, "treated"];
  const about = (key: Spot) => (key === "treated" ? TREATED : HANDLING_MARKS[key]);
  const on = (key: Spot | "name") => (spot && spot !== key ? s.faded : undefined);

  return (
    <section id="handling" className={s.handling} aria-labelledby="handling-title">
      <div>
        <h2 id="handling-title" className={s.floor}>{zh ? "标志喷在哪" : "Where marks go"}</h2>
        <ul className={s.spots}>
          {spots.map((key) => (
            <li key={key}>
              <button type="button" aria-pressed={spot === key} onClick={() => setSpot(spot === key ? null : key)}>
                {key === "treated" ? <b aria-hidden="true">HT</b> : <Mark name={key} />}
                <span>{about(key)[language]}</span>
              </button>
              <p>{about(key).place[language]} {about(key).rule[language]}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className={s.whole} role="img" aria-label={zh ? "一只完整喷好的木箱，标出各个标志的位置" : "A fully marked case showing where each mark belongs"}>
        <div className={s.corner}>
          <span className={on("up")}><Mark name="up" /></span>
          <span className={on("fragile")} data-red><Mark name="fragile" /></span>
          <span className={on("dry")}><Mark name="dry" /></span>
        </div>
        <span className={`${s.plateNumber} ${on("name") ?? ""}`}><small>No.</small>{String(number).padStart(3, "0")}</span>
        <p className={`${s.wholeName} ${on("name") ?? ""}`} style={{ "--n": Math.max([...consignee].length, 1) } as CSSProperties}>{consignee}<small>C/NO. {number}/{total}</small></p>
        <span className={`${s.slingLeft} ${on("sling") ?? ""}`}><Mark name="sling" /></span>
        <span className={`${s.slingRight} ${on("sling") ?? ""}`}><Mark name="sling" /></span>
        <span className={`${s.stamp} ${on("treated") ?? ""}`}><TreatmentStamp /></span>
      </div>
    </section>
  );
}
