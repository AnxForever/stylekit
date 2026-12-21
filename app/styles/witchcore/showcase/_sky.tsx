import { memo } from "react";
import { moonPath } from "@/components/style-preview/styles/witchcore";
import { numerals, plates, stations } from "./_readings";
import s from "./nightjar.module.css";

const spark = "M0-9Q.8-.8 7 0Q.8.8 0 9Q-.8.8-7 0Q-.8-.8 0-9Z";
const starDust = Array.from({ length: 370 }, (_, i) =>
  `M${(i * 383 + i * i * 21) % 1399} ${(i * i * 13 + i * 11) % 739}h.1`).join("");
const rays = Array.from({ length: 72 }, (_, i) => {
  const a = Math.PI * i / 36;
  const length = i % 3 === 0 ? 78 : 58;
  return `M${(Math.cos(a) * 40).toFixed(2)} ${(Math.sin(a) * 40).toFixed(2)}L${(Math.cos(a) * length).toFixed(2)} ${(Math.sin(a) * length).toFixed(2)}`;
}).join("");

export function Moon({ day }: { day: number }) {
  return (
    <svg aria-hidden="true" viewBox="-112 -112 224 224" width="28" height="28">
      <circle r="100" fill="#342342" stroke="#bc9b79" strokeWidth="7" />
      <path d={moonPath(day)} fill="#f2daa5" />
    </svg>
  );
}

export function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 14" width="32" height="14" fill="none" stroke="currentColor">
      <path d={back ? "M31 7H1l7-6M1 7l7 6" : "M1 7h30l-7-6m7 6-7 6"} />
    </svg>
  );
}

export function Eye() {
  return (
    <svg aria-hidden="true" viewBox="0 0 45 48" width="38" height="40" fill="none" stroke="#e0bc7b">
      <path d="M2 24Q23 2 43 24Q23 46 2 24ZM22 3v11M7 8l6 8m25-8-6 8M22 34v11M7 40l6-8m25 8-6-8" />
      <circle cx="22.5" cy="24" r="9" /><circle cx="22.5" cy="24" r="3" fill="#e0bc7b" />
    </svg>
  );
}

function Moth() {
  return (
    <g fill="#291e32" strokeWidth="1.25">
      {[1, -1].map((sign) => (
        <g key={sign} transform={`scale(${sign} 1)`}>
          <path d="M4 2Q12-14 37-21Q70-29 91-47Q94-13 76 0Q59 12 45 12C62 26 26 43 32 61Q10 57 4 2Z" />
          <path d="M3 3Q48-12 90-45M3 3Q48 12 89-29M4 4Q22 14 45 12M5 4Q22 26 30 56M8 6Q34 22 27 39M11 4Q30 10 42 22M14-2Q39-16 54-26M49 2Q70-14 72-29M4-6Q15-30 31-32" fill="none" />
          <path d="M29-10Q60-19 86-39M36 8Q60 6 82-13M18 44Q24 44 32 36" strokeWidth="2.5" fill="none" />
          <circle cx="44" cy="-8" r="9" fill="#d2a46c" /><circle cx="44" cy="-8" r="6" />
          <path d="M34 15l5 6-7 10-2-11zM4-8Q14-30 28-30Q10-26 4-8" fill="#f7da96" />
        </g>
      ))}
      <path d="M0-9Q12-9 0 31Q-12-9 0-9" fill="#d5aa73" /><circle cy="-7" r="5" />
      <path d="M-4 0h8m-8 4h8m-7 4h6m-5 4h4" stroke="#372637" />
    </g>
  );
}

function Sprig() {
  return (
    <g strokeWidth=".9" fill="#171321">
      <path fill="none" d="M0 0Q47-63 32-151M2-6Q46-27 56-66M24-49Q19-80-14-105M35-101Q50-124 54-140" />
      {[[8,-12,-44],[20,-39,31],[46,-37,70],[12,-72,-67],[-2,-91,-35],[34,-88,-30],[36,-108,35],[32,-143,-9],[34,-125,-55],[56,-63,25]].map(([x,y,a]) => (
        <g transform={`translate(${x} ${y}) rotate(${a})`} key={y}>
          <path d="M0 0Q-16-12 0-38Q13-13 0 0ZM0 0V-33M0-6l-5-10M0-13l5-10M0-17l-4-7" />
        </g>
      ))}
      <path d="M25-58Q3-70-17-68M34-116Q21-138 5-143M49-46Q57-55 76-52" fill="none" />
      {[[54,-141],[61,-140],[-16,-68],[-21,-62],[6,-145],[74,-52],[82,-55]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="3" fill="#c9a26c" />)}
    </g>
  );
}

// A two-colour woodcut. Reuse the same tree silhouettes at different depths.
function Cypress() {
  return (
    <g strokeWidth=".9" strokeLinejoin="round">
      <path d="M0 0v-29C-19-37-11-49-17-61L-12-65Q-18-78-11-93L-14-98Q-10-111-9-123T-6-139L-7-145Q-1-158 0-184Q4-157 8-144L6-139Q14-126 10-110Q18-101 13-86Q16-76 15-64Q20-53 11-44Q16-30 0-29" />
      <path fill="none" d="M0-28V-153M0-40Q10-45 11-62M0-48Q-11-55-10-82M0-58Q9-63 9-91M0-71Q-8-86-7-107M0-88Q10-97 6-119M0-109Q-6-119-4-138M0-125L4-142" />
    </g>
  );
}

export const Frontispiece = memo(function Frontispiece() {
  return (
    <>
      <svg className={s.sky} viewBox="0 0 1400 760" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#e0b473" aria-hidden="true">
        <path d={starDust} strokeWidth="1.8" strokeLinecap="round" opacity=".65" />
        <g opacity=".42" strokeWidth=".85">
          <circle cx="700" cy="411" r="340" />
          <circle cx="700" cy="411" r="348" strokeDasharray="1 7" strokeWidth="4" />
          <circle cx="700" cy="411" r="428" />
          <ellipse cx="700" cy="413" rx="685" ry="305" transform="rotate(15 700 413)" strokeDasharray="2 6" />
          <ellipse cx="700" cy="413" rx="685" ry="305" transform="rotate(-15 700 413)" />
          <path d="M700 0v70M50 123l81 31 91-49 46 94 84-3 54 59M1060 273l54-97 44 29 80-65 49 17 78-87M127 392l67-68 51 42 69-48M1108 351l68 45 41-17 75 39" />
        </g>
        <g fill="#f9d396" stroke="none">
          {[[50,123],[131,154],[222,105],[268,199],[352,196],[406,255],[1060,273],[1114,176],[1158,205],[1238,140],[1287,157],[1365,70],[127,392],[194,324],[245,366],[314,318],[1108,351],[1176,396],[1217,379],[1292,418],[700,71],[474,103],[926,103]].map(([x,y], i) => (
            <path key={x} d={spark} transform={`translate(${x} ${y}) scale(${i % 3 ? .72 : 1.6})`} />
          ))}
        </g>
      </svg>
      <svg className={s.valley} viewBox="0 0 1400 470" preserveAspectRatio="none" aria-hidden="true" stroke="#b59577">
        <defs>
          <pattern id="nightjar-ridge" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(31)">
            <path d="M1 0v6" strokeWidth=".9" opacity=".55" />
          </pattern>
          <g id="nightjar-cypress"><Cypress /></g>
          <g id="nightjar-bank">
            <path d="M-20 90l62-20 37 31 37-9 38 53 64-15 86 58 46-8 77 37 20-12 52 39 40-17 97 55 50-2 64 56H0Z" fill="#38243f" />
            <path d="M0 138l40-65 15 30 28 22 33-33-4 62 13 24 28-27-17 70 78-89-15 50 21-13 31 58 53-39-25 55 72-59 58 57 39-35 18 46 67-19-24 45 30-19 69 49 95-15 37 55H0Z" fill="url(#nightjar-ridge)" strokeOpacity=".5" />
            <path d="M0 142Q113 174 203 228T383 254Q410 240 462 271T561 286L700 349H0Z" fill="#211930" />
            <path d="M0 172Q113 186 211 241T381 266Q415 250 462 281T557 295M18 208Q113 211 208 255T373 277Q420 259 458 291T528 301" fill="none" opacity=".4" />
          </g>
        </defs>
        <g strokeWidth="1" opacity=".85">
          <use href="#nightjar-bank" /><use href="#nightjar-bank" transform="translate(1400 24) scale(-1 .93)" />
        </g>
        <path d="M0 331H1400V480H0Z" fill="#1c172a" />
        <g strokeWidth="1.2" opacity=".6">
          {Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${590 + (i * 31) % 80} ${336 + i * 5}h${68 + (i * 49) % 94}m28 0h41m-285 0h37`} />)}
        </g>
        <g fill="#120f1d" stroke="#87694f">
          {[[0,312,1.58],[44,335,1.7],[92,300,1.24],[143,309,1.08],[205,335,1.45],[230,320,1.12],[267,325,.68],[293,330,.83],[360,348,.62],[383,348,.58],[420,345,.34],[972,349,.51],[995,342,.66],[1014,365,.63],[1061,348,.8],[1215,336,1.18],[1252,307,1.06],[1310,288,1.32],[1348,302,1.7],[1390,330,1.5]].map(([x,y,scale]) => (
            <use key={x} href="#nightjar-cypress" transform={`translate(${x} ${y}) scale(${scale})`} />
          ))}
          <path d="M1090 338l6-136-9-11h96l-10 11 10 136zM1091 191l7-9h75l7 9M1098 182l38-91 37 91zM1136 91V64M1129 71h14M1123 182l13-91 15 91M1096 202h77M1095 250h80m-80 4h80" />
          <path fill="#f7cf87" d="M1129 237v-17q0-7 6-9 7 3 7 9v17zm-21-2v-14q0-7 5-9 4 2 4 9v14zm43 0v-14q0-7 5-9 4 2 4 9v14z" />
          <path d="M1121 330v-37a14 14 0 0 1 28 0v37m-46-71-3 55m67-55 3 55M0 242Q67 257 112 308Q175 284 300 320Q337 342 415 338L552 364 335 399 650 478H0ZM1400 244Q1330 265 1213 300Q1150 319 1106 312Q1080 333 986 332L866 362 1127 407 773 478H1400Z" />
        </g>
        <path d="M0 337Q166 364 383 431T750 458Q1106 413 1400 349V480H0Z" fill="#0d0b14" stroke="none" />
        {[1,-1].map((sign) => (
          <g key={sign} transform={`translate(${sign === 1 ? 35 : 1365} 478) scale(${sign * 1.6} 1.6)`}>
            <Sprig /><g transform="rotate(51) scale(1.1)"><Sprig /></g>
            <g transform="translate(185 2) rotate(67) scale(.7)"><Sprig /></g>
          </g>
        ))}
      </svg>
    </>
  );
});

export function Crest() {
  return (
    <svg className={s.crest} viewBox="-155 -85 310 158" stroke="#efcb86" fill="none" aria-hidden="true">
      <path d={rays} strokeWidth=".8" opacity=".68" />
      <circle r="49" strokeDasharray="2 5" />
      <path d="M-152 0h46M106 0h46" /><path d={spark} fill="#efd198" transform="translate(-112 0)" /><path d={spark} fill="#efd198" transform="translate(112 0)" />
      <Moth />
    </svg>
  );
}

const configurations = [
  [[-10,-63],[8,-65],[2,-54],[-2,-24],[11,1],[-30,20],[26,34],[2,69]],
  [[-84,-37],[-44,-8],[0,-7],[44,-8],[84,-37]],
  [[-69,-48],[-18,-32],[47,-58],[-18,-32],[8,-3],[46,19],[32,59],[-12,50],[8,-3]],
  [[-79,-44],[-2,-36],[21,-4],[46,4],[68,8],[46,4],[14,22],[-55,53]],
];

function Figures() {
  return (
    <defs>
      <g id="nightjar-0" fill="#191427" strokeLinejoin="round">
        <path d="M-9-62c-8-13 16-19 15-4S-4-58 2-53L8 19 1 73-5 21 0-49M0-42C-34-51-32-15-55-13S-86-27-68-33M4-48C18-33 37-54 45-35S23-4 46-4Q72-3 70-24" fill="none" />
        <ellipse cy="27" rx="41" ry="11" transform="rotate(10)" />
        <path d="M-27 20Q-17-29-2-39Q13-30 23 28Q-10 34-27 20Z" />
        <path d="M-25 15Q0 25 22 19M-21 5Q-11 17 20 14M-20-1Q6 8 19 5M-17-8Q3-4 16-2M-15-14Q-8-9 13-11M-9-23L8-18M-7-30L6-26M-4 36L1 68 5 38" fill="none" />
      </g>
      <g id="nightjar-1"><Moth /></g>
      <g id="nightjar-2" fill="#191427">
        <path d="M-75-57Q-30-25-8-37T61-57M-72-47Q-26-19-3-32Q13-34 13-4M8-4Q9-37-22-28M-18-32Q-50-20-58 6M32-43Q51-46 74-20Q41-22 32-43M-21-34Q-5-71 25-66Q10-43-21-34Z" />
        <path d="M9-9C-9-7-2 10-17 25C-43 58 9 81 39 54C63 30 32 22 26 5Q20-11 9-9Z" />
        <path d="M13-4Q15 16 36 30T20 59M19-1C25 22 57 31 32 51M-9 25Q-31 55 4 60M-42-17Q-80-22-70 36Q-40 27-42-17M-42-17L-70 36M-21-34L19-62M31-43L65-25" fill="none" />
      </g>
      <g id="nightjar-3" fill="#191427" strokeLinejoin="round">
        <path d="M-66 48L-8 4Q-30-9-39-20T-90-55Q-11-52 26-15Q46-31 64-4L85 6 65 8Q58 28 19 24L-48 62Z" />
        <path d="M19 3Q-14-24-74-49M10 5Q-18-16-59-35M1 7Q-36-9-44-23M-57 53L8 14M-49 56L2 22M62-7Q31-18 29 3T56 17M39-12Q24-32-6-33M64 6L46 4 53 10M28 9l-14 3m17 2-11 5m15-3-6 5" fill="none" />
        <circle cx="50" cy="-5" r="4" /><circle cx="50" cy="-5" r="1.7" fill="#e0bc7b" />
      </g>
    </defs>
  );
}

function MoonPool() {
  return (
    <>
      <path d="M103 55A34 34 0 1 0 120 111Q73 106 103 55Z" fill="#efd295" />
      <path d="M92 54A34 34 0 0 0 111 115M84 58Q62 87 99 116M77 64Q59 84 86 111" stroke="#825a4e" fill="none" />
      <path d={spark} transform="translate(107 86)" fill="#f4cd80" />
      <g fill="#22192d" strokeWidth="1.6">
        <g transform="translate(45 174) scale(.51)"><Cypress /></g>
        <g transform="translate(59 169) scale(.32)"><Cypress /></g>
        <g transform="translate(134 175) scale(.55)"><Cypress /></g>
        <g transform="translate(116 171) scale(.29)"><Cypress /></g>
      </g>
      <path d="M75 176Q89 169 105 176L79 177 108 179H73L109 181 76 182 106 184 78 185 99 187 86 189H95" fill="#f5d79a" />
    </>
  );
}

function PouringStar() {
  return (
    <>
      <path d="M90 38l6 30 20-15-13 20 27 4-27 5 13 20-20-14-6 46-6-46-20 14 14-20-28-5 28-4-14-20 20 15Z" fill="#e8c37c" />
      <path d="M90 40V78L65 55 90 77 52 77 90 78 65 100 90 78V133L96 88 90 78 115 100 91 78 129 77 91 77 115 55 91 77Z" stroke="#7d543c" />
      <circle cx="90" cy="77" r="5" fill="#f9e6b8" />
      <g transform="rotate(-48 95 145)" strokeWidth="1" fill="#251931">
        <path d="M106 129Q138 113 130 139T106 160V155Q122 148 124 137T106 136Z" />
        <path d="M79 109Q92 121 82 131C63 142 73 163 85 170L81 175H114L109 170C122 155 127 140 110 131Q100 124 114 109ZM79 109H114M84 116H109M86 124H106M82 131H110M75 139H117M74 148H119M85 170H109M83 162H115" />
        <path d="M77 141l5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5M79 151l5 8m1-8 4 8m3-8 2 8m4-8v8m5-8-1 8m6-8-2 8m7-8-3 8" />
      </g>
      <path d="M58 132Q44 129 48 154T44 179M58 134Q48 133 50 153T51 180M59 136Q51 138 55 154T56 181M59 138Q56 142 61 161T65 180M40 183Q55 185 72 182M35 186Q49 189 75 185" fill="none" strokeWidth="1.3" />
    </>
  );
}

function BrokenTower() {
  return (
    <>
      <path d="M57 172L66 99 57 92V77H68V85H78V77H89L80 99 89 111 84 122 102 98 96 88 102 77H108V85H117V77H124V92L115 99 124 172Z" fill="#201729" strokeWidth="1.1" />
      <path d="M88 77L104 49 91 56 106 28 119 31 100 51 116 44 97 76 92 88 99 98 85 119 91 111 84 98Z" fill="#f7db8e" />
      <path d="M66 99h14m22 0h13M65 104h19m13 0h19M64 121h53M63 126h55M61 134h58M60 141h60M59 150h62M58 159h64M74 105v16m35-16v16M71 126v8m9-8v8m12-8v8m13-8v8m7 0v7m-15-7v7m-13-7v7m-19-7v7m6 0v9m42-9v9m-8 0v9m-42-9v9m12 0v10m39-10v10" />
      <path d="M78 171V149a11 11 0 0 1 22 0V171ZM81 119v-8a4 4 0 0 1 8 0v8Z" fill="#edc889" />
      <path d="M79 171H100L119 201H48ZM73 177h31M67 183h41M60 190h53M52 197h64" fill="#2d1c30" />
      <path d="M32 108L44 113 41 107 54 110M126 120L138 115 134 121 147 119M46 124L53 125 50 121 59 124" />
    </>
  );
}

export function Bookplate({ card }: { card: number }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 180 250" fill="none" stroke="#dbc188" strokeWidth=".65" strokeLinejoin="round">
      <defs>
        <pattern id="nightjar-hatching" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(36)">
          <path d="M1 0v3" opacity=".72" />
        </pattern>
        <clipPath id="nightjar-arch"><path d="M18 201V98a72 72 0 1 1 144 0V201Z" /></clipPath>
      </defs>
      <path d="M1 1H179V249H1Z" fill={["#251933", "#271e34", "#18232c"][card]} />
      <path d="M5 5H175V245H5ZM9 9H171V241H9ZM13 201V96a77 77 0 0 1 154 0V201ZM18 201V98a72 72 0 1 1 144 0V201Z" />
      <path d="M15 201V96a75 75 0 0 1 150 0V201" strokeDasharray=".5 2.5" strokeWidth="2" />
      <g clipPath="url(#nightjar-arch)">
        <path d={rays} transform={`translate(90 ${card === 1 ? 77 : 87})`} strokeWidth=".45" opacity=".78" />
        <circle cx="90" cy={card === 1 ? 77 : 87} r="44" strokeDasharray=".6 2" />
        <path d={starDust} transform="translate(22 30) scale(.101 .17)" strokeWidth="5" strokeLinecap="round" />
        <path d="M15 112L36 128 50 123 66 138 74 134 96 148 112 136 119 140 135 126 148 131 163 119V164H15Z" fill="#39253c" />
        <path d="M16 118L37 143 49 126 70 145 75 137 100 154 110 144 124 150 134 129 148 149 165 126V163H16Z" fill="url(#nightjar-hatching)" />
        {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M17 ${164 + i * 3}h${37 + i % 5 * 6}m6 0h28m12 0h72`} opacity=".5" />)}
        {card === 0 ? <MoonPool /> : card === 1 ? <PouringStar /> : <BrokenTower />}
        <path d="M16 148L42 159 68 166 40 178 72 201H16ZM164 149L147 162 115 172 136 181 105 201H164Z" fill="#1b1324" />
        <g transform="translate(20 209) rotate(18) scale(.36)" strokeWidth="1.5"><Sprig /></g>
        <g transform="translate(160 209) rotate(-18) scale(-.36 .36)"><Sprig /></g>
      </g>
      <path d="M9 206H171M16 224h35m78 0h35M16 227h27m94 0h27" />
      {[[22,25],[158,25],[55,224],[125,224]].map(([x,y]) => <path key={x} d={spark} fill="#e8c78a" transform={`translate(${x} ${y}) scale(.64)`} />)}
      <text x="91" y="230" fontFamily="serif" fontSize="17" letterSpacing="2" textAnchor="middle" fill="#f6e0af" stroke="none">{plates[card].numeral}</text>
    </svg>
  );
}
const points = [[184,139],[416,139],[416,343],[184,343]];

export function Chart({ active, choose, zh }: { active: number; choose: (station: number) => void; zh: boolean }) {
  return (
    <div className={s.map}>
      <svg viewBox="0 0 600 500" aria-hidden="true" fill="none" stroke="#c9a574">
        <Figures />
        <ellipse cx="300" cy="250" rx="292" ry="238" />
        <ellipse cx="300" cy="250" rx="286" ry="232" strokeWidth="4" strokeDasharray="1 5" />
        <ellipse cx="300" cy="250" rx="278" ry="225" />
        <g opacity=".34" strokeWidth=".85">
          <path d={starDust} transform="translate(32 61) scale(.38 .51)" strokeLinecap="round" strokeWidth="4" />
          <path d="M0 250H600M300 0V500M78 113Q300 336 522 113M78 387Q300 164 522 387" />
          {[65,154,224].map((r) => <ellipse key={r} cx="300" cy="250" rx={r} ry="225" />)}
          {[55,137,180].map((r) => <ellipse key={r} cx="300" cy="250" rx="278" ry={r} />)}
        </g>
        <circle cx="300" cy="250" r="30" fill="#191427" />
        <path d="M300 198l6 46 46 6-46 6-6 46-6-46-46-6 46-6z" fill="#b5895c" />
        <path d={spark} transform="translate(300 250) scale(2)" fill="#fff3c2" />
        {points.map(([x,y], i) => (
          <g key={x + ":" + y} transform={`translate(${x} ${y})`} className={s.constellation} data-active={i === active}>
            <use href={`#nightjar-${i}`} strokeWidth="1.35" />
            <polyline points={configurations[i].map((p) => p.join(",")).join(" ")} stroke="#fff1c9" strokeDasharray="3 3" />
            {configurations[i].map(([px,py], j) => (
              <path key={j} d={spark} fill="#fff5ce" transform={`translate(${px} ${py}) scale(${j % 2 ? .64 : .95})`} />
            ))}
          </g>
        ))}
      </svg>
      {points.map(([x,y], i) => (
        <button key={numerals[i]} type="button" style={{ left: `${x / 6}%`, top: `${y / 5}%` }} aria-pressed={active === i}
          aria-label={zh ? `${stations[i].name[1]}，跳至第 ${i * 7 + 1} 夜` : `${stations[i].name[0]}, go to night ${i * 7 + 1}`}
          onClick={() => choose(i * 7)}>
          <span>{numerals[i]}</span>
        </button>
      ))}
    </div>
  );
}
