const WIDTH = 722;
const HEIGHT = 376;
const ASPECT = WIDTH / HEIGHT;
const MAX_BLADES = 30_000;
const SEGMENTS = 6;
const SIMULATION_STEP = 1 / 120;
const PAPER = [0.969, 0.969, 0.953] as const;

/**
 * Instanced ribbon grass, adapted from the public Leaf Shadow technique by
 * Koshish Shrestha. The reference implementation is MIT licensed:
 * https://koshish.dev/studies/leaf-shadow/ and https://github.com/Desmosy/ranch-component
 *
 * The card uses generated masks and colors only. No meadow artwork is sampled.
 */
export interface GrasslandRenderer {
  draw(time: number, pointerX: number, pointerY: number, velocityX: number, velocityY: number, strength: number): void;
  dispose(): void;
}

const NOISE = `
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
`;

const LIGHT = `
float lightAt(vec2 p, float t) {
  float leftGlow = exp(-distance(p, vec2(0.08, 0.70)) * 3.0);
  float lowerGlow = exp(-distance(p, vec2(0.19, 0.96)) * 4.2);
  float rightGlow = exp(-distance(p, vec2(0.94, 0.72)) * 5.0);
  float diagonal = exp(-abs(p.y - (0.90 - p.x * 0.25 + sin(p.x * 8.0) * 0.025)) * 8.0);
  float brush = 0.5 + 0.5 * sin(p.x * 24.0 + p.y * 11.0 + sin(p.y * 21.0));
  float grain = noise(p * 46.0 + vec2(t * 0.04, -t * 0.025));
  return clamp(
    0.09 + leftGlow * 0.44 + lowerGlow * 0.38 + rightGlow * 0.14 + diagonal * 0.22 + brush * 0.08 + grain * 0.12,
    0.0,
    1.0
  );
}

vec3 colorAt(float light) {
  vec3 dark = vec3(0.035, 0.245, 0.115);
  vec3 middle = vec3(0.15, 0.48, 0.17);
  vec3 lightColor = vec3(0.86, 0.88, 0.30);
  if (light < 0.5) return mix(dark, middle, light * 2.0);
  return mix(middle, lightColor, light * 2.0 - 1.0);
}
`;

const FIELD_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_position;
layout(location = 1) in vec2 a_uv;
out vec2 v_uv;
void main() {
  v_uv = a_uv;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
`;

const FIELD_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
uniform sampler2D u_mask;
uniform float u_time;
out vec4 outColor;
${NOISE}
${LIGHT}
void main() {
  vec2 p = v_uv;
  float edge = 0.78
    + (noise(vec2(p.x * 7.0, 3.7)) - 0.5) * 0.105
    + sin(p.x * 18.0) * 0.014;
  float field = 1.0 - smoothstep(edge - 0.018, edge + 0.022, p.y);
  if (field <= 0.001) discard;

  vec3 base = colorAt(lightAt(p, u_time));
  base *= 0.86 + 0.14 * (1.0 - p.y);
  float letter = texture(u_mask, p).r;
  float paperNoise = noise(p * vec2(92.0, 54.0) + 13.0);
  vec3 paper = vec3(0.91, 0.95, 0.82) + vec3(paperNoise - 0.5) * 0.025;
  base = mix(base, paper, smoothstep(0.30, 0.72, letter) * 0.92);
  outColor = vec4(base, field);
}
`;

const SIMULATION_VERTEX = `#version 300 es
precision highp float;
layout(location = 1) in vec2 a_root;
layout(location = 2) in vec4 a_random;
layout(location = 3) in vec4 a_state;
uniform float u_time;
uniform float u_dt;
uniform float u_amp;
out vec4 outState;
${NOISE}

vec2 windAt(vec2 p, float t) {
  float gust = smoothstep(
    0.22,
    0.86,
    noise(vec2(p.x * 2.2 - t * 0.22, p.y * 1.5 + t * 0.03)) * 0.72
      + noise(vec2(p.x * 5.4 - t * 0.58, p.y * 3.0 + t * 0.08) + 17.0) * 0.28
  );
  float phase = p.x * 6.0 + p.y * 2.0 + a_random.x * 8.0;
  float sway = sin(t * 0.88 + phase) * 0.11 + sin(t * 1.73 + phase * 1.7) * 0.045;
  float veer = (noise(p * 1.4 + vec2(-t * 0.16, t * 0.05) + a_random.y * 20.0) - 0.5) * 0.55;
  vec2 direction = normalize(vec2(0.97 + veer, 0.24 + sway));
  return direction * (0.025 + gust * 0.095);
}

void main() {
  vec2 offset = a_state.xy;
  vec2 speed = a_state.zw;
  vec2 relativeWind = windAt(a_root, u_time) * u_amp - speed * 0.035;
  float omega = mix(13.0, 7.0, a_random.z) * (0.88 + a_random.w * 0.24);
  vec2 acceleration = relativeWind * (48.0 + 38.0 * length(relativeWind))
    - omega * omega * offset * (1.0 + 1.5 * dot(offset, offset))
    - speed * omega * 0.24;
  speed += acceleration * u_dt;
  offset += speed * u_dt;
  outState = vec4(clamp(offset, vec2(-0.16), vec2(0.16)), clamp(speed, vec2(-0.7), vec2(0.7)));
  gl_Position = vec4(0.0);
}
`;

const SIMULATION_FRAGMENT = `#version 300 es
precision highp float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}
`;

const BLADE_VERTEX = `#version 300 es
precision highp float;
layout(location = 0) in vec2 a_strip;
layout(location = 1) in vec2 a_root;
layout(location = 2) in vec4 a_random;
layout(location = 3) in vec4 a_state;
uniform float u_time;
uniform float u_aspect;
uniform float u_pointer_strength;
uniform vec2 u_pointer;
uniform vec2 u_velocity;
out vec2 v_uv;
out vec3 v_stroke;
${NOISE}

vec2 pointerBend(vec2 root) {
  vec2 delta = vec2((root.x - u_pointer.x) * u_aspect, root.y - u_pointer.y);
  vec2 velocity = vec2(u_velocity.x * u_aspect, -u_velocity.y);
  float speed = length(velocity);
  vec2 travel = speed > 0.006 ? velocity / speed : vec2(1.0, 0.0);
  vec2 normal = vec2(-travel.y, travel.x);
  float along = dot(delta, travel);
  float across = dot(delta, normal);
  float behind = max(-along - 0.11, 0.0);
  float ahead = max(along - 0.045, 0.0);
  float corridor = exp(-across * across * 105.0 - behind * behind * 24.0 - ahead * ahead * 180.0);
  float side = sign(across + (a_random.x - 0.5) * 0.0008);
  float amount = u_pointer_strength * corridor * (0.012 + min(speed, 2.8) * 0.006) * (0.82 + a_random.z * 0.42);
  return normal * side * amount;
}

void main() {
  vec2 root = a_root;
  float s = a_strip.x;
  float side = a_strip.y;
  float phase = a_random.x * 19.0 + a_random.y * 13.0;
  float wind = sin(u_time * 0.82 + phase) * 0.010
    + sin(u_time * 1.63 + phase * 1.7) * 0.004;
  float angle = 0.85 + (a_random.y - 0.5) * 0.82 + (noise(root * 12.0) - 0.5) * 0.30;
  vec2 direction = normalize(vec2(sin(angle), -cos(angle)));
  vec2 normal = vec2(direction.y, -direction.x);
  float length = 0.073 * (0.58 + a_random.z * 0.92);
  vec2 center = root + vec2(direction.x / u_aspect, direction.y) * (s - 0.5) * length;
  vec2 naturalBend = a_state.xy + vec2(wind, wind * 0.28);
  vec2 interactiveBend = pointerBend(root);
  vec2 bend = naturalBend + interactiveBend;
  float bendCurve = s * s * (3.0 - s) * 0.5;
  center += vec2(bend.x / u_aspect, bend.y) * bendCurve;
  center -= vec2(direction.x / u_aspect, direction.y) * dot(bend, bend) * 0.22 * bendCurve;

  float width = max(0.0062 * (0.62 + a_random.x * 0.76), 0.0013)
    * (1.0 - pow(abs(s - 0.5) * 2.0, 2.15));
  center += vec2(normal.x / u_aspect, normal.y) * side * width * 0.5;
  v_uv = clamp(center, vec2(0.0), vec2(1.0));
  v_stroke = vec3(s, side, a_random.w);
  gl_Position = vec4(center.x * 2.0 - 1.0, 1.0 - center.y * 2.0, 0.0, 1.0);
}
`;

const BLADE_FRAGMENT = `#version 300 es
precision highp float;
in vec2 v_uv;
in vec3 v_stroke;
uniform sampler2D u_mask;
uniform float u_time;
out vec4 outColor;
${NOISE}
${LIGHT}
void main() {
  vec2 p = v_uv;
  float edge = 0.78
    + (noise(vec2(p.x * 7.0, 3.7)) - 0.5) * 0.105
    + sin(p.x * 18.0) * 0.014;
  float field = 1.0 - smoothstep(edge - 0.012, edge + 0.02, p.y);
  float paperMask = texture(u_mask, p).r;
  float tooth = noise(gl_FragCoord.xy * 0.42 + v_stroke.z * 17.0) * 0.60
    + noise(gl_FragCoord.xy * 1.18 - v_stroke.z * 9.0) * 0.40;
  float streak = noise(vec2(v_stroke.y * 2.5 + v_stroke.z * 38.0, v_stroke.x * 8.0));
  float grain = smoothstep(0.23, 0.64, tooth * 0.75 + streak * 0.25);
  float edgeFade = smoothstep(1.0, 0.70, abs(v_stroke.y));
  float alpha = 0.92 * field * edgeFade * mix(1.0, grain, 0.62) * (1.0 - smoothstep(0.32, 0.76, paperMask) * 0.80);
  if (alpha < 0.012) discard;
  float quantized = floor(lightAt(p, u_time) * 4.0 + (v_stroke.z - 0.5) * 0.42) / 4.0 + 0.08;
  vec3 color = colorAt(clamp(quantized, 0.0, 1.0));
  color *= 0.90 + 0.17 * v_stroke.z;
  outColor = vec4(color, alpha);
}
`;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function createProgram(
  gl: WebGL2RenderingContext,
  vertexSource: string,
  fragmentSource: string,
  feedback?: string[],
) {
  const vertex = compileShader(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compileShader(gl, gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }
  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  if (feedback) gl.transformFeedbackVaryings(program, feedback, gl.SEPARATE_ATTRIBS);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program);
    return null;
  }
  return program;
}

function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state += 0x6d2b79f5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4_294_967_296;
  };
}

function createMaskTexture(gl: WebGL2RenderingContext) {
  const mask = document.createElement("canvas");
  mask.width = 512;
  mask.height = 256;
  const context = mask.getContext("2d");
  const texture = gl.createTexture();
  if (!context || !texture) return null;

  context.clearRect(0, 0, mask.width, mask.height);
  context.fillStyle = "#fff";
  context.textAlign = "center";
  context.textBaseline = "middle";
  let fontSize = 112;
  context.font = `700 ${fontSize}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`;
  while (context.measureText("Welcome").width > 456 && fontSize > 76) {
    fontSize -= 2;
    context.font = `700 ${fontSize}px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`;
  }
  context.fillText("Welcome", mask.width / 2, 128);

  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, mask);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindTexture(gl.TEXTURE_2D, null);
  return texture;
}

function createFallbackRenderer(canvas: HTMLCanvasElement): GrasslandRenderer | null {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return null;
  const draw = () => {
    const scaleX = canvas.width / WIDTH;
    const scaleY = canvas.height / HEIGHT;
    context.setTransform(scaleX, 0, 0, scaleY, 0, 0);
    context.fillStyle = "#f7f7f5";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    const gradient = context.createLinearGradient(0, 0, WIDTH * 0.35, HEIGHT * 0.86);
    gradient.addColorStop(0, "#174f2c");
    gradient.addColorStop(0.54, "#246b35");
    gradient.addColorStop(1, "#d4dc5c");
    context.fillStyle = gradient;
    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(WIDTH, 0);
    context.lineTo(WIDTH, 280);
    context.lineTo(WIDTH * 0.56, 290);
    context.lineTo(WIDTH * 0.48, 342);
    context.lineTo(WIDTH * 0.40, 296);
    context.lineTo(0, 276);
    context.closePath();
    context.fill();
    context.fillStyle = "#edf2d8";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `700 108px "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`;
    context.fillText("Welcome", WIDTH / 2, 155);
  };
  return { draw, dispose: () => undefined };
}

export function createGrasslandRenderer(canvas: HTMLCanvasElement): GrasslandRenderer | null {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: true });
  if (!gl) return createFallbackRenderer(canvas);

  const fieldProgram = createProgram(gl, FIELD_VERTEX, FIELD_FRAGMENT);
  const simulationProgram = createProgram(gl, SIMULATION_VERTEX, SIMULATION_FRAGMENT, ["outState"]);
  const bladeProgram = createProgram(gl, BLADE_VERTEX, BLADE_FRAGMENT);
  const maskTexture = createMaskTexture(gl);
  if (!fieldProgram || !simulationProgram || !bladeProgram || !maskTexture) return null;

  const fieldVao = gl.createVertexArray();
  const fieldBuffer = gl.createBuffer();
  const fieldVertices = new Float32Array([
    -1, -1, 0, 1,
    1, -1, 1, 1,
    -1, 1, 0, 0,
    1, 1, 1, 0,
  ]);
  if (!fieldVao || !fieldBuffer) return null;
  gl.bindVertexArray(fieldVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, fieldBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, fieldVertices, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);
  gl.bindVertexArray(null);

  const random = createRandom(0x9e3779b9);
  const bladeData = new Float32Array(MAX_BLADES * 6);
  for (let index = 0; index < MAX_BLADES; index += 1) {
    const offset = index * 6;
    bladeData[offset] = random();
    bladeData[offset + 1] = random() * 0.91;
    bladeData[offset + 2] = random();
    bladeData[offset + 3] = random();
    bladeData[offset + 4] = random();
    bladeData[offset + 5] = random();
  }
  const bladeBuffer = gl.createBuffer();
  const stripBuffer = gl.createBuffer();
  if (!bladeBuffer || !stripBuffer) return null;
  gl.bindBuffer(gl.ARRAY_BUFFER, bladeBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, bladeData, gl.STATIC_DRAW);

  const stripData = new Float32Array((SEGMENTS + 1) * 4);
  for (let index = 0; index <= SEGMENTS; index += 1) {
    const offset = index * 4;
    stripData[offset] = index / SEGMENTS;
    stripData[offset + 1] = -1;
    stripData[offset + 2] = index / SEGMENTS;
    stripData[offset + 3] = 1;
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, stripBuffer);
  gl.bufferData(gl.ARRAY_BUFFER, stripData, gl.STATIC_DRAW);

  const stateBuffers: WebGLBuffer[] = [];
  for (let index = 0; index < 2; index += 1) {
    const buffer = gl.createBuffer();
    if (!buffer) return null;
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(MAX_BLADES * 4), gl.DYNAMIC_COPY);
    stateBuffers.push(buffer);
  }

  const createSimulationVao = (stateBuffer: WebGLBuffer) => {
    const vao = gl.createVertexArray();
    if (!vao) return null;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, bladeBuffer);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 0);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 24, 8);
    gl.bindBuffer(gl.ARRAY_BUFFER, stateBuffer);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 16, 0);
    gl.bindVertexArray(null);
    return vao;
  };

  const createDrawVao = (stateBuffer: WebGLBuffer) => {
    const vao = gl.createVertexArray();
    if (!vao) return null;
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, stripBuffer);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, bladeBuffer);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 0);
    gl.vertexAttribDivisor(1, 1);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 24, 8);
    gl.vertexAttribDivisor(2, 1);
    gl.bindBuffer(gl.ARRAY_BUFFER, stateBuffer);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.FLOAT, false, 16, 0);
    gl.vertexAttribDivisor(3, 1);
    gl.bindVertexArray(null);
    return vao;
  };

  const simulationVaos = stateBuffers.map(createSimulationVao);
  const drawVaos = stateBuffers.map(createDrawVao);
  if (!simulationVaos[0] || !simulationVaos[1] || !drawVaos[0] || !drawVaos[1]) return null;

  const fieldTime = gl.getUniformLocation(fieldProgram, "u_time");
  const fieldMask = gl.getUniformLocation(fieldProgram, "u_mask");
  const simulationTime = gl.getUniformLocation(simulationProgram, "u_time");
  const simulationDelta = gl.getUniformLocation(simulationProgram, "u_dt");
  const simulationAmplitude = gl.getUniformLocation(simulationProgram, "u_amp");
  const bladeTime = gl.getUniformLocation(bladeProgram, "u_time");
  const bladeAspect = gl.getUniformLocation(bladeProgram, "u_aspect");
  const bladePointer = gl.getUniformLocation(bladeProgram, "u_pointer");
  const bladeVelocity = gl.getUniformLocation(bladeProgram, "u_velocity");
  const bladeStrength = gl.getUniformLocation(bladeProgram, "u_pointer_strength");
  const bladeMask = gl.getUniformLocation(bladeProgram, "u_mask");

  gl.clearColor(PAPER[0], PAPER[1], PAPER[2], 1);
  gl.disable(gl.DEPTH_TEST);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  let currentState = 0;
  let simulationTimeValue = 0;
  let simulationStarted = false;
  let disposed = false;

  const stepSimulation = (time: number) => {
    if (simulationStarted && time - simulationTimeValue > 0.5) simulationTimeValue = time - SIMULATION_STEP;
    if (!simulationStarted) {
      simulationTimeValue = time;
      simulationStarted = true;
      return;
    }
    const steps = Math.min(8, Math.max(0, Math.floor((time - simulationTimeValue) / SIMULATION_STEP)));
    if (steps === 0) return;
    gl.useProgram(simulationProgram);
    gl.uniform1f(simulationTime, simulationTimeValue);
    gl.uniform1f(simulationDelta, SIMULATION_STEP);
    gl.uniform1f(simulationAmplitude, 0.72);
    gl.enable(gl.RASTERIZER_DISCARD);
    for (let index = 0; index < steps; index += 1) {
      gl.bindVertexArray(simulationVaos[currentState]);
      gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, stateBuffers[1 - currentState]);
      gl.beginTransformFeedback(gl.POINTS);
      gl.drawArrays(gl.POINTS, 0, MAX_BLADES);
      gl.endTransformFeedback();
      gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER, 0, null);
      currentState = 1 - currentState;
      simulationTimeValue += SIMULATION_STEP;
      gl.uniform1f(simulationTime, simulationTimeValue);
    }
    gl.disable(gl.RASTERIZER_DISCARD);
  };

  return {
    draw(time, pointerX, pointerY, velocityX, velocityY, strength) {
      if (disposed) return;
      stepSimulation(time);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.useProgram(fieldProgram);
      gl.bindVertexArray(fieldVao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, maskTexture);
      gl.uniform1i(fieldMask, 0);
      gl.uniform1f(fieldTime, time);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      gl.useProgram(bladeProgram);
      gl.bindVertexArray(drawVaos[currentState]);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, maskTexture);
      gl.uniform1i(bladeMask, 0);
      gl.uniform1f(bladeTime, time);
      gl.uniform1f(bladeAspect, ASPECT);
      gl.uniform2f(bladePointer, pointerX, 1 - pointerY);
      gl.uniform2f(bladeVelocity, velocityX, velocityY);
      gl.uniform1f(bladeStrength, strength);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, (SEGMENTS + 1) * 2, MAX_BLADES);
      gl.bindVertexArray(null);
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      gl.deleteProgram(fieldProgram);
      gl.deleteProgram(simulationProgram);
      gl.deleteProgram(bladeProgram);
      gl.deleteTexture(maskTexture);
      gl.deleteVertexArray(fieldVao);
      simulationVaos.forEach((vao) => vao && gl.deleteVertexArray(vao));
      drawVaos.forEach((vao) => vao && gl.deleteVertexArray(vao));
      gl.deleteBuffer(fieldBuffer);
      gl.deleteBuffer(bladeBuffer);
      gl.deleteBuffer(stripBuffer);
      stateBuffers.forEach((buffer) => buffer && gl.deleteBuffer(buffer));
    },
  };
}
