import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Ph from './Ph.jsx'

const ITEMS = [
  ['Works offline', 'An encrypted local database keeps the clinic running without a connection and syncs when you are back online.'],
  ['AI with a safety net', 'AI asks before it writes, and every change it makes can be undone.'],
  ['Every action logged', 'AI tools are logged one by one, and AI use needs consent.'],
  ['Kept separate, by role', 'Each clinic’s data is kept apart, and roles decide who sees what.'],
]

export default function Safe() {
  return (
    <div className="fdark">
      <section className="sec safe" id="safe">
        <Ph label="Background image: security" className="ph-bg" />
        <div className="sec-h">
          <Reveal as="p" className="sec-k">Security</Reveal>
          <Split as="h2" text={'Safe by design.'} />
        </div>
        <ul className="sf-g">
          {ITEMS.map(([t, p], n) => (
            <Reveal as="li" kind="left" key={t} delay={(ITEMS.length - 1 - n) * 0.07}>
              <div className="sf-c"><h3>{t}</h3><p>{p}</p></div>
            </Reveal>
          ))}
        </ul>
        <p className="sec-more"><a className="lm" href="/security">Read about security</a></p>
      </section>
    </div>
  )
}
