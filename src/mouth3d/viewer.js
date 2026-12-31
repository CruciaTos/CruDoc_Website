// The turning mouth, drawn live so it moves at the screen's own refresh rate. Loaded only on the page that shows it.
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { createGlassMaterial, createGumMaterial, createToothMaterial } from './materials.js'

const SWEEP = 1.05 // radians to each side of facing forward
const PICK = { position: ['position', 3], normal: ['normal', 3] }

async function load(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error(res.status)
  let buf = await res.arrayBuffer()
  const b = new Uint8Array(buf, 0, 2)
  // some servers unpack .gz on the way, some do not
  if (b[0] === 0x1f && b[1] === 0x8b) buf = await new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()
  const len = new DataView(buf).getUint32(0, true)
  return { head: JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, len))), buf, base: 4 + len }
}

function geometry({ buf, base }, m) {
  const read = (Type, [at, n]) => new Type(buf, base + at, n)
  const wide = ({ q, min, step }) => Float32Array.from(read(Uint16Array, q), (v, i) => min[i % min.length] + v * step[i % step.length])
  const g = new THREE.BufferGeometry()
  g.setIndex(new THREE.BufferAttribute(read(m.wide ? Uint32Array : Uint16Array, m.index), 1))
  g.setAttribute(PICK.position[0], new THREE.BufferAttribute(wide(m.position), PICK.position[1]))
  g.setAttribute(PICK.normal[0], new THREE.BufferAttribute(read(Int8Array, m.normal), PICK.normal[1], true))
  if (m.color) g.setAttribute('color', m.colorSize === 1
    ? new THREE.BufferAttribute(Uint8Array.from({ length: m.count * 3 }, (_, i) => read(Uint8Array, m.color)[(i / 3) | 0]), 3, true)
    : new THREE.BufferAttribute(read(Uint8Array, m.color), m.colorSize, true))
  if (m.uv) g.setAttribute('uv', new THREE.BufferAttribute(wide(m.uv), 2))
  if (m.gumD) g.setAttribute('gumD', new THREE.BufferAttribute(wide(m.gumD), 1))
  return g
}

function place(root, mesh, matrix) {
  mesh.matrixAutoUpdate = false
  mesh.matrix.fromArray(matrix)
  root.add(mesh)
  return mesh
}

// box: the element that is dragged and focused. canvas: where it is drawn. Returns { setGum, dispose }.
export async function start(box, canvas, gum) {
  const data = await load('/media/mouth/mouth.bin.gz')
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.toneMapping = THREE.NeutralToneMapping
  renderer.toneMappingExposure = 0.95

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04)
  pmrem.dispose()
  scene.environment = env.texture
  scene.environmentIntensity = 0.5
  scene.add(new THREE.HemisphereLight('#FFFFFF', '#D9C4BE', 0.7))

  // the lamps travel with the camera, so the front is always lit
  const rig = new THREE.Group()
  const aim = new THREE.Object3D()
  rig.add(aim)
  for (const [colour, power, x, y, z] of [['#FFF2E2', 1.35, 70, 75, 100], ['#E4ECFF', 0.45, -100, 5, 80], ['#C8DCFF', 0.7, -20, 55, -130]]) {
    const lamp = new THREE.DirectionalLight(colour, power)
    lamp.position.set(x, y, z)
    lamp.target = aim
    rig.add(lamp)
  }
  scene.add(rig)

  const gums = data.head.gums.map((m) => {
    const bone = m.name.startsWith('bone')
    const solid = bone ? null : createGumMaterial()
    const glass = createGlassMaterial(bone ? 'bone' : 'gum')
    const mesh = place(scene, new THREE.Mesh(geometry(data, m), solid || glass), m.matrix)
    return { mesh, solid, glass }
  })
  const shapes = {}
  for (const [k, m] of Object.entries(data.head.shapes)) shapes[k] = { geometry: geometry(data, m), material: createToothMaterial(+k.slice(1), m.crownHeight) }
  for (const t of data.head.teeth) place(scene, new THREE.Mesh(shapes[t.shape].geometry, shapes[t.shape].material), t.matrix)

  // the same view and crop the still pictures were taken with
  const camera = new THREE.PerspectiveCamera(30, 1000 / 860, 1, 2000)
  camera.setViewOffset(1000, 860, 17, 75, 965, 778)
  const target = new THREE.Vector3(0, 0, -10)

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let angle = 0, goal = 0, speed = 0, phase = 0, ramp = 0, touched = still, drag = null, raf = 0, last = 0, seen = false, dirty = true
  let ratio = Math.min(devicePixelRatio, 1.5), slow = 0, count = -30, refresh = 1000 / 60

  const draw = () => {
    camera.position.set(target.x + 142 * Math.cos(0.1) * Math.sin(angle), target.y + 142 * Math.sin(0.1), target.z + 142 * Math.cos(0.1) * Math.cos(angle))
    camera.lookAt(target)
    rig.position.copy(target)
    rig.quaternion.copy(camera.quaternion)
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
      phase += (dt / 2) * THREE.MathUtils.smoothstep(ramp, 0, 1)
      angle = goal = SWEEP * Math.sin(phase)
    } else {
      if (!drag && speed) {
        goal = THREE.MathUtils.clamp(goal + speed * dt, -SWEEP, SWEEP)
        speed = Math.abs(speed) < 0.02 || Math.abs(goal) === SWEEP ? 0 : speed * Math.exp(-4 * dt)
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
    const deg = -Math.round(THREE.MathUtils.radToDeg(goal)) // the camera goes one way, the teeth seem to go the other
    box.setAttribute('aria-valuenow', deg)
    box.setAttribute('aria-valuetext', deg ? `Turned ${Math.abs(deg)} degrees ${deg < 0 ? 'left' : 'right'}` : 'Facing forward')
  }
  const turn = (to) => { goal = THREE.MathUtils.clamp(to, -SWEEP, SWEEP); say(); wake() }
  const hold = () => { touched = true; speed = 0; goal = angle }
  // dragging right pushes the teeth to the right, as in the app
  const perPixel = () => (2 * SWEEP * 0.9) / box.clientWidth
  const on = {
    pointerdown: (e) => { hold(); drag = { x: e.clientX, from: goal, lastX: e.clientX, at: e.timeStamp }; box.setPointerCapture(e.pointerId); say() },
    pointermove: (e) => {
      if (!drag) return
      const dt = (e.timeStamp - drag.at) / 1000
      if (dt > 0) speed = THREE.MathUtils.clamp((-(e.clientX - drag.lastX) * perPixel()) / dt, -4, 4)
      drag.lastX = e.clientX
      drag.at = e.timeStamp
      turn(drag.from - (e.clientX - drag.x) * perPixel())
    },
    pointerup: (e) => { if (drag && (e.timeStamp - drag.at > 80 || still)) speed = 0; drag = null; wake() },
    pointercancel: () => { drag = null; speed = 0 },
    focus: () => { if (!touched) { hold(); say() } },
    keydown: (e) => {
      const step = Math.PI / 36
      const to = { ArrowLeft: goal + step, ArrowDown: goal + step, ArrowRight: goal - step, ArrowUp: goal - step, Home: 0, End: -SWEEP }[e.key]
      if (to === undefined) return
      e.preventDefault()
      hold()
      goal = angle
      turn(to)
    },
  }
  for (const [k, fn] of Object.entries(on)) box.addEventListener(k, fn)

  const setGum = (next) => {
    gums.forEach((g) => {
      g.mesh.visible = next === 'glass' || !!g.solid
      g.mesh.material = next === 'glass' ? g.glass : g.solid || g.glass
    })
    dirty = true
    wake()
  }

  const sizes = new ResizeObserver(size)
  const views = new IntersectionObserver(([e]) => { seen = e.isIntersecting; last = 0; if (seen) { dirty = true; wake() } })
  renderer.setPixelRatio(ratio)
  renderer.setSize(box.clientWidth, box.clientHeight, false)
  // both gum styles are made ready now, so neither the first turn nor the first switch stalls
  setGum('glass')
  await renderer.compileAsync(scene, camera)
  setGum('solid')
  await renderer.compileAsync(scene, camera)
  draw()
  // how often this screen really refreshes, timed while nothing else is being drawn
  const ticks = []
  for (let i = 0; i < 9; i++) ticks.push(await new Promise((done) => requestAnimationFrame(done)))
  const gaps = ticks.slice(1).map((t, i) => t - ticks[i]).sort((a, b) => a - b)
  refresh = gaps[gaps.length >> 1]
  sizes.observe(box)
  views.observe(box)

  return {
    setGum,
    dispose() {
      cancelAnimationFrame(raf)
      seen = false
      sizes.disconnect()
      views.disconnect()
      for (const [k, fn] of Object.entries(on)) box.removeEventListener(k, fn)
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      env.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
