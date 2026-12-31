// A model posed by how far the page has scrolled, drawn on every screen refresh while it is on the move.
import * as THREE from 'three'

// box: the element that holds it. model() gives { scene, camera, pose(u), free?() }. from: where the page is now, 0 to 1.
export async function follow(box, canvas, model, from) {
  const { scene, camera, pose, free } = await model()
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  let at = from(), raf = 0, last = 0, ratio = Math.min(devicePixelRatio, 1.5), slow = 0, count = 0

  const draw = () => { pose(at); renderer.render(scene, camera) }
  const size = () => {
    renderer.setPixelRatio(ratio)
    renderer.setSize(box.clientWidth, box.clientHeight, false)
    draw()
  }
  const frame = (now) => {
    raf = 0
    const ms = last ? Math.max(1, now - last) : 16
    // read the page as late as possible, and only soften the jumps of a mouse wheel
    const goal = from()
    at = Math.abs(goal - at) < 0.001 ? goal : at + (goal - at) * (1 - Math.exp(-Math.min(ms, 50) / 30))
    draw()
    // a chip that cannot keep up draws fewer pixels rather than fewer frames
    if (last && ms < 200) {
      slow += ms
      if (++count === 30) {
        if (slow / count > 22 && ratio > 1) { ratio = Math.max(1, ratio - 0.25); size() }
        slow = count = 0
      }
    }
    last = at === goal ? 0 : now
    if (last) raf = requestAnimationFrame(frame)
  }

  pose(at)
  await renderer.compileAsync(scene, camera)
  size()
  const sizes = new ResizeObserver(size)
  sizes.observe(box)

  return {
    // the page moved: if nothing is being drawn yet, draw in this same frame
    wake() {
      if (!raf && from() !== at) frame(performance.now())
    },
    dispose() {
      cancelAnimationFrame(raf)
      sizes.disconnect()
      scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose() })
      free?.()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
