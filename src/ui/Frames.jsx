import { useEffect, useRef, useState } from 'react'
import { clamp, reduced, useScroll } from '../motion.js'

const src = (dir, i) => `/media/${dir}/${String(i).padStart(2, '0')}.webp`

// A pre-rendered image sequence. mode "drag": turn it by dragging or with the arrow keys. mode "scroll": moves as the page scrolls.
// With sweep, it turns that many degrees to each side of the middle picture instead of all the way round.
// Every fourth picture loads first, so it can be moved early; the rest fill in afterwards.
export default function Frames({ dir, count, w, h, mode, alt, still = 0, sweep, eager }) {
  const cv = useRef(null)
  const imgs = useRef([])
  const first = sweep ? (count - 1) / 2 : 0
  const pos = useRef(first)
  const goal = useRef(first)
  const raf = useRef(0)
  const way = useRef(1)
  const drag = useRef(null)
  const wrap = (i) => (sweep || mode === 'scroll' ? clamp(i, 0, count - 1) : ((i % count) + count) % count)
  const [ready, setReady] = useState(false)
  const [used, setUsed] = useState(false)

  const near = (i) => {
    for (let d = 0; d < count; d++) { const im = imgs.current[(i + d) % count] || imgs.current[(i - d + count) % count]; if (im) return im }
  }
  // Draws any position, also between two pictures: the two are added together by weight, so the body stays solid while it turns.
  const draw = (p) => {
    pos.current = p
    const x = cv.current?.getContext('2d')
    const lo = Math.floor(p), t = p - lo
    const a = near(wrap(lo)), b = near(wrap(lo + 1))
    if (!a || !x) return
    x.clearRect(0, 0, w, h)
    if (t < 0.01 || a === b) { x.drawImage(a, 0, 0, w, h); return }
    x.globalAlpha = 1 - t
    x.drawImage(a, 0, 0, w, h)
    x.globalCompositeOperation = 'lighter'
    x.globalAlpha = t
    x.drawImage(b, 0, 0, w, h)
    x.globalCompositeOperation = 'source-over'
    x.globalAlpha = 1
  }
  // Glides to a picture on every screen refresh and comes to rest exactly on it.
  const glideTo = (p) => {
    goal.current = p
    if (reduced()) { draw(p); return }
    if (raf.current) return
    let last = performance.now()
    const step = (now) => {
      const left = goal.current - pos.current
      const done = Math.abs(left) < 0.02
      draw(done ? goal.current : pos.current + left * (1 - Math.exp(-(now - last) / 55)))
      last = now
      raf.current = done ? 0 : requestAnimationFrame(step)
    }
    raf.current = requestAnimationFrame(step)
  }
  const turn = (i) => {
    const to = sweep ? clamp(Math.round(i), 0, count - 1) : Math.round(i)
    glideTo(to)
    const n = wrap(to)
    const deg = sweep ? Math.round(((n - first) / first) * sweep) : Math.round((n / count) * 360)
    box.current.setAttribute('aria-valuenow', deg)
    box.current.setAttribute('aria-valuetext', deg ? `Turned ${Math.abs(deg)} degrees${sweep ? (deg < 0 ? ' left' : ' right') : ''}` : 'Facing forward')
  }

  useEffect(() => () => { cancelAnimationFrame(raf.current); raf.current = 0 }, [])

  const box = useScroll((el) => {
    if (mode !== 'scroll' || !imgs.current.length || reduced()) return
    const r = el.getBoundingClientRect()
    const p = clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.75 + r.height * 0.35))
    glideTo(Math.min(count - 1, Math.floor(p * count)))
  })

  useEffect(() => {
    let dead = false
    const list = []
    const get = (i) => { const im = new Image(); im.src = src(dir, i); return im.decode().then(() => { list[i] = im }).catch(() => {}) }
    const load = async () => {
      if (mode === 'scroll' && reduced()) { await get(still); if (!dead) { imgs.current = list; draw(still); setReady(true) } return }
      const all = Array.from({ length: count }, (_, i) => i)
      await Promise.all(all.filter((i) => i % 4 === 0).map(get))
      if (dead) return
      imgs.current = list
      draw(pos.current)
      setReady(true)
      dispatchEvent(new Event('resize'))
      const rest = all.filter((i) => i % 4)
      while (rest.length && !dead) await Promise.all(rest.splice(0, 4).map(get))
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load() } }, { rootMargin: '250px' })
    io.observe(box.current)
    return () => { dead = true; io.disconnect() }
  }, [dir, count])

  // A slow first turn tells people it can be moved; it stops for good at the first touch.
  useEffect(() => {
    if (mode !== 'drag' || !ready || used || reduced()) return
    let id = 0, last = 0, on = false
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting })
    io.observe(box.current)
    // Moves a little on every screen refresh, at about seven and a half pictures a second.
    const loop = (t) => {
      const by = Math.min(t - (last || t), 50) / 130
      last = t
      if (on) {
        let p = pos.current + by * way.current
        if (sweep && (p < 0 || p > count - 1)) { way.current *= -1; p = clamp(p, 0, count - 1) }
        draw(sweep ? p : p % count)
      }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); io.disconnect() }
  }, [mode, ready, used])

  const handlers = mode === 'drag' ? {
    onPointerDown: (e) => { if (!ready) return; setUsed(true); drag.current = { x: e.clientX, i: pos.current }; e.currentTarget.setPointerCapture(e.pointerId) },
    onPointerMove: (e) => { if (drag.current) turn(drag.current.i + ((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * count * 0.9) },
    onPointerUp: () => { drag.current = null },
    onPointerCancel: () => { drag.current = null },
    onFocus: () => { if (ready) { setUsed(true); turn(pos.current) } },
    onKeyDown: (e) => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, Home: -goal.current, End: count - 1 - goal.current }[e.key]; if (d !== undefined && ready) { e.preventDefault(); setUsed(true); turn(goal.current + d) } },
    tabIndex: 0, role: 'slider', 'aria-label': alt, 'aria-valuemin': sweep ? -sweep : 0, 'aria-valuemax': sweep || 360, 'aria-valuenow': 0, 'aria-valuetext': 'Facing forward',
  } : { role: 'img', 'aria-label': alt }

  return (
    <div ref={box} className={'frames ' + mode + (ready ? ' ready' : '')} style={{ aspectRatio: `${w}/${h}` }} {...handlers}>
      <img src={src(dir, first)} width={w} height={h} alt="" loading={eager ? 'eager' : 'lazy'} draggable="false" />
      <canvas ref={cv} width={w} height={h} aria-hidden="true" />
    </div>
  )
}
