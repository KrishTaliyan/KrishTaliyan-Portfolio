// The animated background: ribbons of light threads with signals travelling along them.
// Plain WebGL, no dependencies. One full-screen triangle, one shader.

// c: three colours across the ribbon. gain: overall brightness. y: vertical position. spread: ribbon width.
export const SCENES = {
  home: { c: ['#ff7a45', '#8b5cff', '#19d3c5'], gain: 1, y: -0.02, spread: 1 },
  opsrelay: { c: ['#fb923c', '#2dd4bf', '#0e7490'], gain: 0.8, y: 0.05, spread: 0.9 },
  krikbuzz: { c: ['#c6ff33', '#22c55e', '#0f766e'], gain: 0.75, y: 0, spread: 1.1 },
  finscout: { c: ['#22d3ee', '#3b82f6', '#4f46e5'], gain: 0.8, y: -0.05, spread: 0.85 },
  email: { c: ['#fbbf6b', '#7c4dff', '#c084fc'], gain: 0.85, y: 0.05, spread: 1 },
  nearbitez: { c: ['#7dd3fc', '#14b8a6', '#0f9f8f'], gain: 0.8, y: 0, spread: 1 },
  quiet: { c: ['#8b5cff', '#3b5bdb', '#19d3c5'], gain: 0.42, y: 0.12, spread: 1.25 },
  contact: { c: ['#ff7a45', '#8b5cff', '#19d3c5'], gain: 1, y: 0, spread: 0.7 },
}

const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

const FRAG = `
precision highp float;
uniform vec2 uRes, uMouse;
uniform vec3 uA, uB, uC;
uniform vec4 uPing;              // x, y, age in seconds, strength
uniform float uT, uGain, uY, uSpread, uIntro, uScroll, uPx;

float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }

vec3 ramp(float k){
  return k < .5 ? mix(uA, uB, smoothstep(0., .5, k)) : mix(uB, uC, smoothstep(.5, 1., k));
}

// One ribbon of N threads. It twists, so the threads fan out, meet at a knot and fan out again.
vec3 ribbon(vec2 p, float N, float seed, float amp, float speed){
  float t = uT * speed;
  float s = uScroll * .35;
  float mid = uY + amp * (sin(p.x * 1.15 + t * .50 + seed + s) * .62 + sin(p.x * 2.3 - t * .33 + seed * 2.1) * .24);
  float tw = sin(p.x * 1.05 - t * .28 + seed * 1.7 + s * .6);
  float w = uSpread * (.045 + .36 * abs(tw)) * (.8 + .2 * sin(p.x * 2. + t * .4));
  float v = (p.y - mid) / w;
  if (abs(v) > 1.12) return vec3(0.);

  float f = (v * .5 + .5) * N;
  f += sin(p.x * 3.1 + f * .55 + t * .6) * .32;      // threads are never perfectly parallel
  float id = floor(f);
  float d = abs(fract(f) - .5);
  float spacing = 2. * w / N / uPx;                    // pixels between two threads
  float aa = 1. / max(spacing, 1.);
  float line = 1. - smoothstep(aa * .45, aa * 1.35, d);
  line = mix(min(1., 1.5 / max(spacing, .01)) * .75, line, smoothstep(1.6, 3.6, spacing));

  float h = hash(id + seed * 13.);
  float side = tw / sqrt(tw * tw + .03);              // colours cross over smoothly at the knot
  float k = clamp(v * .5 * side + .5, 0., 1.);
  float edge = smoothstep(1.08, .72, abs(v));

  // The signal: a bright head with a long tail, one per thread, each at its own speed.
  float run = fract(p.x * .30 - uT * (.05 + .085 * h) - h * 7.3);
  float head = pow(run, 26.) * smoothstep(1., .994, run) * step(.32, hash(id * 3.7 + seed));
  float base = .13 + .24 * h + .22 * (1. - abs(tw));

  vec3 col = ramp(k);
  vec3 o = col * line * edge * (base + head * 2.5);
  o += vec3(1., .97, .93) * line * edge * pow(run, 160.) * smoothstep(1., .994, run) * 1.1;
  o += col * edge * exp(-v * v * 2.6) * (.030 + .075 * (1. - abs(tw)));   // soft glow in the ribbon
  return o;
}

void main(){
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / uRes.y;

  // The pointer gently parts the threads.
  vec2 m = p - uMouse;
  float g = exp(-dot(m, m) * 9.);
  p.y -= m.y * g * .55;

  // A click sends a ring through them.
  vec2 q = p - uPing.xy;
  float r = length(q);
  float ring = exp(-pow((r - uPing.z * .95) * 7., 2.)) * uPing.w * exp(-uPing.z * 1.5);
  p += (r > .001 ? q / r : vec2(0.)) * ring * .07;

  vec3 bg = vec3(.020, .023, .043);
  bg += uB * .055 * exp(-pow((p.y - uY) * 2.1, 2.)) * uGain;

  vec3 c = ribbon(p, 44., .6, .24, 1.);
  c += ribbon(p * 1.25 + vec2(.7, .05), 30., 3.9, .34, .75) * .60;
  c += ribbon(p * .72 + vec2(-.4, -.04), 22., 7.4, .30, .5) * .34;
  c *= 1. + ring * 2.6 + g * .45;

  float x = gl_FragCoord.x / uRes.x;
  c *= smoothstep(x - .02, x + .22, uIntro * 1.24);     // drawn in from the left on load
  c = bg + c * uGain;
  c = 1. - exp(-c * 1.35);
  c += (hash(dot(gl_FragCoord.xy, vec2(.1271, .3117))) - .5) / 200.;   // hides colour banding
  gl_FragColor = vec4(c, 1.);
}`

const rgb = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 1.35)
const flat = (s) => [...s.c.flatMap(rgb), s.gain, s.y, s.spread]

export async function createSignalField(canvas, { still = false, scene = 'home' } = {}) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' })
  if (!gl) return null

  const compile = (type, src) => {
    const s = gl.createShader(type)
    gl.shaderSource(s, src)
    gl.compileShader(s)
    return s
  }
  const prog = gl.createProgram()
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT))
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG))
  gl.linkProgram(prog)
  // Asking for the result too early freezes the page until the shader is compiled, so wait for it.
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  while (parallel && !gl.isContextLost() && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) {
    await new Promise((resolve) => setTimeout(resolve, 30))
  }
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(gl.getAttachedShaders(prog)?.map((s) => gl.getShaderInfoLog(s)).join('\n') || 'shader did not link')
  }
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.bindAttribLocation(prog, 0, 'p')
  gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0)
  const u = Object.fromEntries(
    ['uRes', 'uMouse', 'uA', 'uB', 'uC', 'uPing', 'uT', 'uGain', 'uY', 'uSpread', 'uIntro', 'uScroll', 'uPx'].map((n) => [n, gl.getUniformLocation(prog, n)]),
  )

  let target = flat(SCENES[scene])
  const now = [...target]
  const mouse = [9, 9]
  const mouseTo = [9, 9]
  const ping = { x: 0, y: 0, at: -99 }
  let quality = Math.min(window.devicePixelRatio || 1, 1.25)
  let t = 14 // a good-looking first frame, also used as the still picture
  let intro = still ? 1 : 0
  let scroll = window.scrollY / window.innerHeight
  let raf = 0
  let last = 0
  let slow = 0

  const resize = () => {
    canvas.width = Math.round(canvas.clientWidth * quality)
    canvas.height = Math.round(canvas.clientHeight * quality)
    gl.viewport(0, 0, canvas.width, canvas.height)
    if (still) draw()
  }
  const toField = (e) => [(e.clientX - innerWidth / 2) / innerHeight, (innerHeight / 2 - e.clientY) / innerHeight]

  function draw() {
    gl.uniform2f(u.uRes, canvas.width, canvas.height)
    gl.uniform2f(u.uMouse, mouse[0], mouse[1])
    gl.uniform3fv(u.uA, now.slice(0, 3))
    gl.uniform3fv(u.uB, now.slice(3, 6))
    gl.uniform3fv(u.uC, now.slice(6, 9))
    gl.uniform1f(u.uGain, now[9])
    gl.uniform1f(u.uY, now[10])
    gl.uniform1f(u.uSpread, now[11])
    gl.uniform4f(u.uPing, ping.x, ping.y, Math.min(t - ping.at, 9), t - ping.at < 4 ? 1 : 0)
    gl.uniform1f(u.uT, t)
    gl.uniform1f(u.uIntro, 1 - (1 - intro) ** 3)
    gl.uniform1f(u.uScroll, scroll)
    gl.uniform1f(u.uPx, 1 / canvas.height)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  function frame(ms) {
    raf = requestAnimationFrame(frame)
    const gap = last ? ms - last : 16
    last = ms
    const dt = Math.min(gap / 1000, 0.05)
    t += dt
    intro = Math.min(1, intro + dt / 1.8)
    const ease = 1 - Math.exp(-dt * 2.6)
    for (let i = 0; i < now.length; i++) now[i] += (target[i] - now[i]) * ease
    const follow = 1 - Math.exp(-dt * 7)
    for (let i = 0; i < 2; i++) mouse[i] += (mouseTo[i] - mouse[i]) * follow
    scroll += (window.scrollY / window.innerHeight - scroll) * follow

    // If the device cannot keep up, draw fewer pixels instead of dropping frames.
    slow = gap > 24 && gap < 200 ? slow + 1 : Math.max(0, slow - 0.5)
    if (slow > 30 && quality > 0.6) {
      quality = Math.max(0.6, quality - 0.2)
      slow = 0
      resize()
    }
    draw()
  }

  const play = () => {
    if (still || raf || document.hidden) return
    last = 0
    raf = requestAnimationFrame(frame)
  }
  const pause = () => {
    cancelAnimationFrame(raf)
    raf = 0
  }
  const onVisibility = () => (document.hidden ? pause() : play())
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return
    const [x, y] = toField(e)
    if (mouseTo[0] === 9) mouse.splice(0, 2, x, y)
    mouseTo.splice(0, 2, x, y)
  }
  const onDown = (e) => {
    const [x, y] = toField(e)
    Object.assign(ping, { x, y, at: t })
  }

  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  document.addEventListener('visibilitychange', onVisibility)
  if (!still) {
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
  }
  resize()
  play()

  return {
    setScene(name) {
      target = flat(SCENES[name] ?? SCENES.quiet)
      if (still) {
        target.forEach((v, i) => (now[i] = v))
        draw()
      }
    },
    destroy() {
      pause()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
    },
  }
}
