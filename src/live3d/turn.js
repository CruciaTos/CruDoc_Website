// A model that turns by itself until touched, drawn live so it moves at the screen's own refresh rate.
import * as THREE from 'three'

// the model files are gzipped; some servers unpack .gz on the way, some do not
export async function load(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(res.status)
  const buf = await res.arrayBuffer()
  const b = new Uint8Array(buf, 0, 2)
  return b[0] === 0x1f && b[1] === 0x8b ? new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : buf
}

// box: the element that is dragged and focused. canvas: where it is drawn.
// model(renderer) gives { scene, camera, view(angle), prepare(), set?(choice), free?() }.
// sweep: radians to each side of facing forward, or 0 to go all the way round.
export async function turn(box, canvas, model, sweep) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  const { scene, camera, view, prepare, set, free } = await model(renderer)

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let angle = 0, goal = 0, speed = 0, phase = 0, ramp = 0, touched = still, drag = null, raf = 0, last = 0, seen = false, dirty = true
  let ratio = Math.min(devicePixelRatio, 1.5), slow = 0, count = -30, refresh = 1000 / 60

  const limit = (a) => (sweep ? THREE.MathUtils.clamp(a, -sweep, sweep) : a)
  const draw = () => {
    view(angle)
    renderer.render(scene, camera)
  }
  const size = () => {
    renderer.setPixelRatio(ratio)
    renderer.setSize(box.clientWidth, box.clientHeight, false)
    dirty = true
    wake()
  }
  const frame = (now) => {
    raf = 0
    const ms = last ? now - last : 16
    const dt = Math.min(ms, 50) / 1000
    last = now
    const before = angle
    if (!touched) {
      ramp = Math.min(1, ramp + dt / 1.5) // it gathers pace from still, then eases into each end
      phase += (dt / 4) * THREE.MathUtils.smoothstep(ramp, 0, 1)
      // a swing there and back takes about 25 s; all the way round, about 24 s
      angle = goal = sweep ? sweep * Math.sin(phase) : phase * 1.05
    } else {
      if (!drag && speed) {
        goal = limit(goal + speed * dt)
        speed = Math.abs(speed) < 0.02 || Math.abs(goal) === sweep ? 0 : speed * Math.exp(-4 * dt)
      }
      angle = still || Math.abs(goal - angle) < 0.0002 ? goal : angle + (goal - angle) * (1 - Math.exp(-dt / 0.07))
    }
    if (dirty || angle !== before) draw()
    dirty = false
    // A device that cannot keep up draws fewer pixels rather than fewer frames. Sharpness is only given up
    // below about 70 a second (or the screen's own rate, if that is lower), and the warm-up is not counted.
    if (angle !== before && ms < 200 && ++count > 0) {
      slow += ms
      if (count === 45) {
        if (slow / count > Math.max(14, refresh * 1.3) && ratio > 1) { ratio = Math.max(1, ratio - 0.25); size() }
        slow = count = 0
      }
    }
    if (seen && (!touched || speed || angle !== goal)) wake()
    else last = 0
  }
  function wake() { if (!raf && seen) raf = requestAnimationFrame(frame) }

  // screen readers hear where it is after the person has turned it
  const say = () => {
    // the camera goes one way, the model seems to go the other
    let deg = -Math.round(THREE.MathUtils.radToDeg(goal))
    if (!sweep) deg = ((deg % 360) + 360) % 360
    box.setAttribute('aria-valuenow', deg)
    box.setAttribute('aria-valuetext', !deg ? 'Facing forward' : sweep ? `Turned ${Math.abs(deg)} degrees ${deg < 0 ? 'left' : 'right'}` : `Turned ${deg} degrees`)
  }
  const turnTo = (to) => { goal = limit(to); say(); wake() }
  const hold = () => { touched = true; speed = 0; goal = angle }
  // dragging right pushes the front of the model to the right, as in the app
  const perPixel = () => ((sweep ? 2 * sweep : 2 * Math.PI) * 0.9) / box.clientWidth
  const on = {
    pointerdown: (e) => { hold(); drag = { x: e.clientX, from: goal, lastX: e.clientX, at: e.timeStamp }; box.setPointerCapture(e.pointerId); say() },
    pointermove: (e) => {
      if (!drag) return
      const dt = (e.timeStamp - drag.at) / 1000
      if (dt > 0) speed = THREE.MathUtils.clamp((-(e.clientX - drag.lastX) * perPixel()) / dt, -4, 4)
      drag.lastX = e.clientX
      drag.at = e.timeStamp
      turnTo(drag.from - (e.clientX - drag.x) * perPixel())
    },
    pointerup: (e) => { if (drag && (e.timeStamp - drag.at > 80 || still)) speed = 0; drag = null; wake() },
    pointercancel: () => { drag = null; speed = 0 },
    focus: () => { if (!touched) { hold(); say() } },
    keydown: (e) => {
      const step = Math.PI / (sweep ? 36 : 12)
      // Home faces forward the short way round; End shows the far end of the turn
      const front = Math.round(goal / (2 * Math.PI)) * 2 * Math.PI
      const to = { ArrowLeft: goal + step, ArrowDown: goal + step, ArrowRight: goal - step, ArrowUp: goal - step, Home: front, End: sweep ? -sweep : front + Math.PI }[e.key]
      if (to === undefined) return
      e.preventDefault()
      hold()
      const at = angle
      goal = at
      turnTo(to)
    },
  }
  for (const [k, fn] of Object.entries(on)) box.addEventListener(k, fn)


  const sizes = new ResizeObserver(size)
  // a model that is mostly scrolled away rests, so it takes nothing from what is being looked at
  const views = new IntersectionObserver(([e]) => { seen = e.intersectionRatio >= 0.3; last = 0; if (seen) { dirty = true; wake() } }, { threshold: [0, 0.3] })
  renderer.setPixelRatio(ratio)
  renderer.setSize(box.clientWidth, box.clientHeight, false)
  view(0)
  await prepare()
  draw()
  // how often this screen really refreshes, timed while nothing else is being drawn
  const ticks = []
  for (let i = 0; i < 9; i++) ticks.push(await new Promise((done) => requestAnimationFrame(done)))
  const gaps = ticks.slice(1).map((t, i) => t - ticks[i]).sort((a, b) => a - b)
  refresh = gaps[gaps.length >> 1]
  sizes.observe(box)
  views.observe(box)

  return {
    set: (choice) => { set?.(choice); dirty = true; wake() },
    dispose() {
      cancelAnimationFrame(raf)
      seen = false
      sizes.disconnect()
      views.disconnect()
      for (const [k, fn] of Object.entries(on)) box.removeEventListener(k, fn)
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      free?.()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
