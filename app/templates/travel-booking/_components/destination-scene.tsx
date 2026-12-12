import type { SceneKind } from "../_data";

/* ------------------------------------------------------------------ */
/* Destination scenes — pure CSS + SVG flat illustration              */
/* ------------------------------------------------------------------ */

export function DestinationScene({ kind }: { kind: SceneKind }) {
  switch (kind) {
    case "kyoto":
      return (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#f7cabf 0%,#ef9fa8 32%,#b56176 60%,#6e3b52 100%)" }} />
          <div className="wf-float absolute left-[62%] top-[24%] h-16 w-16 rounded-full" style={{ background: "radial-gradient(circle at 40% 40%,#ffeede,#ffd6bf 70%)", boxShadow: "0 0 44px 8px rgba(255,214,191,0.55)" }} />
          <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0,150 C60,132 130,142 190,128 C258,113 332,132 400,120 L400,260 L0,260 Z" fill="#8a5266" />
            <path d="M0,182 C80,162 152,180 232,166 C300,154 362,174 400,164 L400,260 L0,260 Z" fill="#5e3450" />
            <g fill="#33203a">
              <path d="M128,198 q72,-16 144,0 l0,10 q-72,-14 -144,0 Z" />
              <path d="M150,206 h12 v54 h-12 Z" />
              <path d="M238,206 h12 v54 h-12 Z" />
              <path d="M144,222 h112 v7 h-112 Z" />
            </g>
            <path d="M0,246 L400,246 L400,260 L0,260 Z" fill="#2a1a30" />
          </svg>
        </>
      );
    case "sahara":
      return (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#fdedc6 0%,#f6bd72 34%,#e08a3e 62%,#a9531f 100%)" }} />
          <div className="wf-float absolute left-1/2 top-[38%] h-20 w-20 -translate-x-1/2 rounded-full" style={{ background: "radial-gradient(circle at 50% 45%,#fff7e2,#ffe4a8 72%)", boxShadow: "0 0 60px 12px rgba(255,220,150,0.5)" }} />
          <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0,168 C120,138 202,176 300,150 C350,137 380,150 400,146 L400,260 L0,260 Z" fill="#cb7a31" />
            <path d="M0,200 C90,174 162,206 252,186 C322,170 372,192 400,184 L400,260 L0,260 Z" fill="#b06026" />
            <path d="M0,238 C110,214 192,240 292,222 C342,213 382,228 400,224 L400,260 L0,260 Z" fill="#8a451b" />
          </svg>
        </>
      );
    case "reykjavik":
      return (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#0c2536 0%,#123a4d 55%,#1c556a 100%)" }} />
          <div className="wf-drift absolute -left-6 top-[18%] h-24 w-[70%] rotate-[-8deg] rounded-full opacity-70 blur-2xl mix-blend-screen" style={{ background: "linear-gradient(90deg,transparent,#79e6c2,transparent)" }} />
          <div className="wf-drift-slow absolute left-[20%] top-[30%] h-20 w-[70%] rotate-[6deg] rounded-full opacity-60 blur-2xl mix-blend-screen" style={{ background: "linear-gradient(90deg,transparent,#63c7e6,transparent)" }} />
          <div className="absolute right-[20%] top-[16%] h-7 w-7 rounded-full" style={{ background: "radial-gradient(circle at 45% 40%,#f4fbff,#cfe6ef 75%)", boxShadow: "0 0 24px 4px rgba(210,235,245,0.45)" }} />
          <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <g className="wf-twinkle" fill="#eaf6fb">
              <circle cx="60" cy="52" r="1.4" />
              <circle cx="140" cy="34" r="1.1" />
              <circle cx="250" cy="60" r="1.3" />
              <circle cx="330" cy="44" r="1" />
              <circle cx="200" cy="30" r="1.2" />
            </g>
            <path d="M0,192 L60,150 L112,186 L172,140 L232,182 L302,150 L360,186 L400,168 L400,260 L0,260 Z" fill="#6f97a3" />
            <path d="M0,216 L70,182 L122,212 L192,174 L252,208 L322,180 L400,212 L400,260 L0,260 Z" fill="#e9f2f4" />
          </svg>
        </>
      );
    case "amalfi":
      return (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#c6e9f4 0%,#83c6e2 46%,#4595bb 74%)" }} />
          <div className="wf-float absolute right-[26%] top-[20%] h-14 w-14 rounded-full" style={{ background: "radial-gradient(circle at 45% 42%,#fff4dc,#ffe6b8 72%)", boxShadow: "0 0 34px 6px rgba(255,235,190,0.55)" }} />
          <div className="absolute inset-x-0 bottom-0 h-[40%]" style={{ background: "linear-gradient(180deg,#2f8ab4 0%,#12547a 100%)" }} />
          <div className="absolute bottom-0 right-[26%] h-[40%] w-10 -translate-x-1/2 opacity-60 blur-[2px]" style={{ background: "linear-gradient(180deg,#ffeecb,transparent)" }} />
          <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0,150 L34,150 L34,260 L0,260 Z" fill="none" />
            <g>
              <path d="M0,116 L58,108 L96,150 L128,214 L0,238 Z" fill="#b3541f" />
              <rect x="14" y="150" width="18" height="16" fill="#f0e2c8" />
              <rect x="40" y="140" width="16" height="15" fill="#efd8b6" />
              <rect x="20" y="176" width="16" height="15" fill="#e9d2ac" />
              <rect x="19" y="153" width="4" height="5" fill="#7c3d17" />
              <rect x="45" y="143" width="4" height="5" fill="#7c3d17" />
            </g>
            <g stroke="#7fc0dc" strokeWidth="2" opacity="0.55">
              <line x1="120" y1="196" x2="200" y2="196" />
              <line x1="240" y1="210" x2="330" y2="210" />
              <line x1="170" y1="224" x2="280" y2="224" />
            </g>
          </svg>
        </>
      );
    case "jaipur":
      return (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#fcdcac 0%,#f0a279 38%,#cf6470 66%,#8f3a5a 100%)" }} />
          <div className="wf-float absolute left-[30%] top-[26%] h-16 w-16 rounded-full" style={{ background: "radial-gradient(circle at 45% 42%,#fff0d6,#ffd7ac 74%)", boxShadow: "0 0 40px 8px rgba(255,210,170,0.5)" }} />
          <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <g fill="#6e2c46">
              <path d="M0,206 L400,206 L400,260 L0,260 Z" />
              <path d="M172,206 C172,172 184,156 200,146 C216,156 228,172 228,206 Z" />
              <rect x="198" y="132" width="4" height="16" />
              <path d="M92,206 C92,186 100,175 110,169 C120,175 128,186 128,206 Z" />
              <rect x="108" y="160" width="3" height="10" />
              <path d="M272,206 C272,186 280,175 290,169 C300,175 308,186 308,206 Z" />
              <rect x="288" y="160" width="3" height="10" />
              <path d="M28,206 L28,190 L40,190 L40,206 Z M360,206 L360,190 L372,190 L372,206 Z" />
            </g>
            <g fill="#8f3a5a">
              <path d="M150,206 q10,-22 20,0 Z" />
              <path d="M230,206 q10,-22 20,0 Z" />
            </g>
          </svg>
        </>
      );
    case "banff":
      return (
        <>
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,#dcefe6 0%,#a3d0bd 42%,#4f9d86 84%)" }} />
          <div className="absolute left-[22%] top-[16%] h-12 w-12 rounded-full opacity-90" style={{ background: "radial-gradient(circle at 45% 42%,#fbfdee,#e7f2d8 76%)", boxShadow: "0 0 30px 6px rgba(240,248,220,0.5)" }} />
          <svg viewBox="0 0 400 260" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path d="M0,152 L84,96 L152,152 L224,90 L302,152 L400,110 L400,210 L0,210 Z" fill="#3f6f63" />
            <g fill="#eef6f2">
              <path d="M224,90 L206,110 L242,110 Z" />
              <path d="M84,96 L70,114 L100,114 Z" />
              <path d="M400,110 L384,126 L400,126 Z" />
            </g>
            <g fill="#234b3b">
              <path d="M40,196 L52,168 L64,196 Z" />
              <path d="M78,198 L92,164 L106,198 Z" />
              <path d="M120,196 L132,170 L144,196 Z" />
              <path d="M262,198 L276,166 L290,198 Z" />
              <path d="M306,196 L318,170 L330,196 Z" />
              <path d="M348,198 L362,164 L376,198 Z" />
            </g>
            <path d="M0,196 L400,196 L400,260 L0,260 Z" fill="#2f7d69" />
            <g stroke="#5aa992" strokeWidth="2" opacity="0.5">
              <line x1="30" y1="222" x2="150" y2="222" />
              <line x1="220" y1="234" x2="360" y2="234" />
            </g>
          </svg>
        </>
      );
  }
}
