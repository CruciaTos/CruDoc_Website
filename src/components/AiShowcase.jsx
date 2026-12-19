import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Ph from './Ph.jsx'

// All the AI features, as big dark case-study tiles in two staggered columns (right column sits lower).
// Wording keeps the doctor in charge: CruDoc drafts and assists, the doctor reviews.
// Order matters: tiles alternate left, right, left, right… Each right tile sits a fixed step lower than its left neighbour.
const TILES = [
  { slug: 'ai-receptionist', title: 'It picks up. Always.', text: 'Calls answered and booked straight into your calendar, day or night.' },
  { slug: 'voice', title: 'Just say it.', text: 'Add follow-ups and look up patients by voice. Instant responses, under 0.4 seconds.' },
  { slug: 'scribe', title: 'Talk. It drafts the note.', text: 'Record the consultation and CruDoc drafts the note and prescription. You review before it’s saved.' },
  { slug: 'scan', title: 'Paper in. Records out.', text: 'Handwritten notes and bills, read into the record. Hindi and Marathi too.' },
  { href: '/for/dental', pill: 'AI for dental', ph: 'Screenshot: RVG scan detection', title: 'Sharper eyes on every RVG.', text: 'AI-assisted detection on RVG scans, to support the dentist’s review.' },
  { href: '/for/physio', pill: 'AI for physio', ph: 'Screenshot: joint angle tracking', title: 'Movement, measured.', text: 'AI-assisted angle tracking, so progress is measured and not guessed.' },
  { slug: 'insights', title: 'Know who to call back.', text: 'CruDoc flags expiring packages, patients not seen in a while and overdue payments.' },
]

function Tile({ slug, href, pill, ph, title, text, sp }) {
  const i = slug ? FEATURES.findIndex((f) => f.slug === slug) : -1
  return (
    <Reveal as="article" className="ai-card">
      <a href={href || '/features/' + slug}>
        <div className="ai-t">
          <span className="ai-pill">{pill || FEATURES[i].tag}</span>
          {ph ? <div className="ai-dev ai-devph"><Ph label={ph} /></div> : <div className="ai-dev"><Device sp={sp} cur={i} /></div>}
        </div>
        <h3>{title}</h3>
        <p>{text}</p>
        <span className="lm">Learn more</span>
      </a>
    </Reveal>
  )
}

export default function AiShowcase({ sp }) {
  return (
    <div className="fl">
      <section className="sec ai-sec" id="ai">
        <div className="sec-h">
          <Reveal as="p" className="sec-k">AI in your clinic</Reveal>
          <Split as="h2" text={'AI that works\nalongside you.'} />
        </div>
        <div className="ai-cols">
          <div className="ai-col">{[0, 2, 4, 6].map((n) => <Tile key={n} sp={sp} {...TILES[n]} />)}</div>
          <div className="ai-col ai-col-r">{[1, 3, 5].map((n) => <Tile key={n} sp={sp} {...TILES[n]} />)}</div>
        </div>
        <Reveal as="p" className="ai-note">Every AI action asks before it saves, and can be undone. You stay in charge.</Reveal>
      </section>
    </div>
  )
}
