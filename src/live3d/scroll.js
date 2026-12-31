// A model posed by how far the page has scrolled, gliding there on every screen refresh.
import * as THREE from 'three'

// box: the element that holds it. model() gives { scene, camera, pose(u), free?() }. from: where the page is now, 0 to 1.
export async function follow(box, canvas, model, from) {
  const { scene, camera, pose, free } = await model()
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
  let at = from(), goal = at, raf = 0, last = 0

  const draw = () => { pose(at); renderer.render(scene, camera) }
  const size = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
    renderer.setSize(box.clientWidth, box.clientHeight, false)
    draw()
  }
  const frame = (now) => {
    const dt = last ? Math.min(now - last, 50) / 1000 : 1 / 60
    last = now
    const done = Math.abs(goal - at) < 0.0005
    at = done ? goal : at + (goal - at) * (1 - Math.exp(-dt / 0.09))
    draw()
    raf = done ? 0 : requestAnimationFrame(frame)
    if (done) last = 0
  }

  pose(at)
  await renderer.compileAsync(scene, camera)
  size()
  const sizes = new ResizeObserver(size)
  sizes.observe(box)

  return {
    to(u) {
      goal = u
      if (!raf && goal !== at) raf = requestAnimationFrame(frame)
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
