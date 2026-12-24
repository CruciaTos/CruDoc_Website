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
  { slug: 'ai-receptionist', name: 'AI receptionist', title: 'It picks up. Always.', note: 'Fewer missed calls, and a calendar that fills while you work.', ic: 'phone' },
  { slug: 'voice', name: 'Voice', title: 'Just say it.', text: 'Add follow-ups and look up patients by voice. Instant responses, under 0.4 seconds.', note: 'Hands-free for the small things, so you stay with the patient.', ic: 'mic' },
  { slug: 'scribe', name: 'AI scribe', title: 'Talk. It drafts the note.', text: 'Record the consultation and CruDoc drafts the note and prescription. You review before it’s saved.', note: 'A drafted note to review, edit and save, not a blank page.', ic: 'doc' },
  { slug: 'scan', name: 'Scan', title: 'Paper in. Records out.', text: 'Handwritten notes and bills, read into the record. Hindi and Marathi too.', note: 'Old paper records become searchable ones.', ic: 'scan' },
  { href: '/for/dental', name: 'RVG detection', pill: 'AI for dental', ph: 'Screenshot: RVG scan detection', title: 'Sharper eyes on every RVG.', text: 'AI-assisted detection on RVG scans, to support the dentist’s review.', note: 'A second look on every scan. The call stays with the dentist.', ic: 'eye' },
  { href: '/for/physio', name: 'Angle tracking', pill: 'AI for physio', ph: 'Screenshot: joint angle tracking', title: 'Movement, measured.', text: 'AI-assisted angle tracking, so progress is measured and not guessed.', note: 'Numbers to compare session to session, not guesses.', ic: 'angle' },
  { slug: 'insights', name: 'Insights', title: 'Know who to call back.', text: 'CruDoc flags expiring packages, patients not seen in a while and overdue payments.', note: 'A short list of who needs a call today.', ic: 'bars' },
]
const N = ITEMS.length

const ICONS = {
  phone: <path d="M7 4h3l1.5 4-2 1.2a9 9 0 0 0 4.3 4.3L15 11.5l4 1.5v3a2 2 0 0 1-2 2A13 13 0 0 1 5 6a2 2 0 0 1 2-2z" />,
  mic: <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" /></>,
  doc: <><path d="M7 3h7l4 4v14H7z" /><path d="M14 3v4h4M10 12h5M10 16h5" /></>,
  scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  angle: <path d="M4 19h16M4 19L15 6M10 19a6 6 0 0 0-2-4.5" />,
  bars: <path d="M5 20V12M12 20V5M19 20v-5" />,
}
const Icon = ({ n }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{ICONS[n]}</svg>

function Panel({ it, on, past, sp }) {
  const i = it.slug ? FEATURES.findIndex((f) => f.slug === it.slug) : -1
  return (
    <a className={'ai-panel' + (on ? ' on' : past ? ' past' : '')} href={it.href || '/features/' + it.slug} tabIndex={on ? 0 : -1} aria-hidden={!on}>
      <div className="ai-frame">
        <div className="ai-t">
          <span className="ai-pin-l">{it.pill || it.name}</span>
          {it.ph ? <div className="ai-dev ai-devph"><Ph label={it.ph} /></div> : <div className="ai-dev"><Device sp={sp} cur={i} /></div>}
        </div>
      </div>
      <div className="ai-foot">
        <p className="ai-d">{it.text}</p>
        <p className="ai-n">{it.note}<span className="ai-more">Learn more →</span></p>
      </div>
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
              <li key={it.name}><span className={'ai-ic' + (n === act ? ' on' : '')}><Icon n={it.ic} /></span><button type="button" className={'ai-li' + (n === act ? ' on' : '')} onClick={() => go(n)}>{it.name}</button></li>
            ))}
          </ul>
          <div className="ai-stage">
            {ITEMS.map((it, n) => <Panel key={it.name} it={it} on={n === act} past={n < act} sp={sp} />)}
          </div>
        </div>
      </div>
      <p className="ai-note">Every AI action asks before it saves, and can be undone. You stay in charge.</p>
    </div>
  )
}
