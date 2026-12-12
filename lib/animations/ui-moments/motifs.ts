// Adapted from UI Moments gallery/loaders/{originals,motifs}.mjs.
// https://github.com/guanmo-ai/ui-moments/tree/a82d4693aa965034e676f0abf3bd4fcbdac8243c/gallery/loaders
// Only the original MIT motifs are included. See LICENSE and exported code.
export interface Motif {
  className: string;
  parts: string[];
  css: string;
}

export const motifs: Record<string, Motif> = {
  "paper-fold-loader": {
    className: "um-paper-fold",
    parts: ["leaf leaf-back","leaf leaf-middle","leaf leaf-front"],
    css: `
.um-paper-fold {
  display: grid;
  place-items: center;
  perspective: calc(var(--size) * 1.7);
  transform-style: preserve-3d;
}
.um-paper-fold .leaf {
  grid-area: 1 / 1;
  width: 55%;
  height: 65%;
  border: 1px solid currentColor;
  border-radius: 8% 18% 16% 9%;
  background: color-mix(in srgb, currentColor var(--ink), transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 16%, transparent);
  transform-origin: 8% 88%;
  transform: translate(18%, var(--shift)) rotateZ(-38deg) rotateY(0deg);
  animation: um-open-leaf var(--period) cubic-bezier(.58,.03,.24,.99) var(--delay) infinite;
}
.um-paper-fold .leaf-back { --shift: 14%; --delay: -0.03s; --ink: 20%; }
.um-paper-fold .leaf-middle { --shift: 0%; --delay: calc(var(--period) * -.065); --ink: 37%; }
.um-paper-fold .leaf-front { --shift: -14%; --delay: calc(var(--period) * -.13); --ink: 67%; }
.um-paper-fold .leaf-front::after {
  content: '';
  position: absolute;
  inset: 16% 20% 66%;
  border-block: 1px solid currentColor;
  opacity: .55;
}
@keyframes um-open-leaf {
  0%, 15%, 90%, 100% { transform: translate(18%, var(--shift)) rotateZ(-38deg) rotateY(0deg); }
  49% { transform: translate(22%, calc(var(--shift) * 1.55 - 12%)) rotateZ(-52deg) rotateY(-68deg); }
  72% { transform: translate(18%, var(--shift)) rotateZ(-34deg) rotateY(8deg); }
}
`,
  },
  "signal-return-loader": {
    className: "um-signal-return",
    parts: ["route route-out","route route-back","terminal terminal-start","terminal terminal-end","signal"],
    css: `
.um-signal-return .route {
  position: absolute;
  inset: 0;
  background: currentColor;
  clip-path: var(--rail);
  opacity: .28;
}
.um-signal-return .route-out { --rail: polygon(10% 61%, 30.5% 61%, 57.5% 28%, 90% 28%, 90% 30%, 58.5% 30%, 31.5% 63%, 10% 63%); }
.um-signal-return .route-back { --rail: polygon(10% 72%, 39.5% 72%, 66.5% 39%, 90% 39%, 90% 41%, 67.5% 41%, 40.5% 74%, 10% 74%); }
.um-signal-return .terminal {
  position: absolute;
  top: var(--top);
  left: var(--left);
  width: 13%;
  aspect-ratio: 1;
  border-radius: 50%;
  border: 1px solid currentColor;
  transform: translate(-50%, -50%);
  animation: um-return-ping var(--period) ease-out var(--delay) infinite;
}
.um-signal-return .terminal-start { --top: 67.5%; --left: 10%; --delay: 0s; }
.um-signal-return .terminal-end { --top: 34.5%; --left: 90%; --delay: calc(var(--period) * -.5); }
.um-signal-return .signal {
  position: absolute;
  inset: 0 auto auto 0;
  width: 12%;
  height: 5%;
  border-radius: 50%;
  background: currentColor;
  offset-path: polygon(10% 62%, 31% 62%, 58% 29%, 90% 29%, 90% 40%, 67% 40%, 40% 73%, 10% 73%);
  animation: um-return-trip var(--period) linear infinite;
}
@keyframes um-return-trip {
  0%, 8% { offset-distance: 0%; }
  48%, 58% { offset-distance: 50%; }
  96%, 100% { offset-distance: 100%; }
}
@keyframes um-return-ping {
  0%, 88% { transform: translate(-50%, -50%) scale(.8); opacity: .8; }
  18%, 76% { transform: translate(-50%, -50%) scale(1.6); opacity: .18; }
}
`,
  },
  "tide-ring-loader": {
    className: "um-tide-ring",
    parts: ["track","arc"],
    css: `
@property --um-sweep { syntax: '<percentage>'; inherits: false; initial-value: 10%; }
.um-tide-ring .track, .um-tide-ring .arc {
  position: absolute;
  inset: 12%;
  border-radius: 50%;
  border: calc(var(--size) * .08) solid currentColor;
}
.um-tide-ring .track { opacity: .16; }
.um-tide-ring .arc {
  -webkit-mask: conic-gradient(#000 var(--um-sweep), transparent 0);
  mask: conic-gradient(#000 var(--um-sweep), transparent 0);
  animation: um-tide-sweep var(--period) cubic-bezier(.55,.1,.35,.95) infinite, um-tide-turn calc(var(--period) * 1.5) linear infinite;
}
@keyframes um-tide-sweep { 0%, 100% { --um-sweep: 8%; } 50% { --um-sweep: 72%; } }
@keyframes um-tide-turn { to { transform: rotate(1turn); } }
`,
  },
  "stack-blocks-loader": {
    className: "um-stack-blocks",
    parts: ["block block-1","block block-2","block block-3"],
    css: `
.um-stack-blocks .block {
  position: absolute;
  left: 32%;
  width: 36%;
  height: 18%;
  border-radius: 12%;
  background: currentColor;
  bottom: var(--rest);
  animation: um-stack-drop var(--period) cubic-bezier(.5,0,.3,1) infinite;
  animation-delay: var(--delay);
  opacity: 0;
}
.um-stack-blocks .block-1 { --rest: 18%; --delay: 0s; }
.um-stack-blocks .block-2 { --rest: 40%; --delay: calc(var(--period) * .12); }
.um-stack-blocks .block-3 { --rest: 62%; --delay: calc(var(--period) * .24); }
.um-stack-blocks .block-2 { filter: opacity(.72); }
.um-stack-blocks .block-3 { filter: opacity(.48); }
@keyframes um-stack-drop {
  0% { transform: translateY(-120%); opacity: 0; }
  10% { opacity: 1; }
  22% { transform: translateY(0) scale(1.08, .86); opacity: 1; }
  30%, 66% { transform: translateY(0); opacity: 1; }
  86%, 100% { transform: translateX(160%); opacity: 0; }
}
`,
  },
  "metronome-dot-loader": {
    className: "um-metronome-dot",
    parts: ["wall wall-left","wall wall-right","dot"],
    css: `
.um-metronome-dot .wall {
  position: absolute;
  top: 30%;
  width: 5%;
  height: 40%;
  border-radius: 100px;
  background: currentColor;
  opacity: .35;
}
.um-metronome-dot .wall-left { left: 14%; animation: um-meter-hit var(--period) ease-out infinite; }
.um-metronome-dot .wall-right { right: 14%; animation: um-meter-hit var(--period) ease-out calc(var(--period) * -.5) infinite; }
.um-metronome-dot .dot {
  position: absolute;
  top: 41%;
  left: 21%;
  width: 18%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: currentColor;
  animation: um-meter-swing var(--period) cubic-bezier(.45,0,.55,1) infinite;
}
@keyframes um-meter-swing {
  0% { transform: translateX(0) scale(.78, 1.16); transform-origin: left; }
  8% { transform: translateX(0) scale(1); }
  42% { transform: translateX(255%) scale(1); }
  50% { transform: translateX(255%) scale(.78, 1.16); }
  58% { transform: translateX(255%) scale(1); }
  92% { transform: translateX(0) scale(1); }
  100% { transform: translateX(0) scale(.78, 1.16); }
}
@keyframes um-meter-hit { 0%, 12% { opacity: .9; transform: scaleY(1.15); } 30%, 100% { opacity: .35; transform: none; } }
`,
  },
  "rising-words-loader": {
    className: "um-rising-words",
    parts: ["ch ch-0","ch ch-1","ch ch-2","ch ch-3","ch ch-4","ch ch-5","ch ch-6"],
    css: `
.um-rising-words {
  display: flex;
  align-items: center;
  justify-content: center;
  width: calc(var(--size) * 1.5);
  font: 600 calc(var(--size) * .22) / 1 system-ui, -apple-system, 'Segoe UI', sans-serif;
  letter-spacing: .01em;
}
.um-rising-words .ch { animation: um-words-rise var(--period) cubic-bezier(.3,.7,.3,1) infinite; }
.um-rising-words .ch-0 { animation-delay: calc(var(--period) * 0.00); }
.um-rising-words .ch-0::before { content: 'L'; }
.um-rising-words .ch-1 { animation-delay: calc(var(--period) * 0.07); }
.um-rising-words .ch-1::before { content: 'o'; }
.um-rising-words .ch-2 { animation-delay: calc(var(--period) * 0.14); }
.um-rising-words .ch-2::before { content: 'a'; }
.um-rising-words .ch-3 { animation-delay: calc(var(--period) * 0.21); }
.um-rising-words .ch-3::before { content: 'd'; }
.um-rising-words .ch-4 { animation-delay: calc(var(--period) * 0.28); }
.um-rising-words .ch-4::before { content: 'i'; }
.um-rising-words .ch-5 { animation-delay: calc(var(--period) * 0.35); }
.um-rising-words .ch-5::before { content: 'n'; }
.um-rising-words .ch-6 { animation-delay: calc(var(--period) * 0.42); }
.um-rising-words .ch-6::before { content: 'g'; }
@keyframes um-words-rise {
  0%, 50%, 100% { transform: translateY(0); opacity: .4; }
  20% { transform: translateY(-22%); opacity: 1; }
  32% { transform: translateY(4%); opacity: .85; }
}
`,
  },
  "dot-field-loader": {
    className: "um-dot-field",
    parts: ["cell cell-0","cell cell-1","cell cell-2","cell cell-1","cell cell-2","cell cell-3","cell cell-2","cell cell-3","cell cell-4"],
    css: `
.um-dot-field {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9%;
  padding: 20%;
}
.um-dot-field .cell {
  border-radius: 50%;
  background: currentColor;
  aspect-ratio: 1;
  animation: um-field-wave var(--period) ease-in-out infinite;
}
.um-dot-field .cell-1 { animation-delay: calc(var(--period) * .1); }
.um-dot-field .cell-2 { animation-delay: calc(var(--period) * .2); }
.um-dot-field .cell-3 { animation-delay: calc(var(--period) * .3); }
.um-dot-field .cell-4 { animation-delay: calc(var(--period) * .4); }
@keyframes um-field-wave { 0%, 60%, 100% { transform: scale(.45); opacity: .35; } 25% { transform: scale(1); opacity: 1; } }
`,
  },
  "sand-turn-loader": {
    className: "um-sand-turn",
    parts: ["cap cap-top","cap cap-bottom","bulb bulb-top","bulb bulb-bottom","sand sand-top","sand sand-bottom","stream"],
    css: `
.um-sand-turn { animation: um-sand-flip var(--period) cubic-bezier(.6,0,.3,1) infinite; }
.um-sand-turn .cap { position: absolute; left: 24%; right: 24%; height: 7%; border-radius: 100px; background: currentColor; }
.um-sand-turn .cap-top { top: 14%; }
.um-sand-turn .cap-bottom { bottom: 14%; }
.um-sand-turn .bulb { position: absolute; left: 29%; right: 29%; height: 29%; background: currentColor; opacity: .2; }
.um-sand-turn .bulb-top { top: 21%; clip-path: polygon(0 0, 100% 0, 58% 100%, 42% 100%); }
.um-sand-turn .bulb-bottom { bottom: 21%; clip-path: polygon(42% 0, 58% 0, 100% 100%, 0 100%); }
.um-sand-turn .sand { position: absolute; left: 33%; right: 33%; background: currentColor; }
.um-sand-turn .sand-top {
  top: 23%;
  height: 25%;
  clip-path: polygon(0 0, 100% 0, 50% 100%);
  transform-origin: bottom;
  animation: um-sand-drain var(--period) linear infinite;
}
.um-sand-turn .sand-bottom {
  bottom: 21%;
  height: 25%;
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  transform-origin: bottom;
  animation: um-sand-fill var(--period) linear infinite;
}
.um-sand-turn .stream { position: absolute; left: 49%; width: 2%; top: 49%; height: 28%; background: currentColor; animation: um-sand-stream var(--period) linear infinite; }
@keyframes um-sand-drain { 0% { transform: scale(1); } 70%, 100% { transform: scale(0); } }
@keyframes um-sand-fill { 0% { transform: scale(0); } 70%, 100% { transform: scale(1); } }
@keyframes um-sand-stream { 0%, 68% { opacity: .8; } 70%, 100% { opacity: 0; } }
@keyframes um-sand-flip { 0%, 72% { transform: rotate(0); } 100% { transform: rotate(.5turn); } }
`,
  },
  "draft-card-loader": {
    className: "um-draft-card",
    parts: ["avatar","line line-1","line line-2","line line-3"],
    css: `
.um-draft-card { width: calc(var(--size) * 1.6); }
.um-draft-card > * {
  position: absolute;
  background: linear-gradient(90deg, color-mix(in srgb, currentColor 18%, transparent) 30%, color-mix(in srgb, currentColor 42%, transparent) 50%, color-mix(in srgb, currentColor 18%, transparent) 70%) 0 0 / 300% 100%;
  animation: um-draft-shine var(--period) ease-in-out infinite;
}
.um-draft-card .avatar { left: 10%; top: 24%; width: 18%; aspect-ratio: 1; border-radius: 50%; }
.um-draft-card .line { left: 36%; height: 9%; border-radius: 100px; }
.um-draft-card .line-1 { top: 26%; width: 40%; }
.um-draft-card .line-2 { top: 46%; width: 54%; left: 10%; animation-delay: calc(var(--period) * .08); }
.um-draft-card .line-3 { top: 63%; width: 38%; left: 10%; animation-delay: calc(var(--period) * .16); }
@keyframes um-draft-shine { from { background-position: 100% 0; } to { background-position: 0 0; } }
`,
  },
  "clock-hands-loader": {
    className: "um-clock-hands",
    parts: ["face","tick tick-1","tick tick-2","tick tick-3","tick tick-4","hand hand-hour","hand hand-minute","pin"],
    css: `
.um-clock-hands .face { position: absolute; inset: 14%; border-radius: 50%; border: calc(var(--size) * .045) solid currentColor; opacity: .3; }
.um-clock-hands .tick { position: absolute; left: 48.5%; top: 20%; width: 3%; height: 8%; border-radius: 100px; background: currentColor; transform-origin: 50% 375%; transform: rotate(var(--r)); animation: um-clock-tick calc(var(--period) * 4) steps(1) var(--d) infinite; opacity: .3; }
.um-clock-hands .tick-1 { --r: 0deg; --d: 0s; }
.um-clock-hands .tick-2 { --r: 90deg; --d: calc(var(--period) * -3); }
.um-clock-hands .tick-3 { --r: 180deg; --d: calc(var(--period) * -2); }
.um-clock-hands .tick-4 { --r: 270deg; --d: calc(var(--period) * -1); }
.um-clock-hands .hand { position: absolute; left: 48%; bottom: 50%; width: 4%; border-radius: 100px; background: currentColor; transform-origin: 50% 100%; }
.um-clock-hands .hand-minute { height: 30%; animation: um-clock-spin var(--period) linear infinite; }
.um-clock-hands .hand-hour { height: 20%; opacity: .7; animation: um-clock-spin calc(var(--period) * 4) steps(4) infinite; }
.um-clock-hands .pin { position: absolute; inset: 46%; border-radius: 50%; background: currentColor; }
@keyframes um-clock-spin { to { transform: rotate(1turn); } }
@keyframes um-clock-tick { 0% { opacity: 1; } 25%, 100% { opacity: .3; } }
`,
  },
  "orbit-pair-loader": {
    className: "um-orbit-pair",
    parts: ["path","star star-a","star star-b"],
    css: `
.um-orbit-pair .path { position: absolute; inset: 18%; border-radius: 50%; border: calc(var(--size) * .03) solid currentColor; opacity: .2; }
.um-orbit-pair .star { position: absolute; inset: 0; animation: um-pair-turn var(--period) cubic-bezier(.45,.05,.55,.95) infinite; }
.um-orbit-pair .star::before { position: absolute; top: 12%; left: 50%; width: 16%; aspect-ratio: 1; margin-left: -8%; content: ''; border-radius: 50%; background: currentColor; animation: um-pair-size calc(var(--period) / 2) ease-in-out infinite; }
.um-orbit-pair .star-b { animation-direction: reverse; }
@keyframes um-pair-turn { to { transform: rotate(1turn); } }
@keyframes um-pair-size { 0%, 100% { transform: scale(1); } 50% { transform: scale(.55); } }
`,
  },
  "level-bars-loader": {
    className: "um-level-bars",
    parts: ["bar bar-0","bar bar-1","bar bar-2","bar bar-3","bar bar-4"],
    css: `
.um-level-bars { display: flex; align-items: center; justify-content: center; gap: 7%; }
.um-level-bars .bar { width: 9%; height: 60%; border-radius: 100px; background: currentColor; transform-origin: center; animation: um-level var(--period) ease-in-out infinite; }
.um-level-bars .bar-0 { animation-delay: calc(var(--period) * -.5); }
.um-level-bars .bar-1 { animation-delay: calc(var(--period) * -.2); }
.um-level-bars .bar-2 { animation-delay: calc(var(--period) * -.7); }
.um-level-bars .bar-3 { animation-delay: calc(var(--period) * -.35); }
.um-level-bars .bar-4 { animation-delay: calc(var(--period) * -.9); }
@keyframes um-level { 0%, 100% { transform: scaleY(.25); } 30% { transform: scaleY(1); } 60% { transform: scaleY(.5); } }
`,
  },
  "square-lap-loader": {
    className: "um-square-lap",
    parts: ["frame","runner"],
    css: `
.um-square-lap .frame { position: absolute; inset: 22%; border: calc(var(--size) * .035) solid currentColor; border-radius: 12%; opacity: .25; }
.um-square-lap .runner { position: absolute; top: 15%; left: 15%; width: 14%; aspect-ratio: 1; border-radius: 22%; background: currentColor; animation: um-lap var(--period) cubic-bezier(.6,0,.4,1) infinite; }
@keyframes um-lap {
  0%, 6% { transform: translate(0, 0); }
  25%, 31% { transform: translate(400%, 0) rotate(90deg); }
  50%, 56% { transform: translate(400%, 400%) rotate(180deg); }
  75%, 81% { transform: translate(0, 400%) rotate(270deg); }
  100% { transform: translate(0, 0) rotate(360deg); }
}
`,
  },
  "pendulum-loader": {
    className: "um-pendulum",
    parts: ["pivot","arm"],
    css: `
.um-pendulum .pivot { position: absolute; top: 14%; left: 30%; right: 30%; height: 4%; border-radius: 100px; background: currentColor; opacity: .35; }
.um-pendulum .arm { position: absolute; top: 16%; left: 49%; width: 2%; height: 48%; background: currentColor; transform-origin: 50% 0; animation: um-swing var(--period) ease-in-out infinite alternate; }
.um-pendulum .arm::after { position: absolute; bottom: -9%; left: 50%; width: calc(var(--size) * .17); aspect-ratio: 1; margin-left: calc(var(--size) * -.085); content: ''; border-radius: 50%; background: currentColor; }
@keyframes um-swing { from { transform: rotate(38deg); } to { transform: rotate(-38deg); } }
`,
  },
  "nested-squares-loader": {
    className: "um-nested-squares",
    parts: ["box box-1","box box-2","box box-3"],
    css: `
.um-nested-squares .box { position: absolute; inset: 0; margin: auto; width: 70%; aspect-ratio: 1; border: calc(var(--size) * .035) solid currentColor; border-radius: 14%; animation: um-nest var(--period) cubic-bezier(.3,.6,.4,1) infinite; }
.um-nested-squares .box-2 { animation-delay: calc(var(--period) * -.33); }
.um-nested-squares .box-3 { animation-delay: calc(var(--period) * -.66); }
@keyframes um-nest { 0% { transform: scale(.15) rotate(0deg); opacity: 0; } 20% { opacity: 1; } 100% { transform: scale(1) rotate(90deg); opacity: 0; } }
`,
  },
  "gap-ring-loader": {
    className: "um-gap-ring",
    parts: ["ring"],
    css: `
.um-gap-ring .ring { position: absolute; inset: 14%; border-radius: 50%; border: calc(var(--size) * .07) dashed currentColor; animation: um-gap-spin var(--period) linear infinite, um-gap-breathe calc(var(--period) * 2) ease-in-out infinite; }
@keyframes um-gap-spin { to { rotate: 1turn; } }
@keyframes um-gap-breathe { 0%, 100% { scale: 1; opacity: 1; } 50% { scale: .82; opacity: .55; } }
`,
  },
  "pixel-snake-loader": {
    className: "um-pixel-snake",
    parts: ["px px-0","px px-1","px px-2","px px-3","px px-7","px px-6","px px-5","px px-4","px px-8","px px-9","px px-10","px px-11","px px-15","px px-14","px px-13","px px-12"],
    css: `
.um-pixel-snake { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6%; padding: 18%; }
.um-pixel-snake .px { border-radius: 22%; background: currentColor; opacity: .14; animation: um-snake var(--period) linear infinite; }
.um-pixel-snake .px-0 { animation-delay: calc(var(--period) * -1.0000); }
.um-pixel-snake .px-1 { animation-delay: calc(var(--period) * -0.9375); }
.um-pixel-snake .px-2 { animation-delay: calc(var(--period) * -0.8750); }
.um-pixel-snake .px-3 { animation-delay: calc(var(--period) * -0.8125); }
.um-pixel-snake .px-4 { animation-delay: calc(var(--period) * -0.7500); }
.um-pixel-snake .px-5 { animation-delay: calc(var(--period) * -0.6875); }
.um-pixel-snake .px-6 { animation-delay: calc(var(--period) * -0.6250); }
.um-pixel-snake .px-7 { animation-delay: calc(var(--period) * -0.5625); }
.um-pixel-snake .px-8 { animation-delay: calc(var(--period) * -0.5000); }
.um-pixel-snake .px-9 { animation-delay: calc(var(--period) * -0.4375); }
.um-pixel-snake .px-10 { animation-delay: calc(var(--period) * -0.3750); }
.um-pixel-snake .px-11 { animation-delay: calc(var(--period) * -0.3125); }
.um-pixel-snake .px-12 { animation-delay: calc(var(--period) * -0.2500); }
.um-pixel-snake .px-13 { animation-delay: calc(var(--period) * -0.1875); }
.um-pixel-snake .px-14 { animation-delay: calc(var(--period) * -0.1250); }
.um-pixel-snake .px-15 { animation-delay: calc(var(--period) * -0.0625); }
@keyframes um-snake { 0% { opacity: 1; } 22% { opacity: .14; } 100% { opacity: .14; } }
`,
  },
  "flip-tile-loader": {
    className: "um-flip-tile",
    parts: ["tile"],
    css: `
.um-flip-tile { perspective: calc(var(--size) * 3); }
.um-flip-tile .tile { position: absolute; inset: 26%; border-radius: 12%; background: currentColor; animation: um-flip var(--period) cubic-bezier(.45,0,.55,1) infinite; }
@keyframes um-flip {
  0% { transform: rotateX(0) rotateY(0); }
  50% { transform: rotateX(-180deg) rotateY(0); }
  100% { transform: rotateX(-180deg) rotateY(-180deg); }
}
`,
  },
};
