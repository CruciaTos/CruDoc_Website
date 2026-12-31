import { useEffect, useRef, useState } from 'react'
import { clamp, reduced, useScroll } from '../motion.js'

// A still picture that becomes a live 3D model when it comes near the screen, and stays a picture where 3D cannot run.
// model: a file name in ../live3d. sweep: degrees to each side, or 0 to go all the way round. choice: passed to the model.
const MODELS = { mouth: () => import('../live3d/mouth.js'), body: () => import('../live3d/body.js') }

export default function Live({ model, sweep = 0, still, w, h, label, choice, eager }) {
  const [live, setLive] = useState(null)
  const box = useRef(null)
  const cv = useRef(null)

  useEffect(() => {
    let dead = false, made = null
    const start = async () => {
      const [{ turn }, m] = await Promise.all([import('../live3d/turn.js'), MODELS[model]()])
      if (dead) return
      made = await turn(box.current, cv.current, m.default, (sweep * Math.PI) / 180)
      if (dead) made.dispose()
      else setLive(made)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start().catch((err) => console.warn('3D not shown:', err.message)) } }, { rootMargin: '400px' })
    io.observe(box.current)
    return () => { dead = true; io.disconnect(); made?.dispose(); made = null }
  }, [model, sweep])
  useEffect(() => { if (choice) live?.set(choice) }, [live, choice])

  return (
    <div ref={box} className={'frames drag' + (live ? ' ready' : '')} style={{ aspectRatio: `${w}/${h}` }} tabIndex={0} role="slider" aria-label={label} aria-valuemin={sweep ? -sweep : 0} aria-valuemax={sweep || 360} aria-valuenow={0} aria-valuetext="Facing forward">
      <img src={still} width={w} height={h} alt="" loading={eager ? 'eager' : 'lazy'} draggable="false" />
      <canvas ref={cv} aria-hidden="true" />
    </div>
  )
}

// The squat moves as the page scrolls. Anyone who asked for less motion gets one still of it, and no download.
export function Squat() {
  const [live, setLive] = useState(null)
  const made = useRef(null)
  const cv = useRef(null)
  // how far through the repeat the page is
  const where = (el) => {
    const r = el.getBoundingClientRect()
    return clamp((innerHeight * 0.85 - r.top) / (innerHeight * 0.75 + r.height * 0.35))
  }
  const box = useScroll((el) => made.current?.to(where(el)))
  const [calm, setCalm] = useState(false)

  useEffect(() => {
    if (reduced()) { setCalm(true); return }
    let dead = false
    const start = async () => {
      const [{ follow }, m] = await Promise.all([import('../live3d/scroll.js'), import('../live3d/squat.js')])
      if (dead) return
      const it = await follow(box.current, cv.current, m.default, () => where(box.current))
      if (dead) return it.dispose()
      made.current = it
      it.to(where(box.current))
      setLive(it)
    }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); start().catch((err) => console.warn('3D not shown:', err.message)) } }, { rootMargin: '400px' })
    io.observe(box.current)
    return () => { dead = true; io.disconnect(); made.current?.dispose(); made.current = null }
  }, [])

  return (
    <div ref={box} className={'frames scroll' + (live ? ' ready' : '')} style={{ aspectRatio: '399/799' }} role="img" aria-label="A 3D body performing a squat as the page scrolls">
      <img src={`/media/squat/${calm ? '12' : '00'}.webp`} width="399" height="799" alt="" loading="lazy" draggable="false" />
      <canvas ref={cv} aria-hidden="true" />
    </div>
  )
}

export const Body = ({ eager }) => <Live model="body" still="/media/body/00.webp" w={410} h={855} eager={eager} label="A 3D model of the muscles of the body" />
