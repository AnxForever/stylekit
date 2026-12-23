/**
 * Woven cloth lit yarn by yarn, adapted from my page "Woven Label"
 * (https://yophon.github.io/1001-pages/pages/woven/, MIT). Lengths are CSS pixels, y down.
 */
const CLOTH = `
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 h32(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yzz) * p3.zyx); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + 1.), f.x), f.y); }
vec3 aces(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
vec3 srgb(vec3 c) { c = clamp(c, 0., 1.); return mix(c * 12.92, 1.055 * pow(c, vec3(1. / 2.4)) - .055, step(.0031308, c)); }
const int OFFI = 9600;
const float OFF = 9600.;
int imod(int a, int n) { return a - (a / n) * n; }
// Does warp i float over weft j? Codes match weaves.ts; 5 is the weft-faced satin of the lettering, 10 bare warp.
bool upIn(int s, int i, int j) {
  if (s == 0) return imod(i + j, 2) == 0;
  if (s == 1) return imod(i + j, 3) != 0;
  if (s == 2) return imod(i + j, 4) != 0;
  if (s == 4) return imod(i * 3 + j, 8) != 0;
  if (s == 5) return imod(i * 3 + j, 8) == 0;
  if (s == 6) return imod(i / 2 + j / 2, 2) == 0;
  if (s == 7) return imod((imod(i / 6, 2) == 0 ? i : 6000 - i) + j, 4) < 2;
  if (s == 8) return imod(i / 2 + j, 2) == 0;
  return true;
}
bool gArt = false;
int gS = 0, gFig = 5;
vec2 gCell = vec2(1.);
// Rows above the fell are woven to the new card; rows below still show the previous one, or bare warp.
bool woven(ivec2 c) { return float(c.y - OFFI) < uFell; }
vec4 cardAt(ivec2 c) {
  vec2 uv = (vec2(c - ivec2(OFFI)) + .5) * gCell;
  return woven(c) ? textureLod(uArt, uv, 0.) : textureLod(uPrev, uv, 0.);
}
int structAt(ivec2 c) {
  if (!gArt) return gS;
  if (uBare > .5 && !woven(c)) return 10;
  vec4 a = cardAt(c);
  return max(a.r, max(a.g, a.b)) > .5 ? gFig : int(woven(c) ? uBase : uWasBase);
}
bool upAt(ivec2 c) { return upIn(structAt(c), c.x, c.y); }
float gQ = 2.;
float gIrr = .5;
float crossP(float w, out float d) {
  float a = min(abs(w), .985), b = 1. - pow(a, gQ);
  d = -sign(w) * clamp(pow(a, gQ - 1.) * pow(b, 1. / gQ - 1.), 0., 5.);
  return pow(b, 1. / gQ);
}
float riseP(float e, out float d) { float R = .45, x = clamp(e / R, 0., 1.); d = e < R ? .55 * 1.5708 / R * cos(x * 1.5708) : 0.; return .45 + .55 * sin(x * 1.5708); }
// n normal, t direction, z height, ao occlusion, warp 1 / weft 0 / gap -1, c cell, f position on the yarn.
struct Yarn { vec3 n; vec3 t; float z; float ao; float warp; ivec2 c; vec2 f; };
int gRun = 8;
// One woven cell: the yarn on top, the one glimpsed below, or the gap between.
Yarn weave(vec2 p, vec2 pitch, vec2 wid, float amp) {
  vec2 wob = (vec2(vn(p * .011 + 3.1), vn(p.yx * .009 + 8.7)) - .5) * pitch * .7 * gIrr;
  vec2 g = (p + wob) / pitch + OFF;
  ivec2 c = ivec2(floor(g));
  vec2 f = fract(g);
  vec2 wd = min(wid * (1. + gIrr * .18 * (vec2(h12(vec2(c.x, 1.3)), h12(vec2(c.y, 7.9))) - .5)), vec2(.985));
  bool up = upAt(c);
  float aw = (f.x - .5) / (wd.x * .5), af = (f.y - .5) / (wd.y * .5);
  bool inW = abs(aw) < 1., inF = abs(af) < 1.;
  Yarn y;
  y.c = c;
  if (up ? inW : inF) {
    bool w = up;
    ivec2 st = w ? ivec2(0, 1) : ivec2(1, 0);
    int a = 0, b = 0;
    for (int k = 1; k < gRun; k++) { if (upAt(c - st * k) == w) a++; else break; }
    for (int k = 1; k < gRun; k++) { if (upAt(c + st * k) == w) b++; else break; }
    float s = float(a) + (w ? f.y : f.x), n = float(a + b + 1);
    float e = min(s, n - s), sg = s < n - s ? 1. : -1.;
    float dA, dC;
    float va = riseP(e, dA);
    float acr = w ? aw : af;
    float vc = crossP(acr, dC);
    float pa = w ? pitch.y : pitch.x, pc = (w ? pitch.x * wd.x : pitch.y * wd.y) * .5;
    float zA = amp * vc * dA * sg / pa, zC = amp * va * dC / pc;
    y.n = normalize(vec3(w ? vec2(zC, zA) : vec2(zA, zC), 1.) * vec3(-1., -1., 1.));
    float tz = amp * dA * sg / pa;
    y.t = normalize(w ? vec3(0., 1., tz) : vec3(1., 0., tz));
    y.z = va * vc;
    y.ao = .5 + .5 * y.z;
    y.warp = w ? 1. : 0.;
    y.f = vec2(acr, w ? p.y : p.x);
  } else if (up ? inF : inW) {
    bool w = !up;
    float dC, acr = w ? aw : af;
    float vc = crossP(acr, dC);
    float pc = (w ? pitch.x * wd.x : pitch.y * wd.y) * .5;
    float zC = amp * .4 * dC / pc;
    y.n = normalize(w ? vec3(-zC, 0., 1.) : vec3(0., -zC, 1.));
    y.t = w ? vec3(0., 1., 0.) : vec3(1., 0., 0.);
    y.z = .1 * vc;
    y.ao = .3 + .12 * vc;
    y.warp = w ? 1. : 0.;
    y.f = vec2(acr, w ? p.y : p.x);
  } else {
    y.n = vec3(0., 0., 1.); y.t = vec3(1., 0., 0.); y.z = 0.; y.ao = .12; y.warp = -1.; y.f = vec2(0.);
  }
  return y;
}
// Loose cotton fibres standing off the cloth.
float fuzz(vec2 p, float s) {
  float f = 0.;
  for (int i = 0; i < 3; i++) {
    float a = float(i) * 2.1 + .4;
    vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * p / s;
    float n = vn(q * vec2(.14, 1.9) + float(i) * 17.);
    f += pow(max(0., 1. - abs(n - .5) * 16.), 2.) * smoothstep(.45, .8, vn(q * .09 + float(i) * 5.));
  }
  return f;
}
Yarn bend(Yarn y, vec2 g) {
  y.n = normalize(vec3(y.n.xy / y.n.z - g, 1.));
  y.t = normalize(y.t + vec3(0., 0., dot(y.t.xy, g)));
  return y;
}
float gFall = 1.5;
float gSpec = 1.;
// Kajiya-Kay style highlight: brightest where the half vector is square to the fibre.
vec3 yarnLit(Yarn y, vec3 col, float gloss, float sheen, float tw, float st, vec3 P, vec3 Lp, vec3 V) {
  vec3 Ld = Lp - P;
  float dl = length(Ld);
  vec3 L = Ld / dl;
  float fall = pow(clamp(Lp.z / dl, 0., 1.), gFall);
  vec3 H = normalize(L + V);
  float nl = dot(y.n, L);
  float diff = max(nl, 0.) * .8 + max(nl * .5 + .5, 0.) * .2;
  vec3 B = normalize(cross(y.n, y.t));
  vec3 Tf = normalize(y.t * cos(tw) + B * sin(tw));
  float th = dot(Tf, H);
  float rg = mix(.32, .07, gloss);
  float l1 = exp(-th * th / (2. * rg * rg));
  float t2 = th + .15;
  float l2 = exp(-t2 * t2 / (8. * rg * rg));
  float cs = pow(max(dot(y.n, normalize(H - Tf * th)), 0.), mix(1.5, 5., gloss));
  float vis = smoothstep(-.1, .3, nl);
  vec3 spec = (vec3(1., .98, .95) * l1 * gSpec + col * l2 * 2.5) * sheen * cs * vis * st;
  return (col * diff * y.ao + spec * (.5 + .5 * y.ao)) * fall;
}
// One stitch from a to b, three-ply, dipping into the needle holes at both ends.
bool stitch(vec2 p, vec2 a, vec2 b, float r, out Yarn y) {
  vec2 ab = b - a;
  float L = length(ab);
  vec2 d = ab / L, nn = vec2(-d.y, d.x);
  float s = dot(p - a, d), wr = dot(p - a, nn);
  float e = min(s, L - s);
  if (e < -r * .25) return false;
  float e0 = -r * .25, e1 = r * 2.4, tt = clamp((e - e0) / (e1 - e0), 0., 1.);
  float dip = tt * tt * (3. - 2. * tt), ddip = 6. * tt * (1. - tt) / (e1 - e0);
  float rad = r * (.7 + .3 * dip);
  float w = wr / rad;
  if (abs(w) >= 1.) return false;
  float dC, vc = crossP(w, dC);
  float al = .63;
  vec2 m = vec2(-sin(al), cos(al));
  float pw = r * 1.2;
  float u = (s * m.x + wr * m.y) / pw, fu = fract(u) - .5;
  float pz = cos(fu * 3.1416), dpz = -sin(fu * 3.1416) * 3.1416 / pw;
  float sg = s < L - s ? 1. : -1.;
  vec2 gs = vec2(r * vc * ddip * sg * .9, dC * dip) + m * (.32 * r * dpz * dip);
  vec2 grad = d * gs.x + nn * gs.y;
  y.n = normalize(vec3(-grad, 1.));
  y.t = normalize(vec3(d, r * ddip * sg * .9));
  y.z = vc * dip;
  y.ao = (.42 + .58 * vc * dip) * (.62 + .38 * pz);
  y.warp = 2.;
  y.c = ivec2(0);
  y.f = vec2(w, s);
  return true;
}
`;

/** PART 0 draws the label, PART 1 the denim around it. Two small programs compile faster than one. */
export const LABEL_SHADER = `#version 300 es
precision highp float;
out vec4 o;
uniform sampler2D uArt, uPrev;
uniform float uTop, uDpr, uSS, uExpo, uSeam, uMM, uLow, uFell, uBare, uSewn, uAround, uSeat, uTurn, uBase, uWasBase;
uniform vec3 uLight, uCam;
uniform vec4 uLab;
uniform vec2 uPit, uDen;
uniform vec3 uYarn[4], uWas[4];   // warp, ground weft, figure weft, accent weft
${CLOTH}
const vec3 THREAD = vec3(.52, .3, .075);
const vec3 AMB = vec3(.06, .065, .08);
const vec3 LAMP = vec3(1.3, 1.22, 1.08);
vec3 lit(Yarn y, vec3 col, float gloss, float sheen, float tw, float st, vec3 P, vec3 V) {
  return yarnLit(y, col, gloss, sheen, tw, st, P, uLight, V) * LAMP + col * AMB * y.ao;
}
float sdBox(vec2 q, vec2 b) { vec2 d = abs(q) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
vec2 toLabel(vec2 p) { float s = sin(uTurn), c = cos(uTurn); return mat2(c, -s, s, c) * (p - uLab.xy); }
// A row of lock stitches k0..k1. hole is the distance to the nearest needle hole.
bool row(vec2 p, vec2 o, vec2 dir, float len, float per, float r, float k0, float k1, out Yarn y, out float hole) {
  float s = dot(p - o, dir);
  float k = clamp(floor(s / per), k0, k1);
  vec2 a = o + dir * (k * per + (per - len) * .5), b = a + dir * len;
  float kn = clamp(k + (s - k * per > per * .5 ? 1. : -1.), k0, k1);
  vec2 a2 = o + dir * (kn * per + (per - len) * .5);
  hole = min(min(length(p - a), length(p - b)), min(length(p - a2), length(p - a2 - dir * len)));
  return stitch(p, a, b, r, y);
}
vec3 threadLit(Yarn y, vec3 P, vec3 V) {
  float st = .75 + .5 * vn(vec2(y.f.x * 5., y.f.y * .35));
  return lit(y, THREAD * (.85 + .25 * y.z), .5, .55, .63, st, P, V);
}
vec3 denimCol(Yarn y) {
  float i = float(y.c.x), j = float(y.c.y);
  if (y.warp > .5) {
    float v = h12(vec2(i, 3.7));
    float slub = smoothstep(.6, .95, vn(vec2(i * 3.1, y.f.y / (uDen.y * 4.))));
    return vec3(.0105, .019, .06) * (.68 + .64 * v) * (1. + 1.6 * slub);
  }
  if (y.warp > -.5) return vec3(.15, .14, .12) * (.8 + .35 * h12(vec2(j, 9.1)));
  return vec3(.004, .006, .012);
}
float seamH(vec2 p, out vec2 g) {
  float u = uSeam - p.y, fw = uMM * 1.1;
  float k = clamp((u + fw * .15) / fw, 0., 1.);
  float h = uMM * .55 * sqrt(k * (2. - k));
  g = vec2(0., -uMM * .55 * (1. - k) / max(sqrt(k * (2. - k)), .12) / fw * (k > 0. && k < 1. ? 1. : 0.));
  for (int i = 0; i < 2; i++) {
    float dy = p.y - (uSeam - uMM * (i == 0 ? 2. : 8.4));
    float s2 = uMM * uMM * .35;
    h -= uMM * .22 * exp(-dy * dy / s2);
    g.y += uMM * .22 * 2. * dy / s2 * exp(-dy * dy / s2);
  }
  return h;
}
vec3 denimAt(vec2 p, float sd, vec3 V) {
  vec2 gs;
  float hh = seamH(p, gs);
  vec3 P = vec3(p, hh);
  gArt = false; gS = 2; gQ = 2.; gIrr = .7;
  Yarn y = weave(p, uDen, vec2(.92, .74), uDen.x * .42);
  y = bend(y, gs);
  vec3 col = denimCol(y);
  float st = .7 + .6 * vn(vec2(y.f.x * 3., y.f.y * .1));
  vec3 c = lit(y, col, .1, .1, y.warp > .5 ? .5 : -.5, st, P, V);
  float fz = fuzz(p, uDen.x);
  vec3 Ld = normalize(uLight - P);
  c += vec3(.07, .085, .13) * fz * (.25 + .75 * max(dot(y.n, Ld), 0.)) * pow(clamp(uLight.z / length(uLight - P), 0., 1.), 1.5) * LAMP;
  for (int i = 0; i < 2; i++) {
    float yr = uSeam - uMM * (i == 0 ? 2. : 8.4);
    Yarn ty;
    float hole, per = uMM * 3.55;
    if (row(p, vec2(-per * .37, yr), vec2(1., 0.), uMM * 3.2, per, uMM * .23, -1., 999., ty, hole)) c = threadLit(ty, P + vec3(0., 0., uMM * .2), V);
    else c *= mix(.3, 1., smoothstep(uMM * .2, uMM * .42, hole));
  }
  vec3 Lv = uLight - P;
  float hl = uMM * mix(1., .4, uSeat);
  float sd2 = sdBox(toLabel(p + Lv.xy * (hl / max(Lv.z, 1.))), uLab.zw);
  float sh = mix(.3, 1., smoothstep(-uMM * .05, uMM * .2 + hl * mix(1.7, .8, uSeat), sd2));
  if (p.y > uSeam) sh *= mix(.5, 1., smoothstep(uSeam - uMM * .1, uSeam + uMM * .15, p.y + Lv.y * (uMM * .5 / max(Lv.z, 1.))));
  float ao = mix(.45, 1., smoothstep(0., uMM * .5, sd));
  return c * sh * ao;
}
// The needle goes down the right end, and with uAround along the bottom, up the left and back over the top.
bool seams(vec2 q, out Yarn y, out float hole) {
  float inset = uMM * 1.35, per = uMM * 2.95, len = uMM * 2.6, r = uMM * .15, left = uSewn;
  hole = 1e3;
  for (int i = 0; i < 4; i++) {
    bool side = i == 0 || i == 2;
    if (!side && uAround < .5) continue;
    vec2 dir = i == 0 ? vec2(0., 1.) : i == 1 ? vec2(-1., 0.) : i == 2 ? vec2(0., -1.) : vec2(1., 0.);
    vec2 mid = vec2(dir.y, -dir.x) * (uLab.zw - inset);
    float n = floor((2. * (side ? uLab.w : uLab.z) - uMM * (side ? 1.2 : 3.4)) / per), k = min(left, n);
    left -= n;
    if (k < 1.) continue;
    vec2 at = mid - dir * n * per * .5;
    float across = dot(q - mid, vec2(-dir.y, dir.x));
    if (abs(across) > r * 3.) continue;
    float h;
    if (row(q, at, dir, len, per, r, 0., k - 1., y, h)) return true;
    hole = min(hole, h);
  }
  return false;
}
vec3 labelAt(vec2 p, vec2 q, vec3 V) {
  vec2 hs = uLab.zw;
  vec3 P = vec3(p, uMM * .4);
  Yarn ty;
  float hole;
  if (seams(q, ty, hole)) return threadLit(ty, P + vec3(0., 0., uMM * .15), V);
  gArt = true; gFig = 5; gQ = 3.2; gIrr = .35;
  gCell = uPit / (2. * hs);
  Yarn y = weave(q + hs, uPit, vec2(.95, .93), uPit.x * .32);
  bool now = woven(y.c);
  vec4 a = !now && uBare > .5 ? vec4(0.) : cardAt(y.c);
  vec3 warp = now ? uYarn[0] : uWas[0], weft = now ? uYarn[1] : uWas[1];
  vec3 word = now ? uYarn[2] : uWas[2], gold = now ? uYarn[3] : uWas[3];
  bool inFig = max(a.r, max(a.g, a.b)) > .5;
  vec3 fcol = a.g > .5 ? gold : a.r > .5 ? word : weft * 1.5;
  bool fig = inFig && y.warp > -.5 && y.warp < .5;
  warp *= .6; weft *= .6;
  vec3 col = fig ? fcol : y.warp > .5 ? (inFig ? mix(warp, fcol, .7) : warp) : y.warp < -.5 ? warp * .3 : weft;
  // Folded ends roll under, cut edges are sealed, the middle lifts slightly.
  vec2 g = vec2(0.);
  float ex = hs.x - abs(q.x), fr = 1. - clamp(ex / (uMM * .55), 0., 1.);
  g.x += sign(q.x) * tan(fr * fr * 1.3);
  float ey = hs.y - abs(q.y), fy = 1. - clamp(ey / (uMM * .12), 0., 1.);
  g.y += sign(q.y) * tan(fy * fy * 1.1);
  g += vec2(q.x / hs.x * .03, q.y / hs.y * .07);
  float dx = abs(q.x) - (hs.x - uMM * 1.35), s2 = uMM * uMM * .3;
  g.x += -sign(q.x) * uSeat * uMM * .25 * 2. * dx / s2 * exp(-dx * dx / s2);
  y = bend(y, -g);
  float st = .6 + .8 * vn(vec2(y.f.x * 4. + float(y.c.y) * 3.1, y.f.y * .1));
  // Dark yarn keeps a softer shine, or the name turns white under the lamp.
  float shine = mix(.04, .4, smoothstep(.02, .3, dot(col, vec3(.3, .6, .1))));
  vec3 c = fig ? lit(y, col, .9, shine, .06, st, P, V) : lit(y, col, .62, .1, .06, st, P, V);
  // The last few picks have not been beaten flat yet and catch the light.
  float fell = uFell - float(y.c.y - OFFI);
  if (fell > 0. && fell < 5. && y.warp < .5) c *= 1. + .5 * (1. - fell / 5.);
  return c * mix(.25, 1., smoothstep(uMM * .165, uMM * .33, hole));
}
void main() {
  gFall = mix(1.5, 1., uLow);
  gRun = uSS > 0. ? 8 : 7;
  vec2 fc = vec2(gl_FragCoord.x, uTop - gl_FragCoord.y) / uDpr;
  vec3 acc = vec3(0.);
  int n = int(uSS), nn = n * n, cnt = 0;
  for (int k = 0; k < nn; k++) {
    vec2 p = fc + ((vec2(float(k - (k / n) * n), float(k / n)) + .5) / float(n) - .5) / uDpr;
    vec2 q = toLabel(p);
    float sd = sdBox(q, uLab.zw);
#if PART == 0
    if (sd >= 0.) continue;
    acc += labelAt(p, q, normalize(uCam - vec3(p, 0.)));
#else
    if (sd < 0.) continue;
    acc += denimAt(p, sd, normalize(uCam - vec3(p, 0.)));
#endif
    cnt++;
  }
  if (cnt == 0) { o = vec4(0.); return; }
  o = vec4(srgb(aces(acc / float(cnt) * uExpo)), float(cnt) / float(nn));
}`;
