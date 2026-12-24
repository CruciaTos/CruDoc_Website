import Split from './Split.jsx'
import Reveal from './Reveal.jsx'

const PAGES = {
  security: {
    k: 'Security', h: 'Built to be\ntrusted.', lead: 'Patient records are the most sensitive thing a clinic holds. CruDoc is built around that.',
    cards: [
      ['Works offline, encrypted', 'CruDoc keeps an encrypted local database on the device, so the clinic keeps running without a connection and syncs when it is back.'],
      ['AI asks before it writes', 'When the AI wants to change something, it asks first. Every change it makes can be undone, and there are no tools that permanently delete records.'],
      ['Every AI action logged', 'AI tools are recorded one by one, so you can see what was done. AI features require consent before they are used.'],
      ['Each clinic kept separate', 'Clinic data is kept apart from every other clinic, and role-based access decides what each member of the team can see.'],
      ['WhatsApp without clinical data', 'Appointment messages carry operational details only, never clinical information, and patients can opt out.'],
    ],
  },
  contact: {
    k: 'Contact', h: 'Get in touch.', lead: 'Questions, a demo, or setting up your clinic: write to us and our team will reply.',
    cards: [['Email', 'hello@crudoc.com']],
  },
}

export default function InfoPage({ slug, onEarlyAccess }) {
  const p = PAGES[slug]
  return (
    <div className="fdark">
      <section className="sec info">
        <div className="sec-h">
          <Reveal as="p" className="sec-k">{p.k}</Reveal>
          <Split as="h1" text={p.h} />
          <Reveal as="p" className="sec-p" delay={0.2}>{p.lead}</Reveal>
        </div>
        <ul className="sf-g">
          {p.cards.map(([t, x], n) => (
            <Reveal as="li" kind="right" key={t} delay={n * 0.07}>
              <div className="sf-c"><h3>{t}</h3><p>{slug === 'contact' ? <a className="lm" href={'mailto:' + x}>{x}</a> : x}</p></div>
            </Reveal>
          ))}
        </ul>
        <p className="sec-more"><a className="btn ea" href="#access" onClick={onEarlyAccess}>Get started</a></p>
      </section>
    </div>
  )
}
