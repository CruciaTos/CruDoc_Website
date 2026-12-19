import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Peek from './Peek.jsx'

export default function FrontDesk({ sp }) {
  return (
    <div className="fl">
      <section className="sec" id="frontdesk">
        <div className="sec-h">
          <Reveal as="p" className="sec-k">Front desk</Reveal>
          <Split as="h2" text={'Your front desk,\ncovered.'} />
        </div>
        <div className="pk-g">
          <Peek slug="ai-receptionist" sp={sp} kicker="AI receptionist" title="It picks up. Always." text="Calls answered and booked straight into your calendar, day or night." />
          <Peek slug="whatsapp" sp={sp} kicker="WhatsApp" title="Reports, delivered." text="Confirmations, reminders and reports go to the patient’s WhatsApp, with delivery tracking." />
        </div>
      </section>
    </div>
  )
}
