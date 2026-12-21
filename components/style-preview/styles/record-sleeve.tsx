import { useId } from "react";
import type { StylePreviewComponents } from "../types";

// The printed letters, not the interface text, bleed over the trim line.
export function Pressing({ side }: { side: "A" | "B" }) {
  const id = useId();
  return (
    <svg viewBox="0 0 840 570" className="block w-full" aria-hidden="true">
      <g fill="#161510" fontFamily="Arial, sans-serif">
        <g transform="translate(574 282)">
          <circle r="258" cy="5" opacity=".24"/>
          <circle r="258"/>
          <g stroke="#f6edcf" fill="none">
            <g opacity=".27" strokeWidth="1.4">
              <circle r="251"/><circle r="239"/><circle r="234"/><circle r="216"/>
              <circle r="212"/><circle r="193"/><circle r="188"/><circle r="175"/>
              <circle r="162"/><circle r="157"/><circle r="139"/><circle r="112"/>
            </g>
            <path opacity=".23" strokeWidth="3" d="M0 -230A230 230 0 0 1 230 0M0 199A199 199 0 0 0 199 0M0 120A120 120 0 0 0 120 0"/>
            <path opacity=".07" strokeWidth="136" d="M125 -133Q158 -106 172 -70M98 154Q67 177 25 183"/>
          </g>
          <circle r="94" fill="#ff5026"/>
          <circle r="88" fill="none" stroke="#161510" strokeWidth="1.5"/>
          <text x="30" y="27" fontWeight="900" fontSize="75">{side}</text>
          <g fontSize="11" fontWeight="700" letterSpacing="1">
            <text x="-15" y="-48">OF–037</text><text x="-15" y="59">STEREO</text>
          </g>
          <circle r="8" fill="#f6edcf" stroke="#161510" strokeWidth="3"/>
        </g>
        <path d="M16 13H561V562H16Z" opacity=".22"/>
        <svg x="10" y="10" width="540" height="540" viewBox="0 0 540 540" overflow="hidden">
          <defs>
            <pattern id={id + "-flecks"} width="83" height="61" patternUnits="userSpaceOnUse" patternTransform="rotate(-13)">
              <path stroke="#f6edcf" strokeWidth="1.7" d="M1 4h1m12 53h3M24 19h1m38 14h4M4 26h2m73 26h1M46 9h2m3 34h1"/>
              <path stroke="#161510" d="M67 48h2M33 7h1M9 17h2m50 11h1M24 38h3M53 57h1M17 6h1M78 20h3"/>
            </pattern>
            <pattern id={id + "-screen"} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(19)">
              <circle cx="3" cy="3" r="1.6"/>
            </pattern>
          </defs>
          <rect width="540" height="540" fill="#f6edcf"/>
          <g transform="translate(29 28) skewX(-21)" fill="#ff5026">
            <ellipse rx="6" ry="14"/><ellipse cx="14" rx="6" ry="14"/><ellipse cx="28" rx="6" ry="14"/>
          </g>
          <text x="82" y="38" fontSize="27" fontWeight="900" letterSpacing="-1">NERA VALE TRIO</text>
          <path d="M326 17H519M326 39H519" stroke="#161510" strokeWidth="2"/>
          <text x="330" y="33" fontSize="14" fontWeight="bold" letterSpacing="1.4">OF–037 / 33⅓ / STEREO</text>
          <g fillRule="evenodd">
            <path d="M100 111H57V97Q57 85 46 85Q36 85 36 98C36 118 102 122 102 169Q102 221 44 221Q-10 221 -10 176V161H35V176Q35 190 46 190Q57 190 57 177C57 154 -8 155 -8 103Q-8 53 46 53Q100 53 100 101Z"/>
            <path d="M108 56H161Q217 56 217 108Q217 165 163 165H154V218H108ZM154 89V131H159Q173 131 173 109Q173 89 159 89Z"/>
            <path d="M222 56H268V180H306V218H222Z"/>
            <path d="M308 218L337 56H403L432 218H385L382 191H356L353 218ZM360 158H378L369 89Z"/>
            <path d="M409 56H459L478 116L496 56H550L501 162V218H454V162Z"/>
          </g>
          <path fill={"url(#" + id + "-screen)"} d="M-21 357L97 247L198 526L428 540L488 411L557 404V570H-21Z"/>
          <path fill="#ff5026" d="M-14 514L-21 404L150 433L-9 327L12 257L181 384L87 238L177 226L221 364L229 240L317 222L269 368L371 229L433 253L303 396L530 278L558 365L316 436L563 436L543 524L301 472L414 571L218 561L198 494L54 564L11 552L138 473Z"/>
          <path d="M38 565Q56 478 123 465L175 458Q209 452 247 396L318 304L344 310L371 278Q401 244 444 263L549 228L467 288Q470 322 422 336L384 340L375 367L355 368L314 439Q298 471 334 515L346 552Z"/>
          <path fill="#f6edcf" d="M90 552Q105 488 172 480Q218 477 255 421L341 324L265 439Q240 472 196 498Q161 519 156 550ZM197 556Q201 495 258 466L354 339L280 475Q244 512 256 558Z"/>
          <path fill="#ff5026" d="M380 310Q407 258 443 285Q418 328 380 310Z"/>
          <circle cx="417" cy="292" r="11" fill="#f6edcf"/><circle cx="421" cy="290" r="6"/>
          <path stroke="#161510" strokeWidth="6" d="M202 265l-12 -33m145 40 11 -25m-22 20 3 -17M87 396l-49 -9m31 -1 -13 -9M474 362l39 -38m-32 48 34 -20"/>
          <path fill={"url(#" + id + "-flecks)"} opacity=".65" d="M0 51H540V540H0Z"/>
          <path fill="#f6edcf" opacity=".7" d="M3 109L6 302L2 284ZM258 182L406 178L333 181ZM43 462L210 431L100 453ZM42 535L449 538L207 538Z"/>
          <g fill="none" stroke="#161510">
            <rect x="1" y="1" width="538" height="538" strokeWidth="2"/>
            <path d="M7 0V540M9 0V540" opacity=".25"/>
            <path d="M16 240H42M29 227V253M481 388H517M499 370V406" strokeWidth="2"/>
            <circle cx="499" cy="388" r="11" strokeWidth="2"/>
          </g>
          <circle cx="32" cy="242" r="8" stroke="#ff5026" strokeWidth="2" fill="none"/>
        </svg>
      </g>
    </svg>
  );
}

function InsertButton({ zh }: { zh: boolean }) {
  const noteId = useId();
  return (
    <>
      <button
        type="button"
        popoverTarget={noteId}
        className="min-h-11 rounded-none border-2 border-[#161510] bg-[#ff5026] px-5 py-3 font-mono text-sm font-bold text-[#161510] hover:underline focus-visible:ring-2 focus-visible:ring-[#161510] focus-visible:ring-offset-2"
      >
        {zh ? "读 A1 手记" : "Read A1 note"}
      </button>
      <aside id={noteId} popover="auto" className="m-auto max-w-[min(20rem,90vw)] border-2 border-[#161510] bg-[#f6edcf] p-5 text-[#161510]">
        <strong className="font-mono">A1 / Shim</strong>
        <p className="my-3">{zh ? "鼓凳下面垫着一张折起的车票。每逢第四拍，凳子就响一声。" : "A folded bus ticket props up the drum stool. It still clicks on every fourth beat."}</p>
        <button type="button" popoverTarget={noteId} popoverTargetAction="hide" className="min-h-11 font-bold underline focus-visible:outline-2">
          {zh ? "合上" : "Close"}
        </button>
      </aside>
    </>
  );
}

const preview = {
  coverPreview: ({ locale } = {}) => {
    const zh = locale === "zh";
    return (
      <svg viewBox="0 0 1200 630" className="block h-full w-full bg-[#f6edcf]" role="img" aria-label={zh ? "Splay：剪纸飞鸟封套、唱片和 A 面曲序" : "Splay: cut-paper bird, vinyl and Side A index"}>
        <svg x="28" y="30" width="840" height="570" viewBox="0 0 840 570">
          <Pressing side="A" />
        </svg>
        <g transform="translate(888 72)" fill="#161510" fontFamily="Arial, sans-serif">
          <path d="M0 0H264" stroke="#161510" strokeWidth="8"/>
          <text y="35" fontFamily="monospace" fontSize="18" fontWeight="700">ODD FOLD / OF–037</text>
          <text x="-4" y="124" fontSize="94" fontWeight="900" letterSpacing="-6">Splay</text>
          <text y="166" fontSize="30" fontWeight="bold">Nera Vale Trio</text>
          <path fill="#ff5026" d="M0 203H132V257H0Z"/>
          <path d="M0 203H264V257H0ZM132 203V257M0 311H264M0 365H264M0 419H264" fill="none" stroke="#161510" strokeWidth="2"/>
          <g fontFamily="monospace" fontSize="22" fontWeight="700">
            <text x="25" y="238">{zh ? "A 面" : "SIDE A"}</text><text x="157" y="238">{zh ? "B 面" : "SIDE B"}</text>
            <text y="291">A1</text><text y="345">A2</text><text y="399">A3</text>
            <text x="208" y="291">4:12</text><text x="208" y="345">5:03</text><text x="208" y="399">6:24</text>
          </g>
          <g fontSize="24" fontWeight="bold">
            <text x="46" y="291">Shim</text><text x="46" y="345">North Stair</text><text x="46" y="399">Hinges</text>
          </g>
          <path d="M0 303H35" stroke="#ff5026" strokeWidth="6"/>
          <path d="M0 463H264M0 478H264" stroke="#161510" strokeWidth="2"/>
        </g>
      </svg>
    );
  },
  button: ({ locale } = {}) => <InsertButton zh={locale === "zh"} />,
  card: ({ locale } = {}) => (
    <article className="w-full max-w-xs rounded-none border-2 border-[#161510] bg-[#f6edcf] p-4 text-[#161510]">
      <p className="flex justify-between border-b-2 pb-2 font-mono text-xs font-bold"><span className="bg-[#ff5026] px-2">OF–037</span> A2 / 5:03</p>
      <h3 className="my-2 text-3xl font-black tracking-tighter">North Stair</h3>
      <p className="text-sm">{locale === "zh" ? "楼梯间的回声替萨克斯接上第二声部。" : "The stairwell echo takes the second saxophone part."}</p>
    </article>
  ),
  input: ({ locale } = {}) => (
    <label className="grid w-full gap-2 bg-[#f6edcf] p-3 font-mono text-sm font-bold text-[#161510]">
      {locale === "zh" ? "内页署名" : "Insert byline"}
      <input maxLength={36} placeholder="N. Vale" className="min-h-11 w-full rounded-none border-b-2 border-[#161510] bg-[#f6edcf] px-2 font-mono text-base placeholder:text-[#161510]/75 focus-visible:ring-2 focus-visible:ring-[#161510] focus-visible:ring-offset-2" />
    </label>
  ),
} satisfies StylePreviewComponents;

export default preview;
