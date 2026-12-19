import { useEffect, useRef } from 'react'

// Custom cursor (dot + lagging ring, with an optional label) and magnetic buttons. Fine pointers only.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const root = document.documentElement
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, mag = null

    const resetMag = () => { if (mag) { mag.style.setProperty('--mx', '0px'); mag.style.setProperty('--my', '0px'); mag = null } }
    const move = (e) => {
      x = e.clientX; y = e.clientY
      root.classList.add('has-cursor')
      const t = e.target.closest?.('a,button,input,[data-cursor]')
      const c = e.target.closest?.('[data-cursor]')
      ring.current.classList.toggle('hot', !!t)
      ring.current.classList.toggle('lbl', !!c)
      if (c) label.current.textContent = c.dataset.cursor
      const b = e.target.closest?.('.btn,.ft-pill')
      if (mag && mag !== b) resetMag()
      if (b) {
        const r = b.getBoundingClientRect()
        b.style.setProperty('--mx', (e.clientX - (r.left + r.width / 2)) * 0.22 + 'px')
        b.style.setProperty('--my', (e.clientY - (r.top + r.height / 2)) * 0.3 + 'px')
        mag = b
      }
    }
    const down = () => ring.current.classList.add('dn')
    const up = () => ring.current.classList.remove('dn')
    const leave = () => root.classList.remove('has-cursor')
    const loop = () => {
      rx += (x - rx) * 0.16; ry += (y - ry) * 0.16
      dot.current.style.transform = `translate3d(${x}px,${y}px,0)`
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`
      raf = requestAnimationFrame(loop)
    }
    loop()
    addEventListener('pointermove', move)
    addEventListener('pointerdown', down)
    addEventListener('pointerup', up)
    document.addEventListener('pointerleave', leave)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', move); removeEventListener('pointerdown', down); removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave); root.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div className="cur-dot" ref={dot} aria-hidden="true" />
      <div className="cur-ring" ref={ring} aria-hidden="true"><span ref={label} /></div>
    </>
  )
}
