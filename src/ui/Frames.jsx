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
  const at = useRef(first)
  const way = useRef(1)
  const drag = useRef(null)
  const [ready, setReady] = useState(false)
  const [used, setUsed] = useState(false)

  const draw = (i) => {
    at.current = i
    let im = null
    for (let d = 0; d < count && !im; d++) im = imgs.current[(i + d) % count] || imgs.current[(i - d + count) % count]
    const x = cv.current?.getContext('2d')
    if (!im || !x) return
    x.clearRect(0, 0, w, h)
    x.drawImage(im, 0, 0, w, h)
  }
  const turn = (i, byHand) => {
    const n = sweep ? clamp(Math.round(i), 0, count - 1) : ((Math.round(i) % count) + count) % count
    draw(n)
    if (!byHand) return
    const deg = sweep ? Math.round(((n - first) / first) * sweep) : Math.round((n / count) * 360)
    box.current.setAttribute('aria-valuenow', deg)
    box.current.setAttribute('aria-valuetext', deg ? `Turned ${Math.abs(deg)} degrees${sweep ? (deg < 0 ? ' left' : ' right') : ''}` : 'Facing forward')
  }

  const box = useScroll((el) => {
    if (mode !== 'scroll' || !imgs.current.length || reduced()) return
    const r = el.getBoundingClientRect()
    const p = clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.75 + r.height * 0.35))
    draw(Math.min(count - 1, Math.floor(p * count)))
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
      draw(at.current)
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
    let raf = 0, last = 0, on = false
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting })
    io.observe(box.current)
    const loop = (t) => { if (on && t - last > 130) { last = t; if (sweep && (at.current + way.current < 0 || at.current + way.current > count - 1)) way.current *= -1; turn(at.current + way.current) } raf = requestAnimationFrame(loop) }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
  }, [mode, ready, used])

  const handlers = mode === 'drag' ? {
    onPointerDown: (e) => { if (!ready) return; setUsed(true); drag.current = { x: e.clientX, i: at.current }; e.currentTarget.setPointerCapture(e.pointerId) },
    onPointerMove: (e) => { if (drag.current) turn(drag.current.i + ((e.clientX - drag.current.x) / e.currentTarget.clientWidth) * count * 0.9, true) },
    onPointerUp: () => { drag.current = null },
    onPointerCancel: () => { drag.current = null },
    onFocus: () => { if (ready) { setUsed(true); turn(at.current, true) } },
    onKeyDown: (e) => { const d = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, Home: -at.current, End: count - 1 - at.current }[e.key]; if (d !== undefined && ready) { e.preventDefault(); setUsed(true); turn(at.current + d, true) } },
    tabIndex: 0, role: 'slider', 'aria-label': alt, 'aria-valuemin': sweep ? -sweep : 0, 'aria-valuemax': sweep || 360, 'aria-valuenow': 0, 'aria-valuetext': 'Facing forward',
  } : { role: 'img', 'aria-label': alt }

  return (
    <div ref={box} className={'frames ' + mode + (ready ? ' ready' : '')} style={{ aspectRatio: `${w}/${h}` }} {...handlers}>
      <img src={src(dir, first)} width={w} height={h} alt="" loading={eager ? 'eager' : 'lazy'} draggable="false" />
      <canvas ref={cv} width={w} height={h} aria-hidden="true" />
    </div>
  )
}
