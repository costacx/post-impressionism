// brush.js: thousands of loaded brush strokes that follow a current, on linen, with the light on the thick paint. Units: a 720 x 1280 picture.
const { sin, cos, PI, atan2, hypot, min, max, floor, abs } = Math, TAU = PI * 2;
/** Repeatable random number, 0 to 1 */
export const hash = (a, b = 0, c = 0) => { const v = sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - floor(v); };
export const noise = (x, y = 0) => { const i = floor(x), j = floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), m = (a, b, k) => a + (b - a) * k; return m(m(hash(i, j), hash(i + 1, j), u), m(hash(i, j + 1), hash(i + 1, j + 1), u), v); };

// ---- currents: which way the brush goes at each point. An angle: 0 to the right, PI / 2 down ----
/** base: angle or (x, y) => angle. whirls: [x, y, radius, strength]; a negative strength turns the other way */
export const current = (base, whirls = []) => (x, y) => { const b = typeof base === 'function' ? base(x, y) : base; let u = cos(b), v = sin(b); for (const [X, Y, r, s] of whirls) { const dx = x - X, dy = y - Y, d = hypot(dx, dy) + 0.01, k = s * Math.exp(-d * d / (r * r)); u += -dy / d * k; v += dx / d * k; } return atan2(v, u); };
/** Round and round a point. spiral: 0 rings, 0.3 a snail */
export const around = (X, Y, spiral = 0) => (x, y) => atan2(y - Y, x - X) + PI / 2 + spiral;
/** Lines that all go to one point, like the rows of a field */
export const towards = (X, Y, wave = 0) => (x, y) => atan2(y - Y, x - X) + wave * sin(x * 0.05 + y * 0.03);

// ---- help to draw the shapes ----
export const P = (d) => new Path2D(d);
export const lin = (q, x, y, X, Y, ...s) => { const l = q.createLinearGradient(x, y, X, Y); s.forEach((c, i) => l.addColorStop(i / (s.length - 1), c)); return l; };
export const oval = (q, x, y, a, b = a, r = 0) => { q.beginPath(); q.ellipse(x, y, max(0, a), max(0, b), r, 0, 7); };
/** Several patches of colour: [x, y, a, b, color, turn] */
export const patches = (list) => (q) => list.forEach(([x, y, a, b, c, r = 0]) => { q.fillStyle = c; oval(q, x, y, a, b, r); q.fill(); });

// ---- the paint ----
const V = `#version 300 es
in vec2 q; in vec2 a, b, c, d; in vec3 col; in vec4 m; out vec2 uv; out vec3 C; flat out vec4 M; uniform vec2 R;
void main(){ float s = q.x * 3.; vec2 P, D, p0, p1, p2, p3; if (s < 1.) { p0 = a * 2. - b; p1 = a; p2 = b; p3 = c; } else if (s < 2.) { s -= 1.; p0 = a; p1 = b; p2 = c; p3 = d; } else { s -= 2.; p0 = b; p1 = c; p2 = d; p3 = d * 2. - c; }
  P = .5 * (2. * p1 + (p2 - p0) * s + (2. * p0 - 5. * p1 + 4. * p2 - p3) * s * s + (3. * p1 - p0 - 3. * p2 + p3) * s * s * s); D = .5 * ((p2 - p0) + 2. * (2. * p0 - 5. * p1 + 4. * p2 - p3) * s + 3. * (3. * p1 - p0 - 3. * p2 + p3) * s * s); vec2 n = normalize(vec2(-D.y, D.x) + 1e-5); P += n * q.y * m.x * .5; uv = q; C = col; M = m; gl_Position = vec4(P.x / 360. - 1., 1. - P.y / 640., 0., 1.); }`;
const FS = `#version 300 es
precision highp float; in vec2 uv; in vec3 C; flat in vec4 M; out vec4 o;
float h(float a){ return fract(sin(a * 91.7) * 43758.5); } float n1(float x){ float i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(h(i), h(i + 1.), f); }
void main(){ float s = M.y * 97., k = max(4., M.x * .55), v = uv.y * .5 + .5, br = n1(v * k + s), fine = n1(v * k * 2.7 + s * 3.); float side = .90 + .1 * n1(uv.x * 6. + s) - .06 * fine; if (abs(uv.y) > side) discard; float ro = uv.y * uv.y * min(.28, M.x * .012), e0 = .05 * br + ro, e1 = 1. - (.03 + .18 * n1(v * k * 1.3 + s * 7.)) - ro * .7; if (uv.x < e0 || uv.x > e1 * M.w) discard; float dry = smoothstep(.62, 1., uv.x / M.w) * fine; if (dry > .62) discard;
  float edge = smoothstep(.45, .85, abs(uv.y)) * .35, end = smoothstep(.72, .9, uv.x) * .25; float ht = .30 + .35 * br + .18 * fine + edge + end; vec3 c = C * (.86 + .20 * br + .10 * fine); c = mix(c, c * vec3(1.1, 1., .86), n1(v * 3. + s * 2.) * .5); o = vec4(c, clamp(ht * M.z, 0.02, 1.)); }`;
const LF = `#version 300 es
precision highp float; uniform sampler2D A; uniform vec2 R; out vec4 o; float H(vec2 p){ return texture(A, p).a; }
void main(){ vec2 u = gl_FragCoord.xy / R, e = 1.2 / R * R.x / 1080.; vec4 c = texture(A, u); float a = H(u + vec2(e.x, 0.)) - H(u - vec2(e.x, 0.)), b = H(u + vec2(0., e.y)) - H(u - vec2(0., e.y)); vec3 n = normalize(vec3(-a * 1.6, -b * 1.6, 1.)), l = normalize(vec3(-.55, .62, .62)); float d = dot(n, l) / .62; vec3 k = c.rgb * (.36 + .64 * d); float sp = pow(max(dot(n, normalize(l + vec3(0., 0., 1.))), 0.), 34.); k += sp * .10 * vec3(1., .97, .9); float g = dot(k, vec3(.3, .6, .1)); k = mix(vec3(g), k, 1.12); o = vec4(k, 1.); }`;
const UF = `#version 300 es
precision highp float; uniform sampler2D A; uniform vec2 R; out vec4 o; float h(vec2 p){ return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); }
void main(){ vec2 u = gl_FragCoord.xy / R; vec4 c = texture(A, vec2(u.x, 1. - u.y)); vec2 g = gl_FragCoord.xy * 1080. / R.x / 5.; float w = mod(floor(g.x) + floor(g.y), 2.), k = w < 1. ? abs(fract(g.x) - .5) : abs(fract(g.y) - .5); vec3 linen = vec3(.86, .77, .61) * (.90 + .10 * h(floor(g)) - .16 * k * k * 4.); float a = smoothstep(.4, .6, c.a); o = vec4(mix(linen, c.rgb / max(c.a, .01) * .80, a), mix(.16 - .25 * k * k, .14, a)); }`;
const FULL = '#version 300 es\nin vec2 q; void main(){ gl_Position = vec4(q, 0., 1.); }', N = 14, SIZE = 15;
/** Makes the canvas. Returns paint(regions, t). A region, from back to front:
    draw(q): its shape and colours, with the canvas API. flow(x, y): the current. size, len: of the strokes. gap: 0.5, lower is denser.
    vary: how much the colour changes from stroke to stroke. lift: thickness of the paint. drift: speed along the current.
    when(x, y): second in which that point gets painted. at: [x, y], a point that moves with the object. lines(): strokes from line() */
export function studio(W, H) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; document.body.appendChild(cv); const gl = cv.getContext('webgl2', { preserveDrawingBuffer: true });
  const prog = (a, b, names) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]]) { const k = gl.createShader(t); gl.shaderSource(k, s); gl.compileShader(k); if (!gl.getShaderParameter(k, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(k)); gl.attachShader(p, k); } names.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); return p; };
  const STROKE = prog(V, FS, ['q', 'a', 'b', 'c', 'd', 'col', 'm']), LIGHT = prog(FULL, LF, ['q']), UNDER = prog(FULL, UF, ['q']);
  const buffer = (d) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); if (d) gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; }, strip = []; for (let i = 0; i <= N; i++) strip.push(i / N, -1, i / N, 1);
  const va = gl.createVertexArray(); gl.bindVertexArray(va); buffer(strip); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); const ib = buffer(); [2, 2, 2, 2, 3, 4].reduce((o, n, i) => { gl.enableVertexAttribArray(i + 1); gl.vertexAttribPointer(i + 1, n, gl.FLOAT, false, SIZE * 4, o); gl.vertexAttribDivisor(i + 1, 1); return o + n * 4; }, 0);
  const fv = gl.createVertexArray(); gl.bindVertexArray(fv); buffer([-1, -1, 3, -1, -1, 3]); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const texture = (w, h) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; };
  const w = 720, h = 1280, wet = texture(W, H), first = texture(w, h), fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, wet, 0);
  const tmp = document.createElement('canvas'); tmp.width = w; tmp.height = h; const q = tmp.getContext('2d', { willReadFrequently: true }), ID = new Uint8Array(w * h), COL = new Uint8ClampedArray(w * h * 4), G = 4, gw = w / G, gh = h / G;
  const id = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? -1 : ID[(x | 0) + (y | 0) * w];
  return (regions, t = 0) => {
    ID.fill(0); COL.fill(0); regions = regions.flat(9).filter(Boolean);
    regions.forEach((r, i) => {                                                             // who is where, and the first thin coat
      r.box = r.own = null; if (!r.draw) return; q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, w, h); q.save(); r.draw(q); q.restore(); const d = q.getImageData(0, 0, w, h).data, b = [w, h, -1, -1]; let ok = null;
      if (r.when) { let wait = 0; ok = new Uint8Array(gw * gh); for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) ok[x + y * gw] = t > r.when(x * G + 2, y * G + 2) + 0.08 + 0.14 * noise(x * 0.3, y * 0.3) ? 1 : (wait++, 0); if (wait) r.own = d; else ok = null; }
      for (let y = 0, k = 0; y < h; y++) for (let x = 0; x < w; x++, k++) if (d[k * 4 + 3] > 120) { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; if (ok && !ok[(x >> 2) + (y >> 2) * gw]) continue; ID[k] = i + 1; COL[k * 4] = d[k * 4]; COL[k * 4 + 1] = d[k * 4 + 1]; COL[k * 4 + 2] = d[k * 4 + 2]; COL[k * 4 + 3] = 255; }
      if (b[2] >= 0) r.box = b;
    });
    const out = [];
    regions.forEach((r, i) => {
      const { size = 14, len = 60, gap = 0.5, vary = 0.16, flow = () => 0, drift = 0, coats = 2, lift = 1, at = [0, 0], when, seed = 0 } = r;
      const own = r.own, ink = own || COL, mine = (x, y) => { const z = id(x, y); return z === i + 1 || (own && z >= 0 && z < i + 1 && own[((x | 0) + (y | 0) * w) * 4 + 3] > 120); };   // own: still being painted, its strokes go first
      if (r.box) for (let k = 0; k < coats; k++) {
        const [x0, y0, x1, y1] = r.box, s = size * (k ? 1 : 1.35), dx = s * (k ? 1.25 : 1) * (gap / 0.5) * 1.5, dy = dx / 1.5, all = [];
        for (let n = floor((y0 - s - at[1]) / dy); at[1] + n * dy <= y1 + s; n++) for (let m = floor((x0 - s - at[0]) / dx); at[0] + m * dx <= x1 + s; m++) all.push([at[0] + m * dx + (hash(m, n, k + seed) - 0.5) * dy * 1.4, at[1] + n * dy + (hash(n, m, k + 3 + seed) - 0.5) * dy * 1.4, hash(m + 7, n, k + seed)]);
        all.sort((a, b) => a[2] - b[2]);
        const step = (x, y, l) => { const g = flow(x, y), f = flow(x + cos(g) * l * 0.5, y + sin(g) * l * 0.5); return [x + cos(f) * l, y + sin(f) * l]; };
        for (const [X, Y, u] of all) {
          let x = X, y = Y; if (drift) { const m = ((t * drift / len + u) % 1 - 0.5) * len / 4; for (let n = 0; n < 4; n++) [x, y] = step(x, y, m); }
          if (!mine(x, y)) continue; let grow = 1; if (when) { grow = min(1, (t - when(x, y) - u * 0.18) / 0.22); if (grow <= 0.08) continue; }
          const c = ((x | 0) + (y | 0) * w) * 4, l = len * (0.6 + 0.8 * hash(u, 5)) / 3, line = [[x, y]];
          for (const m of [1, -1]) { let a = x, b = y; for (let n = 0; n < (m > 0 ? 2 : 1); n++) { let [A, B] = step(a, b, l * m); if (!mine(A, B) && id(A, B) !== -1) { [A, B] = step(a, b, l * m * 0.45); if (!mine(A, B)) [A, B] = step(a, b, l * m * 0.12); } a = A; b = B; m > 0 ? line.push([a, b]) : line.unshift([a, b]); } }
          const g = (hash(u, 1) - 0.5) * 2 * vary, v = (hash(u, 2) - 0.5) * 2 * vary, f = (n, e) => min(1, max(0, ink[c + n] / 255 + e));
          out.push(line[0][0], line[0][1], line[1][0], line[1][1], line[2][0], line[2][1], line[3][0], line[3][1], f(0, g + v * 0.7), f(1, g), f(2, g - v * 0.7), s * (0.75 + 0.5 * hash(u, 3)), hash(u, 4) + 0.01, lift, grow);
        }
      }
      if (r.lines) for (const L of r.lines(t)) for (const v of L) out.push(v);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.viewport(0, 0, W, H); gl.useProgram(UNDER); gl.bindVertexArray(fv); gl.uniform2f(gl.getUniformLocation(UNDER, 'R'), W, H); gl.bindTexture(gl.TEXTURE_2D, first); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, COL); gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.useProgram(STROKE); gl.bindVertexArray(va); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.DYNAMIC_DRAW); if (out.length) gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, strip.length / 2, out.length / SIZE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.useProgram(LIGHT); gl.bindVertexArray(fv); gl.bindTexture(gl.TEXTURE_2D, wet); gl.uniform2f(gl.getUniformLocation(LIGHT, 'R'), W, H); gl.drawArrays(gl.TRIANGLES, 0, 3); return out.length / SIZE;
  };
}
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'path');
/** Strokes one after another along a path: contours, stems, smiles. k: 0 to 1, how much of it is painted. For lines: () => line(…) */
export function line(d, color, size = 8, { len = 46, lift = 1, k = 1 } = {}) {
  if (d.lastIndexOf('M') > 0) return d.split(/(?=M)/).flatMap((s) => line(s, color, size, { len, lift, k })); if (k <= 0) return [];
  svg.setAttribute('d', d); const T = svg.getTotalLength(), n = max(1, Math.round(T / (len * 0.72))), c = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16) / 255), o = [];
  for (let i = 0; i < n * k; i++) { const a = i / n * T, l = min(len, T - a + 6) / 3, g = (hash(i, n) - 0.5) * 0.14, L = []; for (let j = 0; j < 4; j++) { const p = svg.getPointAtLength(min(T, a + j * l)); L.push(p.x, p.y); } o.push([...L, ...c.map((v) => min(1, max(0, v + g))), size * (0.85 + 0.3 * hash(i, 9)), hash(i, 3, n) + 0.01, lift, min(1, n * k - i)]); } return o;
}
/** Moves, turns (r) and sizes (s) a group of regions drawn around (0, 0) */
export const place = (regions, x, y, { s = 1, r = 0 } = {}) => regions.flat(9).filter(Boolean).map((R) => { const c = cos(r), n = sin(r), to = (a, b) => [x + (a * c - b * n) * s, y + (a * n + b * c) * s], from = (X, Y) => { const a = (X - x) / s, b = (Y - y) / s; return [a * c + b * n, -a * n + b * c]; }, k = s ** 0.8;
  return { ...R, at: to(...(R.at || [0, 0])), size: (R.size || 14) * k, len: (R.len || 60) * k, draw: R.draw && ((q) => { q.translate(x, y); q.rotate(r); q.scale(s, s); R.draw(q); }), flow: R.flow && ((X, Y) => R.flow(...from(X, Y)) + r), when: R.when && ((X, Y) => R.when(...from(X, Y))), lines: R.lines && ((t) => R.lines(t).map((L) => { const o = [...L]; for (let i = 0; i < 8; i += 2) [o[i], o[i + 1]] = to(L[i], L[i + 1]); o[11] *= s; return o; })) }; });
/** A word: dark strokes behind and thick paint on top. when(x, y) paints it little by little */
export const word = (text, x, y, size, color, { dark = '#1b2350', when, font = "'Archivo Black'", edge = 0.2 } = {}) => { const set = (q) => { q.textAlign = 'center'; q.lineJoin = 'round'; q.font = `${size}px ${font}`; }, k = max(4.6, min(7, size * 0.062)); return [dark && { draw: (q) => { set(q); q.strokeStyle = q.fillStyle = dark; q.lineWidth = max(10, size * edge); q.strokeText(text, x + 2, y + 3); q.fillText(text, x + 2, y + 3); }, flow: (X) => 0.4 * sin(X * 0.02), size: 9, len: 34, vary: 0.07, when }, { draw: (q) => { set(q); q.fillStyle = color; q.fillText(text, x, y); }, flow: (X) => 0.9 + 0.5 * sin(X * 0.03), size: k, len: size * 0.2, vary: 0.06, lift: 1.5, coats: 3, when: when && ((X, Y) => when(X, Y) + 0.25) }]; };
/** A flower with petals of thick paint. k: 0 to 1, how open it is */
export const flower = (x, y, r, color, { heart = '#2a1c3c', petals = 7, turn = 0, k = 1 } = {}) => { const o = []; if (k <= 0.05) return o; r *= k; for (let i = 0; i < petals; i++) { const a = i / petals * TAU + turn; o.push(...line(`M${x + cos(a) * r * 0.25} ${y + sin(a) * r * 0.2}Q${x + cos(a + 0.35) * r * 0.9} ${y + sin(a + 0.35) * r * 0.75} ${x + cos(a) * r * 1.5} ${y + sin(a) * r * 1.2}`, color, r * 0.82, { len: 90, lift: 1.3 })); } return [...o, ...line(`M${x - r * 0.3} ${y}L${x + r * 0.3} ${y - 2}`, heart, r * 0.6, { len: 60, lift: 1.4 })]; };
