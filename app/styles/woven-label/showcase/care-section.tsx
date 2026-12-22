import { useState } from "react";
import { CARE, composition, FIBRES, total, warnings, type Blend, type Care, type Fibre } from "./care";
import { CareSymbol } from "./care-symbol";
import s from "./showcase.module.css";

export function CareSection({ zh, name, blend, setBlend, care, setCare }: {
  zh: boolean;
  name: string;
  blend: Blend;
  setBlend: (blend: Blend) => void;
  care: Care;
  setCare: (care: Care) => void;
}) {
  // What is typed is kept as text so a field can be empty for a moment.
  const [typed, setTyped] = useState<Partial<Record<Fibre, string>>>({});
  const language = zh ? "zh" : "en";
  const sum = total(blend);
  const notes = warnings(blend, care);
  const chosen = CARE.map((group) => ({ group, option: group.options.find(({ id }) => id === care[group.id]) ?? group.options[0] }));

  const enter = (id: Fibre, text: string) => {
    if (!/^\d{0,3}$/.test(text)) return;
    const share = Math.min(100, Number(text));
    setTyped({ ...typed, [id]: text && String(share) });
    setBlend({ ...blend, [id]: share });
  };

  return (
    <section id="care" className={s.care} aria-labelledby="care-title">
      <div className={s.inner}>
        <div className={s.careForm}>
          <h2 id="care-title">{zh ? "洗标" : "Care label"}</h2>
          <fieldset className={s.fibres}>
            <legend>{zh ? "面料成分" : "Fibre content"}</legend>
            {FIBRES.map((fibre) => (
              <label key={fibre.id}>
                <span>{fibre[language]}</span>
                <span><input inputMode="numeric" value={typed[fibre.id] ?? blend[fibre.id]} onChange={(event) => enter(fibre.id, event.target.value)} onBlur={() => setTyped({ ...typed, [fibre.id]: undefined })} aria-describedby="fibre-sum" />%</span>
              </label>
            ))}
            <p id="fibre-sum" aria-live="polite" data-problem={sum !== 100 || undefined}>
              {sum === 100 ? (zh ? "合计 100%，可以印。" : "Adds up to 100%. Ready to print.")
                : sum < 100 ? (zh ? `合计 ${sum}%，还差 ${100 - sum}%。` : `Adds up to ${sum}%. ${100 - sum}% to go.`)
                : (zh ? `合计 ${sum}%，多了 ${sum - 100}%。` : `Adds up to ${sum}%, which is ${sum - 100}% too much.`)}
            </p>
          </fieldset>
          <div className={s.symbols}>
            {chosen.map(({ group, option }) => (
              <fieldset key={group.id}>
                <legend>{group[language]}<em>{option[language]}</em></legend>
                <div>
                  {group.options.map((item) => (
                    <label key={item.id} title={item[language]}>
                      <input type="radio" name={`care-${group.id}`} checked={item.id === option.id} onChange={() => setCare({ ...care, [group.id]: item.id })} />
                      <i><CareSymbol kind={group.id} value={item.id} /></i>
                      <span className="sr-only">{item[language]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <div className={s.notes} aria-live="polite">
            {notes.map((note) => <p key={note.en}>{note[language]}</p>)}
          </div>
        </div>

        <div className={s.careLabel} role="img" aria-label={zh ? "洗标预览" : "Care label preview"}>
          <b>{name}</b>
          <hr />
          <ul>
            {composition(blend).map((fibre) => <li key={fibre.id}><span>{fibre.zh} {fibre.en}</span><span>{blend[fibre.id]}%</span></li>)}
          </ul>
          <hr />
          <div>{chosen.map(({ group, option }) => <CareSymbol key={group.id} kind={group.id} value={option.id} />)}</div>
          <ul className={s.careWords}>
            {chosen.map(({ group, option }) => <li key={group.id}>{option[language]}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
