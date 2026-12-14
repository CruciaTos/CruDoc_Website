import Picker from './Picker.jsx'
import Device from './Device.jsx'

export default function Hero({ sp, onPick, onEarlyAccess }) {
  return (
    <header className="hero" id="top">
      <div>
        <h1 className="sub">Appointments, billing, WhatsApp reports and reminders for physiotherapy, homeopathy and dental clinics. Arriving this December.</h1>
        <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
        <Picker label="Show me" sp={sp} onPick={onPick} />
      </div>
      <Device sp={sp} cur={0} />
    </header>
  )
}
