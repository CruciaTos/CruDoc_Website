import Split from './Split.jsx'
import Reveal from './Reveal.jsx'

const STEPS = [
  { tag: 'Appointments', title: 'A patient books.', text: 'Online, by phone, or through the AI receptionist that answers every call. The slot lands straight in your calendar.', href: '/features/appointments' },
  { tag: 'Reminders', title: 'They’re reminded.', text: 'The right nudge goes out before every appointment, so empty slots and no-shows become rare.', href: '/features/reminders' },
  { tag: 'Billing', title: 'The visit closes, the invoice is ready.', text: 'Invoices are generated as the visit ends. UPI, card or cash, paid before the patient leaves.', href: '/features/billing' },
  { tag: 'WhatsApp', title: 'Everything follows on WhatsApp.', text: 'Reports, prescriptions and receipts reach the patient the moment they’re ready, with follow-ups queued.', href: '/features/whatsapp' },
]

// Cards stack on top of one another as you scroll.
export default function HowItWorks() {
  return (
    <section className="hw fdark" id="how">
      <div className="hw-head">
        <p className="hw-k">(How it works)</p>
        <Split as="h2" className="hw-h" text={'One visit,\nfour steps.'} />
      </div>
      <ol className="hw-list">
        {STEPS.map((s, n) => (
          <li key={s.tag} className="hw-li">
            <a className="hw-c" href={s.href} style={{ '--n': n }} data-cursor="Open">
              <b className="hw-n">{String(n + 1).padStart(2, '0')}</b>
              <div className="hw-b">
                <em>{s.tag}</em>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span>Learn more →</span>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}
