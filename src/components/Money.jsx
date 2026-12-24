import Split from './Split.jsx'
import Reveal from './Reveal.jsx'

const CARDS = [
  ['Billing', 'Invoices as the visit closes', 'Collect by UPI, card or cash before the patient leaves, and send the receipt on WhatsApp.', '/features/billing'],
  ['Insights', 'Know who to call back', 'Expiring packages, patients not seen in 30 days and unpaid bills, all in one place.', '/features/insights'],
  ['Appointments', 'A queue that runs smoothly', 'Patients check in, the queue updates, and every doctor’s calendar stays in step.', '/features/appointments'],
  ['Team', 'The right access for everyone', 'Doctors and staff each see what their role needs, across one or many doctors.', '/security'],
]

export default function Money() {
  return (
    <div className="fl">
      <section className="sec" id="clinic">
        <div className="sec-h">
          <Reveal as="p" className="sec-k">The whole clinic</Reveal>
          <Split as="h2" text={'Run the money\nand the day.'} />
        </div>
        <ul className="mn-g">
          {CARDS.map(([k, t, p, href], n) => (
            <Reveal as="li" kind="right" key={k} delay={n * 0.07}>
              <a className="mn-c" href={href}>
                <p className="pk-k">{k}</p>
                <h3>{t}</h3>
                <p className="pk-t">{p}</p>
                <span className="lm">Learn more</span>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>
    </div>
  )
}
