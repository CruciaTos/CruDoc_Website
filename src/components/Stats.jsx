import { useEffect, useRef, useState } from 'react'
import Reveal from './Reveal.jsx'

const STATS = [
  { to: 24, suf: '/7', title: 'Always answering', text: 'The AI receptionist picks up every call, day or night, and books straight into your calendar.' },
  { to: 0.4, pre: '<', suf: 's', dec: 1, title: 'Instant response', text: 'Voice commands answer in under 0.4 seconds, built for busy hands in the treatment room.' },
  { to: 3, title: 'Specialities', text: 'Made for physiotherapy, homeopathy and dental clinics, with each speciality’s own workflow.' },
  { to: 1, title: 'Place for it all', text: 'Appointments, billing, WhatsApp reports and reminders together in one clinical HMIS.' },
]

// Number that counts up once when it scrolls into view.
function Count({ to, pre = '', suf = '', dec = 0 }) {
  const ref = useRef(null)
  const [v, setV] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / 1400)
        setV(to * (1 - Math.pow(1 - p, 3)))
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }, { threshold: 0.4 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{pre}{v.toFixed(dec)}{suf}</span>
}

export default function Stats() {
  return (
    <section className="st" aria-label="CruDoc at a glance">
      <p className="st-k">At a glance</p>
      <ul className="st-g">
        {STATS.map((s, n) => (
          <Reveal as="li" kind="right" key={s.title} delay={n * 0.1}>
            <div className="st-c">
              <b><Count {...s} /></b>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
