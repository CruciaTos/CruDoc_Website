import { useMemo } from 'react'
import { SPECIALITIES } from '../data.js'

const st = (i, extra) => ({ '--i': i, ...extra })

export default function Device({ sp, cur }) {
  const { names: n, service: s, label } = SPECIALITIES[sp]
  const wave = useMemo(
    () => Array.from({ length: 26 }, () => ({
      animationDelay: `${(-Math.random()).toFixed(2)}s`,
      animationDuration: `${(0.5 + Math.random() * 0.7).toFixed(2)}s`,
    })),
    [],
  )
  const on = (i) => 'sc' + (cur === i ? ' on' : '')

  return (
    <div className="dev">
      <div className="top">Dr. Asha Kulkarni · Today<span>{label}</span></div>

      <div className={on(0)}>
        <div className="row a" style={st(0)}><b>10:00</b><div><span>{n[0]}</span><small>{s}</small></div><u>Done</u></div>
        <div className="row a" style={st(1)}><b>12:30</b><div><span>{n[1]}</span><small>{s}</small></div><u>Done</u></div>
        <div className="row a hl" style={st(2)}><b>4:00 pm</b><div><span>{n[2]}</span><small>{s}</small></div><u>Next</u></div>
        <div className="row a" style={st(4)}><b>5:30 pm</b><div>New booking<small>Booked online just now</small></div><u>New</u></div>
      </div>

      <div className={on(1)}>
        <div className="bub a" style={st(0)}>Hi <span>{n[0]}</span>, your report is ready.<div className="file"><i>PDF</i>Report.pdf</div></div>
        <div className="tick a" style={st(2)}>Delivered ✓✓</div>
        <div className="bub me a" style={st(3)}>Thank you, doctor!</div>
        <div className="bub a" style={st(4)}>Next visit booked for Monday, 4 pm.</div>
      </div>

      <div className={on(2)}>
        <div className="inv a" style={st(0)}>
          <p><span>Consultation</span><span>₹600</span></p>
          <p><span>{s}</span><span>₹800</span></p>
          <hr />
          <p className="t"><span>Total</span><span>₹1,400</span></p>
        </div>
        <div className="stamp a" style={st(3)}>Paid via UPI ✓</div>
        <div className="row a" style={st(4)}><div>Receipt sent<small>On WhatsApp</small></div><u>Sent</u></div>
      </div>

      <div className={on(3)}>
        <div className="row a" style={st(0)}><div><span>{n[1]}</span><small>Tomorrow, 10:00 am</small></div><u>Sent ✓</u></div>
        <div className="row a" style={st(1)}><div><span>{n[2]}</span><small>Today, 4:00 pm · 2 hours before</small></div><u>Sent ✓</u></div>
        <div className="row a" style={st(2)}><div><span>{n[0]}</span><small>Follow-up due on Monday</small></div><u>Queued</u></div>
      </div>

      <div className={on(4)}>
        <div className="ring a" style={st(0)}>✆</div>
        <div className="bub a" style={st(1, { alignSelf: 'center', textAlign: 'center' })}>Incoming call · 9:41 pm</div>
        <div className="bub a" style={st(2)}>“Can I see the doctor tomorrow evening?”</div>
        <div className="bub me a" style={st(3)}>Dr. Asha Kulkarni is free at 4 pm. Shall I book it?</div>
        <div className="stamp a" style={st(5)}>Booked · confirmation sent ✓</div>
      </div>

      <div className={on(5)}>
        <div className="wave a" style={st(0)}>{wave.map((w, i) => <span key={i} style={w} />)}</div>
        <div className="bub me a" style={st(1, { alignSelf: 'center' })}>“Add a follow-up for <span>{n[0]}</span> on Monday”</div>
        <div className="row a" style={st(2)}><div>Follow-up added<small>Monday, 4:00 pm</small></div><u>Done</u></div>
        <div className="lat a" style={st(3)}>&lt; 0.4 s</div>
      </div>
    </div>
  )
}
