// A movement that follows the page's scroll, baked into pictures. The camera never moves and the body only goes one
// way through the repeat, so the device draws it once at FRAMES points and scrolling just flips between them:
// no 3D work while the page is moving.
import * as THREE from 'three'

const FRAMES = 80

// box: the element that holds it. model() gives { scene, camera, pose(u), free?() }. from: where the page is now, 0 to 1.
export async function follow(box, canvas, model, from) {
  const { scene, camera, pose, free } = await model()
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  const w = box.clientWidth, h = box.clientHeight
  // as sharp as the screen, but no picture over 360,000 pixels: all of them stay in memory
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5, Math.sqrt(360000 / (w * h))))
  renderer.setSize(w, h, false)
  canvas.width = renderer.domElement.width
  canvas.height = renderer.domElement.height
  const paint = canvas.getContext('2d')

  const shots = new Array(FRAMES)
  let shown = -1, dead = false, released = false

  // the picture for where the page is, or the nearest one drawn so far
  const show = () => {
    const want = Math.round(from() * (FRAMES - 1))
    for (let d = 0; d < FRAMES; d++) {
      const i = shots[want - d] ? want - d : shots[want + d] ? want + d : -1
      if (i < 0) continue
      if (i !== shown) {
        paint.clearRect(0, 0, canvas.width, canvas.height)
        paint.drawImage(shots[i], 0, 0)
        shown = i
      }
      return
    }
  }
  // the 3D side is only needed until the last picture is drawn
  const release = () => {
    if (released) return
    released = true
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
    free?.()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  // one picture for each screen refresh, so the page stays responsive meanwhile
  const bake = async (i) => {
    await new Promise(requestAnimationFrame)
    if (dead) return
    pose(i / (FRAMES - 1))
    renderer.render(scene, camera)
    shots[i] = await createImageBitmap(renderer.domElement)
  }

  // every eighth picture first, then the ones in between
  const order = new Set([0, FRAMES - 1])
  for (let i = 8; i < FRAMES; i += 8) order.add(i)
  const first = order.size
  for (const step of [4, 2, 1]) for (let i = 0; i < FRAMES; i += step) order.add(i)
  const list = [...order]

  await renderer.compileAsync(scene, camera)
  for (const i of list.slice(0, first)) await bake(i)
  show()
  ;(async () => {
    for (const i of list.slice(first)) {
      if (dead) return
      await bake(i)
      if (!dead) show()
    }
    release()
  })().catch((err) => console.warn('3D not finished:', err.message))

  return {
    show,
    dispose() {
      dead = true
      release()
      shots.forEach((s) => s?.close())
    },
  }
}
