import { useState } from 'react'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'

const QA = [
  ['Is CruDoc available now?', 'Yes. Tap Get started and our team will get in touch to set up your clinic.'],
  ['Which clinics is it built for?', 'Physiotherapy, homeopathy and dental clinics, each with its own workflow for sessions, follow-ups and multi-sitting treatments.'],
  ['Can patients book on their own?', 'Yes. Every clinic gets an online booking page with live slots that respect doctor availability. Walk-ins and phone bookings land in the same calendar.'],
  ['How do patients get reports and receipts?', 'On their WhatsApp, the moment they’re ready, with delivery confirmation on every message.'],
  ['What happens when the phone rings after hours?', 'The AI receptionist answers every call day or night, checks real availability, books the slot, sends a confirmation, and hands over to your staff when needed.'],
  ['Will my team need training?', 'No. Every screen is curated so there’s less clicking, and voice commands let you add follow-ups or look up a patient without typing.'],
  ['Does CruDoc work offline?', 'Yes. CruDoc keeps an encrypted local database on the device and syncs when you are back online.'],
  ['Which devices does it run on?', 'Android, iPhone and iPad, Windows and the web.'],
  ['Is patient data safe?', 'Each clinic’s data is kept separate, roles decide who sees what, and the AI asks before it writes, with every change undoable. See the security page for more.'],
  ['Which languages does it support?', 'The app is in English. CruDoc can read handwritten notes in Hindi and Marathi.']
]

export default function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="fq fl" id="faq">
      <div>
        <p className="fq-k">FAQ</p>
        <Split as="h2" className="fq-h" text={'Good\nquestions.'} />
      </div>
      <Reveal as="ul" className="fq-l" delay={0.15}>
        {QA.map(([q, a], n) => (
          <li key={q} className={open === n ? 'on' : ''}>
            <button type="button" aria-expanded={open === n} onClick={() => setOpen(open === n ? -1 : n)}>
              <span>{q}</span><i aria-hidden="true" />
            </button>
            <div className="fq-a"><p>{a}</p></div>
          </li>
        ))}
      </Reveal>
    </section>
  )
}
