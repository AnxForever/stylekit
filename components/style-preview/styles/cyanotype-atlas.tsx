import { useId, useState } from "react";
import type { StylePreviewComponents } from "../types";

// The print and the type sit on separate layers so the grain never softens a label.
export function CoatedPaper() {
  const id = useId();
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" preserveAspectRatio="none" viewBox="0 0 1200 630">
      <defs>
        <filter id={`${id}-coat`} x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".011 .018" numOctaves="4" seed="15" result="pigment" />
          <feTurbulence type="fractalNoise" baseFrequency=".59 .41" numOctaves="3" seed="4" />
          <feComposite in2="pigment" operator="arithmetic" k2=".48" k3=".52" />
          <feColorMatrix values=".16 0 0 0 -.04 .52 0 0 0 -.019 .64 0 0 0 .146 0 0 0 0 1" />
        </filter>
      </defs>
      <rect width="1200" height="630" filter={`url(#${id}-coat)`} opacity=".67" />
    </svg>
  );
}

export function IrishMoss() {
  const id = useId();
  return (
    <>
      <defs>
        <path id={`${id}-blade`} d="M-5 3C-3-19-18-27-16-43S-26-74-20-75C-14-77-12-66-10-54Q-9-47-6-55C-4-62-6-79 1-82Q7-82 3-67C2-53-6-46-5-34Q-4-26 1-31C10-45 7-49 12-62Q18-77 19-66L17-54Q16-46 22-52C30-64 36-59 29-51C16-36 11-28 9-16L5 2Z" />
        <g id={`${id}-spray`}>
          <path d="M-6 3C-6-24-12-41-32-57L-26-66C-4-45 12-45 21-81L33-77C27-47 6-31 6 1Z" />
          <use href={`#${id}-blade`} transform="translate(-28 -59) rotate(-25) scale(-.95 .86)" opacity=".92" />
          <use href={`#${id}-blade`} transform="translate(27 -76) rotate(12) scale(.92 1.02)" opacity=".83" />
          <use href={`#${id}-blade`} transform="translate(3 -29) rotate(48) scale(.64 .88)" opacity=".68" />
          <path fill="#a5d2e1" opacity=".52" d="M-3-3Q-4-46-61-102Q-27-74-19-60Q-3-43-3-3M10-47Q28-68 29-104Q33-73 10-47" />
        </g>
      </defs>
      <path opacity=".91" d="M294 519C293 442 227 431 184 388S167 316 109 299L114 283Q144 288 161 310Q177 329 168 305C141 235 106 234 118 195L132 198C127 221 143 231 169 272Q185 299 183 273L193 269C204 331 166 352 243 398Q277 421 266 395C213 286 228 284 214 212L229 209C247 314 237 260 271 202L283 206C239 308 232 281 275 371Q307 445 317 352C319 308 289 257 309 170L326 172C303 285 334 316 353 246Q375 159 405 192L402 207C366 211 385 251 351 294Q333 316 330 358Q330 393 353 359C406 308 390 264 462 240L465 253C393 298 447 326 348 388C313 409 313 454 355 425C388 403 419 367 444 337L456 344C426 376 416 402 389 418Q464 408 466 375L480 378C475 430 417 418 362 442S310 484 301 519Z" />
      <path d="M293 514Q289 526 263 531L284 530L278 538Q294 526 302 530L322 535Q305 524 328 528Q300 520 302 511Z" />
      <path fill="#a5d2e1" opacity=".44" d="M296 499C287 411 184 410 172 331C192 402 283 393 296 499M303 458Q326 383 317 273Q338 377 303 458M263 300Q221 297 223 210Q231 285 263 300M358 427Q423 391 454 339Q430 392 358 427" />
      <use href={`#${id}-spray`} opacity="0.77" transform="translate(113 292) rotate(-66) scale(0.74 0.63)" />
      <use href={`#${id}-spray`} opacity="0.95" transform="translate(125 198) rotate(-27) scale(-0.86 0.92)" />
      <use href={`#${id}-spray`} opacity="0.66" transform="translate(189 281) rotate(8) scale(-0.61 0.69)" />
      <use href={`#${id}-spray`} opacity="0.92" transform="translate(221 217) rotate(-15) scale(0.96 1.16)" />
      <use href={`#${id}-spray`} opacity="0.65" transform="translate(276 209) rotate(15) scale(0.77 0.85)" />
      <use href={`#${id}-spray`} opacity="0.99" transform="translate(317 175) rotate(9) scale(-0.9 0.96)" />
      <use href={`#${id}-spray`} opacity="0.9" transform="translate(398 199) rotate(40) scale(0.74 1.07)" />
      <use href={`#${id}-spray`} opacity="0.78" transform="translate(461 247) rotate(25) scale(-0.86 0.96)" />
      <use href={`#${id}-spray`} opacity="0.95" transform="translate(447 346) rotate(58) scale(-0.85 1.01)" />
      <use href={`#${id}-spray`} opacity="0.77" transform="translate(471 380) rotate(79) scale(0.88 0.69)" />
      <use href={`#${id}-spray`} opacity="0.84" transform="translate(214 404) rotate(-72) scale(-0.73 1.08)" />
      <use href={`#${id}-spray`} opacity="0.58" transform="translate(246 337) rotate(-19) scale(0.76 0.82)" />
      <use href={`#${id}-spray`} opacity="0.6" transform="translate(335 393) rotate(27) scale(-0.84 0.92)" />
      <use href={`#${id}-spray`} opacity="0.72" transform="translate(306 458) rotate(-60) scale(-0.6 0.76)" />
    </>
  );
}

export function Impression({ label, children, viewBox = "-12 -8 624 582" }: {
  label: string;
  children: React.ReactNode;
  viewBox?: string;
}) {
  const id = useId();
  return (
    <svg role="img" aria-label={label} className="block h-full w-full overflow-hidden" viewBox={viewBox} fill="#f3f1de">
      <defs>
        <filter id={`${id}-contact`} x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency=".093" numOctaves="3" seed="8" result="fibre" />
          <feDisplacementMap in="SourceGraphic" in2="fibre" scale="5" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation=".46" />
        </filter>
      </defs>
      <g filter={`url(#${id}-contact)`}>{children}</g>
    </svg>
  );
}

function PlatePreview({ zh, detail = false }: { zh: boolean; detail?: boolean }) {
  return (
    <div className="relative flex h-full w-full items-center border-4 border-[#f3f1de] bg-[#083e78] font-serif text-[#f3f1de] [container-type:inline-size]">
      <CoatedPaper />
      <div className="relative h-full w-[56%] p-[2cqw]">
        <Impression label={zh ? "角叉菜的扇形分枝" : "Forked blades of Irish moss"} viewBox={detail ? "175 80 270 252" : undefined}>
          <IrishMoss />
        </Impression>
      </div>
      <div className="relative w-[40%] pr-[3cqw]">
        <p className="flex justify-between border-b border-[#a5d2e1] pb-[1cqw] text-[2.6cqw]">
          <span className="font-mono">{zh ? "图版 一" : "PLATE I"}</span>
          {zh ? "红藻门" : "Rhodophyta"}
        </p>
        <p className="py-[3cqw] text-[7.5cqw] leading-none italic" lang="la">Chondrus<br />crispus</p>
        <p className="text-[2.7cqw]">Stackhouse</p>
        <p className="mt-[4cqw] flex justify-between border-t border-[#a5d2e1] pt-[2cqw] text-[2.6cqw]">
          {zh ? "角叉菜" : "Irish moss"}<span>Gigartinaceae</span>
        </p>
      </div>
    </div>
  );
}

function DetailButton({ zh }: { zh: boolean }) {
  const [detail, setDetail] = useState(false);
  return (
    <div className="relative aspect-[1.9] w-full max-w-sm bg-[#083e78]">
      <PlatePreview zh={zh} detail={detail} />
      <button
        type="button"
        onClick={() => setDetail(!detail)}
        className="absolute bottom-2 left-2 min-h-11 rounded-none border border-[#f3f1de] bg-[#f3f1de] px-4 font-mono text-sm text-[#082b55] hover:bg-[#d6e9e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f3f1de]"
      >
        {detail ? (zh ? "查看整株" : "Whole specimen") : (zh ? "放大分枝" : "Enlarge forks")}
      </button>
    </div>
  );
}

function Lookup({ zh }: { zh: boolean }) {
  const [query, setQuery] = useState("");
  const name = "Chondrus crispus";
  const match = `${name} Irish moss 角叉菜`.toLowerCase().includes(query.trim().toLowerCase());
  return (
    <div className="grid gap-2 bg-[#f3f1de] p-4 font-serif text-[#082b55]">
      <label className="grid gap-2">
        {zh ? "按名称查找" : "Find by name"}
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="min-h-11 min-w-0 rounded-none border border-[#083e78] bg-[#f3f1de] px-3 font-serif text-base focus-visible:outline-2 focus-visible:outline-offset-2"
        />
      </label>
      <p role="status">{match ? <i>{name}</i> : (zh ? "无匹配图版" : "No matching plate")}</p>
    </div>
  );
}

const preview = {
  coverPreview: ({ locale } = {}) => <PlatePreview zh={locale === "zh"} />,
  button: ({ locale } = {}) => <DetailButton zh={locale === "zh"} />,
  card: ({ locale } = {}) => (
    <article className="rounded-none border border-[#a5d2e1] bg-[#083e78] p-5 font-serif text-[#f3f1de]">
      <p className="font-mono text-xs tracking-widest">{locale === "zh" ? "图版 一" : "PL. I"}</p>
      <p className="my-2 text-3xl italic" lang="la">Chondrus crispus</p>
      <p>Gigartinaceae</p>
    </article>
  ),
  input: ({ locale } = {}) => <Lookup zh={locale === "zh"} />,
} satisfies StylePreviewComponents;

export default preview;
