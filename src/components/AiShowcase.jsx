import { useEffect, useRef, useState } from 'react'
import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Ph from './Ph.jsx'
import { glide } from './../motion.js'

// All the AI features as a pinned, scroll-driven list: the section stays on screen while scrolling,
// the active name on the left grows and the matching panel on the right swaps. Wording keeps the doctor in charge.
const ITEMS = [
  { slug: 'ai-receptionist', name: 'AI receptionist', title: 'It picks up. Always.', text: 'Calls answered and booked straight into your calendar, day or night.' },
  { slug: 'voice', name: 'Voice', title: 'Just say it.', text: 'Add follow-ups and look up patients by voice. Instant responses, under 0.4 seconds.' },
  { slug: 'scribe', name: 'AI scribe', title: 'Talk. It drafts the note.', text: 'Record the consultation and CruDoc drafts the note and prescription. You review before it’s saved.' },
  { slug: 'scan', name: 'Scan', title: 'Paper in. Records out.', text: 'Handwritten notes and bills, read into the record. Hindi and Marathi too.' },
  { href: '/for/dental', name: 'RVG detection', pill: 'AI for dental', ph: 'Screenshot: RVG scan detection', title: 'Sharper eyes on every RVG.', text: 'AI-assisted detection on RVG scans, to support the dentist’s review.' },
  { href: '/for/physio', name: 'Angle tracking', pill: 'AI for physio', ph: 'Screenshot: joint angle tracking', title: 'Movement, measured.', text: 'AI-assisted angle tracking, so progress is measured and not guessed.' },
  { slug: 'insights', name: 'Insights', title: 'Know who to call back.', text: 'CruDoc flags expiring packages, patients not seen in a while and overdue payments.' },
]
const N = ITEMS.length

function Panel({ it, on, sp }) {
  const i = it.slug ? FEATURES.findIndex((f) => f.slug === it.slug) : -1
  return (
    <a className={'ai-panel' + (on ? ' on' : '')} href={it.href || '/features/' + it.slug} tabIndex={on ? 0 : -1} aria-hidden={!on}>
      <div className="ai-t">
        <span className="ai-pill">{it.pill || FEATURES[i].tag}</span>
        {it.ph ? <div className="ai-dev ai-devph"><Ph label={it.ph} /></div> : <div className="ai-dev"><Device sp={sp} cur={i} /></div>}
      </div>
      <h3>{it.title}</h3>
      <p>{it.text}</p>
      <span className="lm">Learn more</span>
    </a>
  )
}

export default function AiShowcase({ sp }) {
  const track = useRef(null)
  const [act, setAct] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = track.current
      if (!el) return
      const total = el.offsetHeight - (innerHeight - 48)
      const p = Math.min(1, Math.max(0, (48 - el.getBoundingClientRect().top) / total))
      setAct(Math.min(N - 1, Math.floor(p * N)))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf) }
  }, [])

  const go = (n) => {
    const el = track.current
    const total = el.offsetHeight - (innerHeight - 48)
    glide(el.getBoundingClientRect().top + scrollY - 48 + ((n + 0.5) / N) * total)
  }

  return (
    <div className="ai-wrap">
      <section className="sec ai-head" id="ai">
        <div className="sec-h">
          <Reveal as="p" className="sec-k">AI in your clinic</Reveal>
          <Split as="h2" text={'AI that works\nalongside you.'} />
        </div>
      </section>
      <div className="ai-track" ref={track} style={{ '--n': N }}>
        <div className="ai-pin">
          <ul className="ai-list">
            {ITEMS.map((it, n) => (
              <li key={it.name}><button type="button" className={'ai-li' + (n === act ? ' on' : '')} onClick={() => go(n)}>{it.name}</button></li>
            ))}
          </ul>
          <div className="ai-stage">
            {ITEMS.map((it, n) => <Panel key={it.name} it={it} on={n === act} sp={sp} />)}
          </div>
        </div>
      </div>
      <p className="ai-note">Every AI action asks before it saves, and can be undone. You stay in charge.</p>
    </div>
  )
}
