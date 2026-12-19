import { useEffect, useState } from 'react'
import { lock, reduced, setReady } from '../motion.js'

// Counts 0 to 100, then the black curtain lifts and the hero animates in.
export default function Preloader() {
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (reduced()) { setReady(true); setGone(true); return }
    lock(true)
    const t0 = performance.now(), dur = 1700
    let raf = 0
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur)
      setN(Math.round((1 - Math.pow(1 - p, 3)) * 100))
      if (p < 1) raf = requestAnimationFrame(tick)
      else {
        setOut(true)
        setTimeout(() => { lock(false); setReady(true) }, 350)
        setTimeout(() => setGone(true), 1300)
      }
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  if (gone) return null
  return (
    <div className={'pre' + (out ? ' out' : '')} aria-hidden="true">
      <div className="pre-in">
        <span className="pre-logo">CruDoc</span>
        <span className="pre-n">{String(n).padStart(3, '0')}</span>
      </div>
      <i className="pre-bar" style={{ transform: `scaleX(${n / 100})` }} />
    </div>
  )
}
