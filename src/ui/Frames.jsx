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
  const drag = useRef(null)
  const shown = useRef(null)
  const wrap = (i) => (sweep || mode === 'scroll' ? clamp(i, 0, count - 1) : ((i % count) + count) % count)
  const [ready, setReady] = useState(false)
  const [used, setUsed] = useState(false)
  const [full, setFull] = useState('') // the folder whose pictures have all arrived

  const near = (i) => {
    for (let d = 0; d < count; d++) { const im = imgs.current[(i + d) % count] || imgs.current[(i - d + count) % count]; if (im) return im }
  }
  // Always shows one whole picture, the closest one. Blending two of them doubles every edge.
  const draw = (p) => {
    pos.current = p
    const x = cv.current?.getContext('2d')
    const im = near(wrap(Math.round(p)))
    if (!im || !x || im === shown.current) return
    shown.current = im
    x.clearRect(0, 0, w, h)
    x.drawImage(im, 0, 0, w, h)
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
      while (rest.length && !dead) await Promise.all(rest.splice(0, 8).map(get))
      if (!dead) setFull(dir)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load() } }, { rootMargin: '250px' })
    io.observe(box.current)
    return () => { dead = true; io.disconnect() }
  }, [dir, count])

  // A slow first turn tells people it can be moved; it stops for good at the first touch.
  useEffect(() => {
    // A swept model waits for every picture, so its first turn never jumps.
    if (mode !== 'drag' || !ready || used || reduced() || (sweep && full !== dir)) return
    let id = 0, last = 0, on = false
    let angle = sweep ? Math.asin(clamp(pos.current / first - 1, -1, 1)) : 0
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting })
    io.observe(box.current)
    // A swept model swings like a pendulum, easing into each end. Others go round at about seven and a half pictures a second.
    const loop = (t) => {
      const ms = Math.min(t - (last || t), 50)
      last = t
      if (on) {
        if (sweep) { angle += ms / 2000; draw(first + first * Math.sin(angle)) }
        else draw((pos.current + ms / 130) % count)
      }
      id = requestAnimationFrame(loop)
    }
    id = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(id); io.disconnect() }
  }, [mode, ready, used, full])

  const handlers = mode === 'drag' ? {
    onPointerDown: (e) => { if (!ready) return; setUsed(true); drag.current = { x: e.clientX, i: pos.current }; e.currentTarget.setPointerCapture(e.pointerId) },
    onPointerMove: (e) => { if (drag.current) turn(drag.current.i + ((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * count * 0.9) },
    onPointerUp: () => { drag.current = null },
    onPointerCancel: () => { drag.current = null },
    onFocus: () => { if (ready) { setUsed(true); turn(pos.current) } },
    onKeyDown: (e) => { const by = sweep ? Math.round((count - 1) / 24) : 1; const d = { ArrowLeft: -by, ArrowDown: -by, ArrowRight: by, ArrowUp: by, Home: -goal.current, End: count - 1 - goal.current }[e.key]; if (d !== undefined && ready) { e.preventDefault(); setUsed(true); turn(goal.current + d) } },
    tabIndex: 0, role: 'slider', 'aria-label': alt, 'aria-valuemin': sweep ? -sweep : 0, 'aria-valuemax': sweep || 360, 'aria-valuenow': 0, 'aria-valuetext': 'Facing forward',
  } : { role: 'img', 'aria-label': alt }

  return (
    <div ref={box} className={'frames ' + mode + (ready ? ' ready' : '')} style={{ aspectRatio: `${w}/${h}` }} {...handlers}>
      <img src={src(dir, first)} width={w} height={h} alt="" loading={eager ? 'eager' : 'lazy'} draggable="false" />
      <canvas ref={cv} width={w} height={h} aria-hidden="true" />
    </div>
  )
}
