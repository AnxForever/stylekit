import { memo, useId } from "react";
import { Shoreline } from "@/components/style-preview/styles/vhs-aesthetic";
import { chapter, tapes } from "./_archive";

const ink = "#100d26";
const light = "#fff3aa";
const pink = "#ff4687";
const blue = "#62faff";
const palettes = [
  ["#180e4a", "#cc397d", "#ffab6d"], ["#0b448d", "#49cdc8", "#fff4b5"],
  ["#0c092a", "#692894", "#fe4675"], ["#091235", "#185398", "#4fc1cb"],
  ["#0f1031", "#4c327d", "#da79b6"], ["#1d1339", "#942653", "#ff8f46"],
];
const spokes = Array.from({ length: 12 }, (_, i) => i * 30);
const buildings = [66, 130, 92, 174, 69, 89, 35, 73, 115, 77, 103, 158, 201, 82, 135, 89];

function Sky({ tape, offset, id }: { tape: number; offset: number; id: string }) {
  const [top, mid, low] = palettes[tape];
  return <>
    <defs>
      <linearGradient id={id} x2="0" y2="1">
        <stop stopColor={top} /><stop offset=".46" stopColor={mid} /><stop offset=".66" stopColor={low} />
        <stop offset=".67" stopColor={mid} /><stop offset=".98" stopColor={top} />
      </linearGradient>
      <pattern id={`${id}w`} width="17" height="19" patternUnits="userSpaceOnUse">
        <path d="M0 2h12M8 9h5M0 16h5" stroke={light} strokeWidth="3" />
      </pattern>
    </defs>
    <rect width="720" height="450" fill={`url(#${id})`} />
    <circle cx={518 + offset} cy={tape === 4 ? 105 : 162} r={tape === 4 ? 44 : 73} fill={light} />
    <g transform={`translate(${offset} 0)`} fill={low} opacity=".64">
      <path d="M-60 73l177-3 78 5 22-1 28 4 112 4-285 4zM284 154l86-6 223 7-178 5zM393 191l131-5 117 4 181-4v9H413zM-80 229l208-9 8 3 69-3 99 8z" />
    </g>
    <path d="M0 235l72 19 77-6 67 27 19-3 26 8 60-4 80 13 105-25 51 5 76-35 87-12v78H0z" fill={top} opacity=".75" />
    {spokes.map((deg, i) => <path key={deg} stroke={light} opacity=".7" strokeWidth="3"
      d={`M${460 + offset + (deg * 7 % 71)} ${304 + i * 9}h${96 - i * 5}m-342 0h${deg % 65}m401 2h${deg % 86}`} />)}
  </>;
}

function Skyline({ id, near }: { id: string; near: boolean }) {
  return <g transform={near ? "translate(0 300) scale(1 1.5)" : "translate(0 300) scale(1 .46)"}>
    {buildings.map((h, i) => <g key={i} transform={`translate(${i * 46} ${-h})`}>
      <path d={`M0 0h49v${h}H0zM8 0v-6h17v6M14 0v-19h2V0`} fill={ink} />
      <rect x="5" y="5" width="32" height={h - 11} fill={`url(#${id}w)`} opacity={i % 3 ? .64 : .25} />
    </g>)}
  </g>;
}

function Birds({ offset }: { offset: number }) {
  return <path transform={`translate(${offset} 0)`} d="M80 116q15-10 25 2t26-2m60 32q12-11 20 0t23-3m-93-61q8-7 17 1t16-3" fill="none" stroke={ink} strokeWidth="4" />;
}

function Beacon() {
  return <g fill={ink}>
    <path d="M417 183L116 213l310-49z" fill={light} opacity=".5" />
    <path d="M375 364l25-164h38l21 140 61 30zM382 193h72v9h-72zM380 161l38-30 37 30zM392 161h52v32h-52zM416 108h4v40h-4z" />
    <path d="M401 164h12v25h-12zm18 0h16v25h-16zM409 237h9v17h-9z" fill={light} />
    <path d="M0 399l107-8 36-15 88-2 84-41 19 4 30-24 52 12 30-10 40 10 66-3 20 15 47 1 42 26 59-1v87H0z" />
    <path d="M194 388l105-39-35 23zM303 362l61-45 13 6zM508 331l43 4 23 19z" fill="#483968" />
  </g>;
}

function Road({ shot, offset }: { shot: number; offset: number }) {
  if (shot === 0) return <g fill={ink}>
    <path d="M0 267l261-62v22L0 305zM0 317l269-64v94H0zM0 346h720v104H0zM481 136h19v211h-19z" />
    <path d="M0 295l239-54" stroke={blue} strokeWidth="5" />
    <g transform="rotate(-7 490 169)">
      <path d="M335 83h310v113H335zM382 199h225v38H382z" stroke={pink} strokeWidth="8" />
      <text x="356" y="170" fill={light} fontSize="88" fontWeight="bold">MOTEL</text>
      <text x="410" y="229" fill={blue} fontSize="32" letterSpacing="4">VACANCY</text>
      <path d="M555 261H343v-29l-88 43 88 42v-30h212z" fill={pink} stroke={light} strokeWidth="3" />
    </g>
    <path d={`M${offset + 82} 371h340m-202 23h370`} stroke={pink} opacity=".6" strokeWidth="4" />
  </g>;
  if (shot === 2) return <g fill={ink}>
    <path d="M0 321h720v129H0zM296 133l115-51 309-16v80l-424 33zM492 134h22v206h-22z" />
    <path d="M296 155l424-32" stroke={pink} strokeWidth="9" />
    <path d="M316 180l113 187h217l-10-211z" fill={light} opacity=".25" />
    {[393, 542].map((x, i) => <g key={x} transform={`translate(${x} 223)`}>
      <rect width="64" height="115" rx="7" /><path d="M53 19q36 2 31 73q-1 29-28 5" stroke={ink} strokeWidth="7" fill="none" />
      <rect x="7" y="10" width="50" height="34" fill={i ? ink : light} /><rect x="7" y="63" width="50" height="46" fill="#962b51" />
    </g>)}
    <path d="M30 443l337-77m130 4 179 72" stroke={light} strokeWidth="5" />
  </g>;
  return <g fill={ink}>
    <path d="M0 97l275 141 90 51 129-50 226-178v389H0z" />
    <path d="M377 277l343 149v24H0v-28z" fill="#44365c" />
    <path d="M0 420l376-142 344 147M0 355l371-77 349 78" stroke="#fd897d" strokeWidth="4" fill="none" />
    <path d={`M376 276L${295 + offset} 460`} stroke={light} strokeWidth="7" strokeDasharray="27 20" strokeDashoffset={offset} />
    <g transform={`translate(${442 + offset} 311)`}>
      <path d="M-59 20v-35l14-6 16-21h60l14 21 14 6v35z" />
      <path d="M-33-21l8-15h51l9 15z" fill="#a04b79" />
      <path d="M-51-5h28m47 0h28" stroke="#ff3342" strokeWidth="9" /><path d="M-12 2h24" stroke={light} strokeWidth="7" />
    </g>
  </g>;
}

function Summer({ shot, time, offset }: { shot: number; time: number; offset: number }) {
  if (shot === 3) return <Beacon />;
  if (shot === 2) return <>{[1, .51].map((size, i) => <g key={i} transform={`translate(${(i ? 211 : 477) + offset} ${i ? 321 : 368}) scale(${size})`}>
    <path fill={ink} d="M-134-24h269l-31 28h-200zM-5-240h6V0h-6z" />
    <path fill="#fff9df" d="M-10-230v194h-100Q-48-110-10-230Z" />
    <path fill={pink} d="M6-209L111-35H6z" /><path fill={light} d="M6-132l54 15 17 28L6-105z" />
  </g>)}</>;
  if (shot === 1) return <g fill={ink}>
    <path d="M0 346l720 35v69H0z" fill="#f7ae72" />
    <path d="M377 225h177l42 44H327zM362 215V102h156v113zM326 219h232v16H326zM349 229h13l-26 137h-16zm154 0h16l37 145h-16zM566 65h5v210h-5z" />
    <path fill={pink} d={`M571 66l${99 + offset} 26-99 22z`} />
    <path d="M374 113h98v42h-98z" fill={blue} /><text x="444" y="207" fill={light} fontSize="50">07</text>
  </g>;
  return <g stroke={ink} fill={ink}>
    <path d="M0 332h720v19H0zM348 337l109-153 111 153h-17l-94-130-86 130z" />
    {spokes.map((deg) => <g key={deg} transform={`translate(${deg * 2} 351)`}><path d="M0 0v100M0 0l60 78" strokeWidth="7" /></g>)}
    <circle cx="457" cy="184" r="139" strokeWidth="7" fill="none" />
    <circle cx="457" cy="184" r="125" strokeWidth="2" fill="none" />
    {spokes.map((deg, i) => {
      const angle = deg + time * 3;
      return <g key={deg} transform={`translate(457 184) rotate(${angle})`}>
        <path d="M0 0V-139" strokeWidth="4" />
        <g transform={`translate(0 -139) rotate(${-angle})`}>
          <path d="M-15 9h30l-4 20h-22z" fill={i % 2 ? pink : light} strokeWidth="3" /><path d="M-15 10L0-4 15 10" fill="none" strokeWidth="2" />
        </g>
      </g>;
    })}
    <circle cx="457" cy="184" r="16" fill={pink} strokeWidth="6" />
  </g>;
}

function Arcade({ shot, offset }: { shot: number; offset: number }) {
  return <g fill={ink}>
    <path d="M0 0h720v321H0zM0 324h720v126H0z" />
    {spokes.map((deg) => <path key={deg} d={`M360 300L${deg * 5 - 480} 450`} stroke="#631a70" strokeWidth="3" />)}
    <path d="M0 356h720M0 407h720" stroke="#631a70" strokeWidth="4" />
    {shot === 0 && <g transform="rotate(-7 410 214)">
      <path d="M80 120h560v155H80zM308 293h244v44H308z" stroke={pink} strokeWidth="9" />
      <path d="M40 88h631M40 102h631M70 376h465" stroke={blue} strokeWidth="4" />
      <text x="111" y="244" fontSize="130" fontWeight="bold" fill="none" stroke={light} strokeWidth="5">ARCADE</text>
      <text x="326" y="326" fontSize="33" fill={blue}>OPEN 24 HR</text>
    </g>}
    {shot === 1 && [0, 1, 2].map((n) => <g key={n} transform={`translate(${n * 215 + 48} ${42 + n * 13}) skewX(-6)`}>
      <path d="M0 0h184v61l-16 118 17 26v127H2V205l15-26L0 61z" stroke={n === 1 ? pink : blue} strokeWidth="5" />
      <path d="M10 13h167v35H10z" fill={n === 1 ? pink : blue} /><path d="M26 75h135v97H26z" fill="#382286" />
      <path d={`M33 154l50-33 25 6 37-32M44 ${99 + offset}h21`} stroke={light} strokeWidth="6" />
      <path d="M26 201v-24m52 22h17m15 0h16M83 255h18" stroke={pink} strokeWidth="8" /><circle cx="26" cy="179" r="10" fill={pink} />
    </g>)}
    {shot === 2 && <g transform="rotate(-9 390 190)">
      <path d="M0 45h720v215H0z" fill="#28195b" /><path d="M0 60h720M0 103h720M0 146h720M0 242h720M0 272h720" stroke={pink} strokeWidth="7" />
      {[443, 550, 657].map((x, i) => <ellipse key={x} cx={x} cy="344" rx="41" ry="23" stroke={i ? blue : light} strokeWidth="7" fill={i ? "#553bc1" : pink} />)}
      <ellipse cx="256" cy="319" rx="95" ry="34" stroke={blue} strokeWidth="6" />
      <path d="M257 319l66-184" stroke={ink} strokeWidth="37" /><path d="M246 319l66-184" stroke={blue} strokeWidth="9" />
      <circle cx="323" cy="135" r="73" fill="#b62455" stroke={ink} strokeWidth="6" /><circle cx="337" cy="119" r="54" fill={pink} /><ellipse cx="351" cy="98" rx="24" ry="15" fill={light} />
    </g>}
    {shot === 3 && <g fill={blue}>
      <rect x="68" y="46" width="584" height="358" rx="60" fill="#261253" stroke="#6439a2" strokeWidth="8" />
      <text x="166" y="175" fontSize="60">1P  008790</text><text x="126" y="262" fontSize="87" fontWeight="bold" fill={pink}>GAME OVER</text>
      <text x="256" y="332" fontSize="36" fill={light}>CREDIT 00</text>
    </g>}
  </g>;
}

function Rain({ shot, time }: { shot: number; time: number }) {
  return <g fill={ink}>
    <path d="M0 301h720v149H0z" />
    {spokes.map((deg) => <path key={deg} d={`M${deg * 2} 301l-27 149`} stroke={deg % 60 ? blue : pink} opacity=".32" strokeWidth="14" />)}
    {shot === 0 && <g transform={`translate(${(time * 14) % 215 - 215} 0)`}>
      <path d="M0 119h980v219H0z" /><path d="M0 290h980M0 133h980" stroke={pink} strokeWidth="12" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${i * 215} 152)`}>
        <path d="M7 0h130v105H7zM160 0h43v105h-43z" fill={i % 2 ? blue : light} />
        <path d="M36 107q1-45 38-45t40 45M0 29h214v5H0z" /><circle cx="74" cy="51" r="18" />
      </g>)}
    </g>}
    {shot === 1 && <g transform="rotate(18 451 241)">
      <path d="M463 58v319q0 46-43 16" fill="none" stroke={ink} strokeWidth="10" />
      <path d="M251 222Q270-51 465 77Q620 1 671 222Q594 166 544 220Q464 169 385 221Q316 166 251 222Z" fill={pink} />
      <path d="M385 221Q395 115 465 77Q524 114 544 220Q463 168 385 221Z" fill="#bd295d" />
    </g>}
    {shot === 2 && <>
      <path d="M123 41h597v288H123z" /><path d="M168 165h542v131H168z" fill="#d87271" />
      <path d="M252 158v149m237-149v149M390 270h231" stroke={ink} strokeWidth="13" />
      <text x="194" y="136" fontSize="99" fontStyle="italic" fill="none" stroke={pink} strokeWidth="4">DINER</text>
      <path d="M125 37h595m-595 13h595" stroke={blue} strokeWidth="4" />
    </>}
    {shot === 3 && <>
      <path d="M352 0v77m218-77v81M0 48h720" stroke={ink} strokeWidth="7" />
      {[352, 570].map((x) => <g key={x} transform={`translate(${x} 62)`}>
        <rect x="-40" width="80" height="200" rx="12" /><circle cy="41" r="26" fill="#ff325a" /><circle cy="104" r="26" fill="#452951" /><circle cy="164" r="26" fill="#1c3844" />
      </g>)}
      <path d="M280 322h38L90 450H0zM353 322h38l-81 128H200zM428 322h38l70 128H410zM503 322h38l179 110v18h-85z" fill="#97cbea" />
    </>}
    {spokes.map((deg) => <path key={deg} transform={`translate(${deg * 2} ${(deg * 13 + time * 11) % 150})`} d="M32-152l-22 76m25 47L12 42m52 6-26 85m-6 24L7 236m61-21-14 49m-7 27-31 117m46-13-20 64" stroke="#bfecff" strokeWidth="2" opacity=".48" />)}
  </g>;
}

function City({ shot, offset }: { shot: number; offset: number }) {
  if (shot === 0) return <g stroke={pink} strokeWidth="5"><path d="M517 135h29M517 141h29M517 147h29" /><path d={`M${344 + offset} 61h12`} stroke={blue} /></g>;
  if (shot === 1) return <g fill={ink}>
    <path d="M0 260h720v18H0zM129 60h18v300h-18zM517 60h18v300h-18z" />
    <path d="M-50 192Q59 179 138 68Q312 387 526 66Q645 236 789 221" stroke={ink} strokeWidth="8" fill="none" />
    <path d="M-50 192Q59 179 138 68Q312 387 526 66Q645 236 789 221M0 257h720" stroke={light} strokeWidth="4" strokeDasharray="5 6" fill="none" />
    <path d="M0 313l720 26v111H0z" fill={ink} opacity=".6" />
  </g>;
  if (shot === 2) return <g fill={ink}>
    <path d="M0 291l720 32v127H0zM0 318h720v4H0z" />
    {[1, .66, .35].map((size, i) => <g key={i} transform={`translate(${215 + i * 202} 331) scale(${size})`}>
      <path d="M-8 0l-12-148h23L9 0zM-113-213Q-56-28 100-99z" />
      <path d="M-113-213L43-224l57 125M44-230l-52 81" stroke={ink} strokeWidth="5" fill="none" />
    </g>)}
  </g>;
  return <g transform={`translate(${offset} 0)`} fill={ink}>
    <path d="M180 324h422l-66 55H212zM356 248h96v30h-96zM390 193h8v94h-8z" />
    <path d="M209 276h317l44 45H209z" fill="#f5c9da" /><path d="M228 297h284" stroke={ink} strokeWidth="18" strokeDasharray="19 8" />
    <path d="M-30 389h562m-381 9h257M382 219h31" stroke={light} strokeWidth="4" />
  </g>;
}

function Winter({ shot, time }: { shot: number; time: number }) {
  if (shot === 0) return <g fill={ink}>
    <path d="M469 228h34v222h-34zM0 374h720v76H0z" />
    <circle cx="487" cy="192" r="128" fill={light} stroke={ink} strokeWidth="17" />
    {spokes.map((angle) => <path key={angle} d="M487 80v21" transform={`rotate(${angle} 487 192)`} stroke={ink} strokeWidth="7" />)}
    <path d="M484 192V101m6 91 7-73" stroke={ink} strokeWidth="8" /><path d="M487 192v104" transform={`rotate(${time * 6} 487 192)`} stroke={pink} strokeWidth="4" />
  </g>;
  if (shot === 1) return <>{[1, .65, .34].map((size, i) => <g key={i} transform={`translate(${[490, 174, 307][i]} ${[145, 192, 98][i]}) scale(${size})`}>
    {spokes.map((deg) => <path key={deg} transform={`rotate(${deg + time} 0 0)`} d="M0-22v-47m0-13v-27m0-11v-13M-9-42l-14-41m-6-17-8-19" stroke={i === 1 ? blue : light} strokeWidth="5" />)}
  </g>)}</>;
  return <g>
    {spokes.map((deg, i) => <path key={deg} transform={`translate(${deg * 2 + 21} ${90 + deg * 23 % 138}) rotate(${time % 19})`}
      d="M0-19L5-5 21-5 8 4 12 21 0 10-14 19-8 3-20-6-5-5z" fill={i % 2 ? light : pink} />)}
    {shot === 2 && <><path d="M0 314h720v136H0z" fill={ink} /><text x="210" y="296" fontSize="276" fill={pink} stroke={light} strokeWidth="6" fontWeight="bold">90</text></>}
  </g>;
}

// Every composition, even a thumbnail, is a pure function of source tape and second.
export const Frame = memo(function Frame({ tape, time }: { tape: number; time: number }) {
  const id = useId();
  const shot = chapter(tape, time);
  const offset = Math.round(22 * Math.sin(time / 11));
  if (tape === 0 && shot === 1) return <Shoreline position={time / tapes[tape].length} />;
  return <svg aria-hidden="true" viewBox="0 0 720 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" fontFamily="monospace">
    <Sky id={id} tape={tape} offset={offset} />
    {tape === 0 && <Road shot={shot} offset={offset} />}
    {tape === 1 && <><Birds offset={offset} /><Summer shot={shot} time={time} offset={offset} /></>}
    {tape === 2 && <Arcade shot={shot} offset={offset} />}
    {tape === 3 && <Rain shot={shot} time={time} />}
    {tape === 4 && <><Skyline id={id} near={shot === 0 || shot === 2} /><City shot={shot} offset={offset} /></>}
    {tape === 5 && <>{shot !== 3 && <Skyline id={id} near={false} />}<Winter shot={shot} time={time} /></>}
    <defs><pattern id={`${id}r`} width="5" height="5" patternUnits="userSpaceOnUse">
      <path d="M0 0h5" stroke="#0c061f" strokeWidth="2" opacity=".34" />
    </pattern></defs>
    <rect width="720" height="450" fill={`url(#${id}r)`} />
  </svg>;
});
