import { useEffect, useRef } from 'react'
import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Split from './Split.jsx'

// Vertical scroll slides a row of product screens sideways while the section stays pinned.
export default function Gallery({ sp }) {
  const sec = useRef(null)
  const track = useRef(null)
  const bar = useRef(null)

  useEffect(() => {
    let dist = 0, raf = 0
    const size = () => {
      dist = Math.max(0, track.current.scrollWidth - innerWidth)
      sec.current.style.height = dist + innerHeight - 48 + 'px'
    }
    const update = () => {
      raf = 0
      const r = sec.current.getBoundingClientRect()
      const range = r.height - (innerHeight - 48)
      const p = range > 0 ? Math.min(1, Math.max(0, -(r.top - 48) / range)) : 0
      track.current.style.transform = `translate3d(${-p * dist}px,0,0)`
      bar.current.style.transform = `scaleX(${p})`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    const resize = () => { size(); on() }
    size(); update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', resize)
    document.fonts?.ready.then(resize)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', resize); cancelAnimationFrame(raf) }
  }, [])

  return (
    <section className="gl fdark" ref={sec} id="inside">
      <div className="gl-pin">
        <div className="gl-track" ref={track}>
          <div className="gl-intro">
            <p className="gl-k">Inside CruDoc</p>
            <Split as="h2" className="gl-h" text={'Every screen,\ncurated.'} />
            <p className="gl-p">Keep scrolling. Less clicking, more patients.</p>
          </div>
          {FEATURES.map((f, i) => (
            <figure className="gl-item" key={f.slug}>
              <figcaption><b>{String(i + 1).padStart(2, '0')}</b>{f.tag}</figcaption>
              <Device sp={sp} cur={i} />
              <p>{f.text}</p>
            </figure>
          ))}
        </div>
        <i className="gl-bar"><u ref={bar} /></i>
      </div>
    </section>
  )
}
