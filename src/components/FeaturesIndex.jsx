import { useEffect, useRef, useState } from 'react'
import { FEATURES, HOME_FEATURES } from '../data.js'
import Stats from './Stats.jsx'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'

// Dashed line icons, one per feature (same order as FEATURES).
const ICONS = {
  appointments: <><rect x="8" y="12" width="32" height="28" rx="3" /><path d="M8 21h32M17 7v10M31 7v10" /></>,
  whatsapp: <><path d="M8 10h32v22H22l-9 8v-8H8z" /><path d="M16 19h16M16 25h10" /></>,
  billing: <><path d="M12 6h24v36l-6-4-6 4-6-4-6 4z" /><path d="M18 16h12M18 23h12M18 30h7" /></>,
  reminders: <><path d="M12 34V22a12 12 0 0124 0v12l4 4H8z" /><path d="M20 42h8" /></>,
  'ai-receptionist': <><circle cx="24" cy="24" r="6" /><circle cx="24" cy="24" r="13" /><circle cx="24" cy="24" r="20" /></>,
  voice: <><rect x="18" y="6" width="12" height="22" rx="6" /><path d="M10 24a14 14 0 0028 0M24 38v6" /></>,
  scribe: <><path d="M12 6h18l8 8v28H12z" /><path d="M30 6v8h8M18 24h14M18 31h14M18 38h8" /></>,
  scan: <><path d="M6 16V8h8M34 8h8v8M42 32v8h-8M14 40H6v-8" /><path d="M14 24h20" /></>,
  insights: <><path d="M8 38V22M18 38V14M28 38V26M38 38V10" /><path d="M6 40h36" /></>,
}

export default function FeaturesIndex({ home }) {
  const [i, setI] = useState(0)
  const rows = useRef([])

  // The row nearest the middle of the screen lights up as you scroll; hovering a row also lights it.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      let best = 0, d = Infinity
      rows.current.forEach((el, n) => {
        if (!el) return
        const r = el.getBoundingClientRect()
        const dist = Math.abs(r.top + r.height / 2 - innerHeight * 0.5)
        if (dist < d) { d = dist; best = n }
      })
      setI(best)
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  return (
    <>
    <div className="fdark">
      <section className="fx" id="features">
        <div className="fx-head">
          <Split as="h2" className="fx-h" text="See CruDoc at work." />
        </div>

        <ul className="fx-list">
          {(home ? HOME_FEATURES.map((s) => FEATURES.find((x) => x.slug === s)) : FEATURES).map((f, n) => (
            <li key={f.slug}>
              <Reveal kind={n % 2 ? 'right' : 'left'}>
                <a
                  ref={(el) => { rows.current[n] = el }}
                  className={'fx-row' + (i === n ? ' on' : '')}
                  href={'/features/' + f.slug}
                  onMouseEnter={() => setI(n)}
                >
                  <span className="fx-ic">
                    <svg viewBox="0 0 48 48" aria-hidden="true">{ICONS[f.slug]}</svg>
                  </span>
                  <strong>{f.tag}</strong>
                  <p>{f.lead}</p>
                  <span className="fx-go">Explore →</span>
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
        {home && <p className="fx-more"><a href="/features">See all features ›</a></p>}
      </section>
    </div>
    {!home && <div className="fl"><Stats /></div>}
    </>
  )
}
