/** Pass 0 draws the zinc bench and walnut tray once. Pass 1 floats the paint on the size: ripples, skylight, meniscus. */
export const TANK_SHADER = `#version 300 es
precision highp float;
uniform vec2 uRes, uO, uScene; uniform float uS, uT, uRim, uDepth; uniform vec4 uTray; uniform vec3 uCam, uLiq; uniform int uPass;
uniform sampler2D uBg, uPat; uniform vec4 uRip[12]; uniform vec3 uDim;
out vec4 oC;
const vec3 L = normalize(vec3(-.55, -.5, .67));
const vec3 SIZE = vec3(0.8706, 0.8549, 0.7961);
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 h22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .103, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h12(i), h12(i + vec2(1, 0)), f.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s; }
float sdBox(vec2 p, vec2 b) { vec2 d = abs(p) - b; return length(max(d, 0.)) + min(max(d.x, d.y), 0.); }
vec3 toSrgb(vec3 c) { return pow(max(c, 0.), vec3(1. / 2.2)); }
float lum(vec2 p) { vec2 q = p / uScene; return 1.14 - .36 * smoothstep(-.25, 1.25, dot(q, vec2(.6, .8))) - .1 * smoothstep(.35, .8, length(q - .48)); }
float scratch(vec2 p, float cell, float seed, float len) {
  vec2 i = floor(p / cell); float s = 0.;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(x, y), r = h22(c + seed);
    if (r.x > .6) continue;
    vec2 o = (c + h22(c + seed + 5.)) * cell;
    float a = h12(c + seed * 2.) * 3.1416 * .35 + seed;
    vec2 d = vec2(cos(a), sin(a));
    float Lh = cell * len * (.3 + .7 * r.y);
    vec2 q = p - o; float t = clamp(dot(q, d), -Lh, Lh), dist = length(q - d * t);
    s = max(s, (1. - smoothstep(.04, .11, dist)) * (1. - smoothstep(Lh * .5, Lh, abs(t))) * (.35 + .65 * r.y));
  }
  return s;
}
vec3 zinc(vec2 p) {
  vec2 g = p / 13., i = floor(g), f = fract(g);
  float d1 = 8., d2 = 8.; vec2 id = vec2(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 o = vec2(x, y), c = o + h22(i + o) * .8 + .1 - f; float d = dot(c, c);
    if (d < d1) { d2 = d1; d1 = d; id = i + o; } else if (d < d2) d2 = d;
  }
  float cb = h12(id * 1.7 + 3.1), ang = h12(id + 9.2) * 3.1416;
  vec2 dir = vec2(cos(ang), sin(ang));
  float feather = vn(vec2(dot(p, dir) * 2.4, dot(p, vec2(-dir.y, dir.x)) * .3) + id * 7.) * .6 + vn(vec2(dot(p, dir) * 6., dot(p, vec2(-dir.y, dir.x)) * .7) + id * 3.) * .4;
  float edge = smoothstep(.0, .06, sqrt(d2) - sqrt(d1));
  vec3 c = vec3(.215, .228, .238) * (.93 + .1 * cb + .09 * (feather - .5));
  c *= mix(.965, 1., edge);
  float ox = fbm(p * .004 + 3.);
  c = mix(c, vec3(.33, .335, .33), smoothstep(.55, .82, ox) * .45);
  c = mix(c, vec3(.12, .13, .14), smoothstep(.6, .85, fbm(p * .006 + 17.)) * .35);
  c *= .93 + .14 * fbm(p * .03 + 11.);
  float sc = max(scratch(p, 36., .4, 1.), scratch(p, 13., 1.9, .9) * .7);
  c = mix(c, vec3(.42, .44, .45), sc * .6);
  vec2 ri = floor(p / 170.);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 cc = ri + vec2(x, y), r = h22(cc + 77.);
    if (r.x > .42) continue;
    vec2 o0 = (cc + .25 + .5 * h22(cc + 78.)) * 170.;
    for (int k = 0; k < 3; k++) {
      float fk = float(k), seed = h12(cc + fk * 3.3 + 79.);
      if (k > 0 && seed > .62) continue;
      vec2 o = o0 + (h22(cc + fk * 5.1 + 80.) - .5) * 26. * fk;
      float R = 16. + 22. * h12(cc + fk * 7.7 + 81.);
      vec2 q = p - o; float d = length(q), a = atan(q.y, q.x);
      float ca = cos(a), sa = sin(a);
      float wob = (vn(vec2(ca, sa) * 1.6 + seed * 9.) - .5) * 3.5;
      float wid = .25 + 1.5 * pow(vn(vec2(ca, sa) * 2.4 + seed * 13.), 2.);
      float keep = smoothstep(.3, .55, vn(vec2(ca, sa) * 1.3 + seed * 17.));
      float edge = d - R - wob;
      float fuzz = (vn(p * 2.2 + seed * 31.) - .5) * .9;
      float band = (1. - smoothstep(wid * .5, wid * .5 + .5, abs(edge + fuzz))) * keep;
      float haze = smoothstep(R + wob, R + wob - 8., d) * .35 * keep;
      c = mix(c, vec3(.4, .41, .4), band * .55 + haze * .12);
      c *= 1. - .1 * (1. - smoothstep(0., .9, abs(edge + wid * .6 + fuzz))) * keep;
    }
  }
  return c;
}
vec4 splat(vec2 p) {
  float cell = 54.; vec2 i = floor(p / cell); vec4 res = vec4(0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = i + vec2(x, y), r = h22(c + 40.);
    if (r.x > .2) continue;
    vec2 o = (c + .25 + .5 * h22(c + 41.)) * cell;
    float pick = h12(c + 42.);
    vec3 col = pick < .3 ? vec3(.6, .33, .07) : pick < .55 ? vec3(.022, .04, .11) : pick < .8 ? vec3(.38, .035, .04) : vec3(.8, .74, .6);
    for (int k = 0; k < 9; k++) {
      vec2 q = h22(c + float(k) * 3.17 + 43.) - .5;
      vec2 pos = o + q * vec2(30., 22.);
      float rad = .3 + 2.4 * pow(h12(c + float(k) * 5.7), 3.), d = length(p - pos);
      float cov = 1. - smoothstep(rad - .1, rad + .1, d);
      if (cov > res.a) res = vec4(col * (.85 + .3 * smoothstep(rad, rad * .3, d)), cov);
    }
  }
  return res;
}
vec3 walnut(vec2 g, float sd) {
  float warp = fbm(g * vec2(.003, .05) + sd * 5.) * 2.6 + .25 * sin(g.x * .013 + sd * 3.);
  float r = fract(g.y * .21 + warp);
  float late = smoothstep(.55, .75, r) * (1. - smoothstep(.9, 1., r));
  float pore = smoothstep(.6, .9, vn(g * vec2(.15, 4.) + sd * 2.));
  float streak = vn(g * vec2(.008, .9) + sd);
  vec3 c = mix(vec3(.19, .105, .055), vec3(.09, .048, .025), late * .7 + streak * .25);
  c *= 1. - pore * .25;
  c *= .95 + .1 * h12(floor(g * 5.) + sd);
  return c;
}
vec2 liqLo() { return uLiq.xy; }
vec2 liqHi() { return uLiq.xy + vec2(500., 350.) * uLiq.z; }
void main() {
  vec2 f = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 p = (f - uO) / uS;
  vec2 tc = uTray.xy + uTray.zw * .5, th = uTray.zw * .5;
  vec2 lo = liqLo(), hi = liqHi();
  if (uPass == 0) {
    vec3 c = zinc(p);
    vec4 sp = splat(p);
    c = mix(c, sp.rgb, sp.a * .92);
    c *= lum(p);
    c += vec3(.035, .037, .04) * smoothstep(.9, .1, length(p / uScene - vec2(.18, .1)));
    float sdT = sdBox(p - tc, th);
    float shd = smoothstep(-24., 46., sdBox(p - tc - vec2(33., 30.), th - 12.));
    c *= mix(.32, 1., shd) * mix(.42, 1., smoothstep(0., 7., sdT));
    vec2 q = p - uTray.xy;
    if (sdT < 0.) {
      float dl = q.x, dr = uTray.z - q.x, dt = q.y, db = uTray.w - q.y;
      float dmin = min(min(dl, dr), min(dt, db));
      if (dmin < uRim) {
        bool longRail = dt < uRim || db < uRim;
        vec2 nOut = longRail ? vec2(0., dt < db ? -1. : 1.) : vec2(dl < dr ? -1. : 1., 0.);
        float dRail = longRail ? min(dt, db) : min(dl, dr);
        vec2 g = longRail ? vec2(q.x, dRail) : vec2(q.y, dRail);
        float sd = longRail ? (dt < db ? 1. : 2.) : (dl < dr ? 3. : 4.);
        vec3 w = walnut(g + sd * 131., sd);
        float dIn = uRim - dRail;
        vec2 tilt = nOut * (1. - smoothstep(0., 3.2, dRail)) * 1.5 - nOut * (1. - smoothstep(0., 2.4, dIn)) * 1.5;
        vec3 N = normalize(vec3(tilt, 1.));
        float dif = .52 + .6 * max(dot(N, L), 0.);
        c = w * dif * lum(p);
        c += vec3(.03, .025, .02) * pow(max(dot(N, normalize(L + vec3(0, 0, 1))), 0.), 30.);
        vec4 rs = splat(p * 1.9 + 37.), rs2 = splat(p * 2.3 + 211.);
        if (rs2.a > rs.a) rs = rs2;
        c = mix(c, rs.rgb * lum(p) * (.8 + .4 * max(dot(N, L), 0.)), rs.a * .95);
        float wm = smoothstep(.62, .8, fbm(p * .09 + 23.)) * (1. - smoothstep(1.5, 5., dIn) * .4);
        c *= 1. - .22 * wm;
        if (!longRail) { float e = min(abs(dt - uRim), abs(db - uRim)); c *= mix(.35, 1., smoothstep(.15, .6, e)); }
        if (longRail) {
          float cx = min(dl, dr);
          if (cx < uRim) {
            for (int k = -1; k <= 1; k += 2) {

              float dd = length(vec2(cx - uRim * .5, dRail - uRim * .5 + float(k) * 3.6));
              float ring = 1. - smoothstep(2.1, 2.5, dd);
              c = mix(c, walnut(vec2(dd * 9., atan(dRail, cx) * 7.), 9.) * .8 * lum(p), ring * .85);
              c *= 1. - .35 * (smoothstep(1.9, 2.25, dd) - smoothstep(2.25, 2.6, dd));
            }
          }
        }
      } else {
        vec2 il = uTray.xy + uRim, ih = uTray.xy + uTray.zw - uRim;
        vec4 u = vec4((lo.x - p.x) / max(lo.x - il.x, .01), (lo.y - p.y) / max(lo.y - il.y, .01), (p.x - hi.x) / max(ih.x - hi.x, .01), (p.y - hi.y) / max(ih.y - hi.y, .01));
        float m = max(max(u.x, u.y), max(u.z, u.w));
        if (m > 0.) {
          float lit = m == u.x ? .42 : m == u.y ? .48 : m == u.z ? 1.05 : .9;
          float along = (m == u.x || m == u.z) ? p.y : p.x;
          float t = 1. - m;
          vec3 w = walnut(vec2(along * 1.3, t * 38.) + 400., 7.);
          float wet = smoothstep(.5, .62, t);
          w *= mix(1., .5, wet);
          c = w * lit * mix(1.1, .72, t) * lum(p);
          c += vec3(.035) * smoothstep(.86, .93, t) * (1. - smoothstep(.93, .99, t));
          float s2 = m == u.x || m == u.z ? max(u.y, u.w) : max(u.x, u.z);
          c *= mix(.45, 1., smoothstep(.0, .035, m - s2));
        }
      }
    }
    oC = vec4(toSrgb(c), 1.);
    return;
  }
  vec3 bg = texture(uBg, gl_FragCoord.xy / uRes).rgb;
  if (p.x < lo.x || p.y < lo.y || p.x > hi.x || p.y > hi.y) { oC = vec4(bg, 1.); return; }
  vec2 w = (p - lo) / uLiq.z;
  float el = w.x, et = w.y, er = 500. - w.x, eb = 350. - w.y, dm = min(min(el, er), min(et, eb));
  vec2 grad = vec2(0);
  for (int i = 0; i < 12; i++) {
    vec4 r = uRip[i];
    if (r.w <= 0.) continue;
    vec2 d = w - r.xy; float dist = length(d) + 1e-3;
    float x = dist - r.z * 70.;
    float env = exp(-x * x / 90.) * exp(-r.z * 2.) * r.w;
    float k = 6.2832 / 8.;
    grad += d / dist * env * (k * cos(k * x) - 2. * x / 90. * sin(k * x));
  }
  if (uDim.z > 0.) {
    vec2 dd = w - uDim.xy; float dr = length(dd) + 1e-3;
    float s1 = uDim.z * (exp(-dr * dr / 9.) * 2. * dr / 9.) * -1.;
    float s2 = .012 * sin(dr * 2.2 - uT * 3.) * exp(-dr / 9.);
    grad += dd / dr * (s1 + s2);
  }
  vec2 m = w * .035 + vec2(uT * .05, -uT * .035);
  grad += (vec2(vn(m + 3.1), vn(m.yx + 7.7)) - .5) * .0035;
  vec3 pat = pow(texture(uPat, w / vec2(500., 350.)).rgb, vec3(2.2));
  vec3 patS = pow(pat, vec3(1. / 2.2));
  float paint = smoothstep(.025, .085, distance(patS, SIZE));
  pat *= .96 + .08 * fbm(w * .045 + 5.) * paint;
  grad += (vec2(vn(w * .16 + 2.), vn(w * .16 + 9.)) - .5) * .005 * paint;
  vec3 N = normalize(vec3(-grad, 1.));
  vec3 sizeL = pow(SIZE, vec3(2.2));
  pat = mix(pat, mix(pat, sizeL, .55), smoothstep(.8, 2.2, dm) * exp(-(dm - 1.) / 2.2));
  pat = mix(pat, pat * pat * 2.4 + pat * .15, (1. - smoothstep(.15, 1.1, dm)) * paint * .85);
  float sh = mix(.42, 1., smoothstep(0., 40., el) * smoothstep(0., 36., et));
  float ao = mix(.76, 1., smoothstep(0., 20., dm));
  float nl = dot(N, L) / L.z;
  vec3 col = pat * (.84 + .16 * nl) * sh * ao * lum(p);
  vec3 P3 = vec3(p, -uDepth);
  vec3 V = normalize(uCam - P3);
  vec3 R = reflect(-V, N);
  vec2 hit = P3.xy + R.xy * ((2350. + uDepth) / max(R.z, .05)) - uCam.xy;
  vec2 a0 = vec2(-1250., -760.), a1 = vec2(-250., -40.);
  vec2 e0 = smoothstep(a0, a0 + 14., hit) * smoothstep(a1, a1 - 14., hit);
  float win = e0.x * e0.y;
  vec2 mid = (a0 + a1) * .5;
  float bar = max(1. - smoothstep(16., 24., abs(hit.x - mid.x)), max(1. - smoothstep(14., 22., abs(hit.y - (a0.y + (a1.y - a0.y) * .33))), 1. - smoothstep(14., 22., abs(hit.y - (a0.y + (a1.y - a0.y) * .67)))));
  win *= 1. - .9 * bar;
  float glow = exp(-dot(hit - mid, hit - mid) / (2. * 900. * 900.));
  float env = .4 + 2.4 * glow + 8. * win * (.9 + .1 * vn(hit * .003));
  float F = .02 + .98 * pow(1. - max(dot(N, V), 0.), 5.);
  col += F * env * mix(1., .68, paint);
  float litSide = el < er ? (et < eb ? .35 : .6) : (et < eb ? .6 : 1.);
  float dml = min(min(el, er), min(et, eb));
  col += vec3(.16) * litSide * exp(-dml * 2.2);
  col *= 1. - .3 * smoothstep(.4, 1.2, dml) * (1. - smoothstep(1.6, 4.5, dml));
  col += (h12(gl_FragCoord.xy + fract(uT * 7.) * 91.) - .5) / 255.;
  oC = vec4(toSrgb(col), 1.);
}`;
