import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import { at, useSteps } from './play.js'
import { glide, reduced } from '../motion.js'

// Small working pieces of CruDoc, one per feature. All people, numbers and amounts are sample data.
const Again = ({ on }) => <button type="button" className="again" onClick={on}><Icon n="undo" s={1.1} />Play again</button>
const Wave = ({ on = true }) => <span className={'wave' + (on ? '' : ' off')} aria-hidden="true">{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${-((i * 37) % 90) / 100}s`, height: `${28 + ((i * 53) % 72)}%` }} />)}</span>

export function Call() {
  const [ref, n, play] = useSteps(6, 950)
  return (
    <div className="u demo d-call" ref={ref}>
      <div className="u-card">
        <div className="u-row call-h"><span className="tile live"><Icon n="phone" /></span><span><strong>Incoming call</strong><small>AI receptionist · 8:40 AM</small></span><Wave on={n < 6} /></div>
        <div className="talk">
          <p {...at(n, 0)}><small>CruDoc</small>Sanjeevani Clinic, good morning. How can I help?</p>
          <p className={'them ' + at(n, 1).className}><small>Caller</small>Can I see the doctor this evening?</p>
          <p {...at(n, 2)}><small>CruDoc</small>Dr. Deshpande is free at 5:30 or 6:10. Which suits you, and what is your name?</p>
          <p className={'them ' + at(n, 3).className}><small>Caller</small>Five thirty, please. It’s Meera Shah.</p>
          <p {...at(n, 4)}><small>CruDoc</small>Meera Shah, 5:30 this evening. That’s booked. See you then.</p>
        </div>
        <div className={'u-row done ' + at(n, 5).className}><span className="tick"><Icon n="check" w={2.4} /></span><span><strong>Meera Shah, 5:30 PM</strong><small>New patient · added to today’s schedule</small></span></div>
      </div>
      <Again on={play} />
    </div>
  )
}

const NOTE = [
  ['Complaint', 'Right knee pain on stairs for two weeks, worse going down.'],
  ['Examination', 'Mild swelling. Bends to 118°, up from 105° last time.'],
  ['Treatment', 'Ultrasound and quadriceps strengthening.'],
  ['Follow-up', 'In one week.'],
]
export function Scribe() {
  const [ref, n, play] = useSteps(6, 850)
  return (
    <div className="u demo d-scribe" ref={ref}>
      <div className="u-card">
        <div className="u-row between"><span className="u-row"><span className={'rec' + (n > 1 ? ' off' : '')} /><strong>{n > 1 ? 'Review session note' : 'Recording'}</strong></span><small>{n > 1 ? 'AI draft' : 'Patient agreed'}</small></div>
        <p className={'heard hangq ' + at(n, 0).className}>“My right knee still hurts on the stairs, doctor. Two weeks now, and going down is worse. But it bends more than last time.”</p>
        <dl>{NOTE.map(([k, v], i) => <div key={k} {...at(n, i + 1)}><dt>{k}</dt><dd>{v}{k === 'Follow-up' && <mark>Check this</mark>}</dd></div>)}</dl>
        <div className={'u-row ' + at(n, 5).className}><span className="u-btn">Add to record</span><span className="u-btn ghost">Edit</span></div>
      </div>
      <Again on={play} />
    </div>
  )
}

export function Scan() {
  const [ref, n, play] = useSteps(3, 1300)
  return (
    <div className="u demo d-scan" ref={ref}>
      <div className={'paper' + (n === 1 ? ' reading' : '')}>
        <span className="corners" aria-hidden="true"><i /><i /><i /><i /></span>
        <p lang="mr">रुग्ण: सुनीता जोशी</p><p lang="mr">डोकेदुखी, ३ दिवस</p><p lang="mr">उन्हात जास्त त्रास</p><p>BP 124/80</p><p lang="mr">७ दिवसांनी परत</p>
      </div>
      <div className={'u-card ' + at(n, 2).className}>
        <small>Session note · read from Marathi</small>
        <p className="u-h">Sunita Joshi</p>
        <ul><li>Headache for 3 days</li><li>Worse in the sun</li><li>BP 124/80</li><li>Review in 7 days</li></ul>
        <div className="u-row"><span className="u-btn">Save to session notes</span></div>
      </div>
      <Again on={play} />
    </div>
  )
}

// A picture of a payment code, not a working one: the pattern is decorative on purpose.
const Code = () => {
  const c = []
  for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
    const eye = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13)
    if (!eye && (x * 7 + y * 13 + ((x * y) % 5) * 3) % 5 < 2) c.push(`M${x} ${y}h1v1h-1z`)
  }
  const eye = (x, y) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`
  return <svg viewBox="-1 -1 23 23" className="code" aria-hidden="true"><path fillRule="evenodd" d={c.join('') + eye(0, 0) + eye(14, 0) + eye(0, 14)} /></svg>
}
export function Pay() {
  const [ref, n, play] = useSteps(2, 1700)
  const paid = n > 1
  return (
    <div className="u demo d-pay" ref={ref}>
      <div className="u-card inv">
        <div className="u-row between"><p className="u-h">Invoice</p><small>Sneha Kulkarni</small></div>
        <ul><li><span>Consultation</span><b>₹600</b></li><li><span>Back pain session</span><b>₹800</b></li></ul>
        <div className="u-row between tot"><span>Total</span><b>₹1,400</b></div>
      </div>
      <div className={'u-card qr' + (paid ? ' paid' : '')}>
        <p className="u-h">{paid ? 'Received' : 'Scan to pay'}</p>
        <div className="qr-b"><Code /><span className="tick"><Icon n="check" w={2.4} s={2} /></span></div>
        <b>₹1,400</b><small>{paid ? 'Marked collected · UPI' : 'Any UPI app'}</small>
      </div>
      <Again on={play} />
    </div>
  )
}

export function Remind() {
  const [ref, n, play] = useSteps(5, 600)
  const rows = [['Ritu Malhotra', '10:00 AM', 'Read'], ['Suresh Pawar', '10:30 AM', 'Delivered'], ['Joseph D’Souza', '11:10 AM', 'Read'], ['Imran Qureshi', '11:50 AM', 'Delivered']]
  return (
    <div className="u demo d-remind" ref={ref}>
      <div className="u-card">
        <div className="u-row between"><span><p className="u-h">Sent by itself</p><small>Appointment reminders · 6:00 PM</small></span><span className="tile"><Icon n="bell" /></span></div>
        {rows.map((r, i) => <div className="u-row rr" key={r[0]}><span><strong>{r[0]}</strong><small>Tomorrow, {r[1]}</small></span><em className={at(n, i).className}>{r[2]}</em></div>)}
        <p className={'bub ' + at(n, 4).className}>Hi Ritu, a reminder of your visit to Sanjeevani Clinic tomorrow at 10:00 AM. Reply STOP to opt out.</p>
      </div>
      <Again on={play} />
    </div>
  )
}

export function Close() {
  return (
    <div className="u demo d-close">
      <div className="u-card">
        <p className="u-h">Wrap up the day</p><small>13 of 13 seen</small>
        <div className="u-row rr"><span className="tile"><Icon n="rupee" /></span><span><strong>₹4,200 collected</strong><small>UPI ₹2,700 · Cash ₹1,500</small></span><em>Matched</em></div>
        <div className="u-row rr"><span className="tile"><Icon n="file" /></span><span><strong>₹600 still due</strong><small>1 patient, reminder ready</small></span><em className="am">Due</em></div>
        <div className="u-row rr"><span className="tile"><Icon n="calendar" /></span><span><strong>Tomorrow, 9 booked</strong><small>First at 9:30 AM</small></span><em>Ready</em></div>
        <span className="u-btn wide">Close the day</span>
      </div>
    </div>
  )
}

export function Chat() {
  const [ref, n, play] = useSteps(4, 1200)
  return (
    <div className="u demo d-chat" ref={ref}>
      <div className="u-card">
        <div className="u-row chat-h"><span className="av">SC</span><span><strong>Sanjeevani Clinic</strong><small>WhatsApp</small></span></div>
        <div className="chat-b">
          <p className={'bub ' + at(n, 0).className}>Hi Sunita, your follow-up with Dr. Deshpande is due on Monday. What time suits you?</p>
          <p className={'bub slots ' + at(n, 1).className}><span>10:30 AM</span><span>12:00 PM</span><span>5:30 PM</span></p>
          <p className={'bub me ' + at(n, 2).className}>5:30 PM</p>
          <p className={'bub ' + at(n, 3).className}>You’re booked for Monday at 5:30 PM. See you then.</p>
        </div>
      </div>
      <Again on={play} />
    </div>
  )
}

// Hours from 9 AM: start, length, column, patient, doctor, state.
const VISITS = [[0.5, 0.5, 0, 'Priya Nair', 0, 'done'], [0, 1, 1, 'Fatima Shaikh', 1, 'done'], [1, 0.75, 0, 'Rahul Verma', 0, 'done'], [1.75, 0.75, 0, 'Neha Das', 0, 'done'], [2.5, 0.5, 0, 'Vikram Singh', 0, 'now'], [2, 1, 1, 'Arjun Patil', 1, 'now'], [3, 0.5, 0, 'Kavya Iyer', 0, ''], [3.5, 0.5, 0, 'Lakshmi Reddy', 0, ''], [3.25, 0.75, 1, 'Sunita Joshi', 1, ''], [4, 0.75, 1, 'Rohan Mehta', 1, '']]
export function Schedule() {
  const [who, setWho] = useState(-1)
  const list = VISITS.filter((v) => who < 0 || v[4] === who)
  return (
    <div className="u demo d-week">
      <div className="u-card">
        <div className="u-row between"><span><p className="u-h">Wednesday, 23 September</p><small aria-live="polite">{list.length} this morning · {list.filter((v) => v[5] === 'done').length} seen</small></span>
          <div className="seg" role="group" aria-label="Show">{['All', 'Dr. Deshpande', 'Dr. Kulkarni'].map((t, i) => <button key={t} type="button" aria-pressed={who === i - 1} onClick={() => setWho(i - 1)}>{i > 0 && <i className={'dr' + i} />}{t}</button>)}</div></div>
        <div className="wk">
          {['9 AM', '10 AM', '11 AM', '12 PM', '1 PM'].map((h, i) => <span className="hr" key={h} style={{ top: i * 20 + '%' }}>{h}</span>)}
          <i className="nowline" aria-hidden="true"><b>Now</b></i>
          <ul>{list.map(([at, len, col, name, dr, st]) => <li key={name} className={'dr' + (dr + 1) + ' ' + st} style={{ top: at * 20 + '%', height: `calc(${len * 20}% - .25em)`, ...(who < 0 ? { left: col * 50 + '%', width: 'calc(50% - .4em)' } : { left: 0, width: '100%' }) }}><span>{name}</span>{st === 'now' && <em>In consultation</em>}</li>)}</ul>
        </div>
      </div>
    </div>
  )
}

export function Advisor() {
  const [gone, setGone] = useState([])
  const head = useRef(null)
  const go = (list) => { setGone(list); head.current.focus({ preventScroll: true }) }
  const items = [['clock', 'A free slot at 5 pm today', 'A visit was cancelled. Three patients booked later could come sooner.', 'Fill it'], ['box', 'Fatima’s package ends in 6 days', 'She has 3 sessions left.', 'Tell her'], ['rupee', '₹1,400 unpaid for 34 days', 'Farah Khan, visit on 20 August.', 'Send reminder'], ['people', 'Deepak hasn’t been back', 'He stopped after session 4 of 10.', 'Call']]
  const left = items.filter((i) => !gone.includes(i[1]))
  return (
    <div className="u demo d-adv">
      <div className="u-card">
        <div className="u-row between" ref={head} tabIndex={-1} aria-live="polite"><p className="u-h">Suggestions</p><small>{left.length ? left.length + ' for today' : 'All clear'}</small></div>
        {left.map((i) => <div className="u-row rr" key={i[1]}><span className="tile"><Icon n={i[0]} /></span><span><strong>{i[1]}</strong><small>{i[2]}</small></span><button type="button" className="u-btn soft" onClick={() => go([...gone, i[1]])}>{i[3]}</button></div>)}
        {!left.length && <p className="clear">Nothing needs you right now. <button type="button" onClick={() => go([])}>Show them again</button></p>}
      </div>
    </div>
  )
}

export function Stock() {
  const rows = [['Nitrile gloves, M', 'Batch G-2207', 78, '26 days left', ''], ['Lignocaine 2%', 'Expires Nov 2027', 46, '14 days left', ''], ['Composite A2', 'Batch C-118', 14, 'Low, 4 days left', 'low'], ['Pulsatilla 30C', 'Globules', 9, 'Low, 3 days left', 'low']]
  return (
    <div className="u demo d-stock" role="img" aria-label="Stock list with days left for each item. Two items are low. Sample data.">
      <div className="u-card" aria-hidden="true">
        <div className="u-row between"><p className="u-h">Inventory</p><span className="u-btn soft"><Icon n="scan" s={1.1} />Add from bill</span></div>
        {rows.map((r) => <div className={'st ' + r[4]} key={r[0]}><div className="u-row between"><strong>{r[0]}</strong><em>{r[3]}</em></div><span className="bar"><i style={{ width: r[2] + '%' }} /></span><small>{r[1].split(/([A-Z]-\d+)/).map((x, i) => (i % 2 ? <code key={i}>{x}</code> : x))}</small></div>)}
      </div>
    </div>
  )
}

export function Team() {
  const roles = { Doctor: [1, 1, 1, 1, 0], Receptionist: [1, 0, 0, 1, 0], Accountant: [0, 0, 0, 1, 1], Admin: [1, 0, 0, 1, 1] }
  const can = ['Schedule and queue', 'Clinical records', 'Prescriptions', 'Payments', 'Accounts and expenses']
  const [r, setR] = useState('Receptionist')
  return (
    <div className="u demo d-team">
      <div className="u-card">
        <p className="u-h">What can a role see?</p>
        <div className="u-chips" role="group" aria-label="Role">{Object.keys(roles).map((k) => <button key={k} type="button" className="u-chip" aria-pressed={r === k} onClick={() => setR(k)}>{k}</button>)}</div>
        <ul aria-live="polite">{can.map((c, i) => <li key={c} className={roles[r][i] ? 'yes' : ''}><span>{c}</span><em>{roles[r][i] ? <><Icon n="check" w={2.2} />Can open</> : <><Icon n="lock" s={1.1} />Hidden</>}</em></li>)}</ul>
        <small>An example setup. You choose what each role can open.</small>
      </div>
    </div>
  )
}

// Curo as it appears on the phone: hold, speak, confirm, undo.
const ASKS = [
  { say: 'Book Riya tomorrow at five', q: 'Book Riya Sen for 5:00 PM tomorrow?', done: 'Booked. Riya Sen, tomorrow 5:00 PM' },
  { say: 'Rahul ka visit done karo', q: 'Mark Rahul Verma’s visit as done?', done: 'Marked done. Rahul Verma' },
  { say: 'Kavya ko Friday subah shift karo', q: 'Move Kavya Iyer to Friday, 10:30 AM?', done: 'Moved to Friday, 10:30 AM' },
]
export function Curo() {
  const [ask, setAsk] = useState(0)
  const [st, setSt] = useState('rest')
  const [typed, setTyped] = useState('')
  const [auto, setAuto] = useState(false)
  const timers = useRef([])
  const isl = useRef(null)
  const clear = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => {
    if (reduced()) return clear
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); timers.current.length || run(0, true) } }, { threshold: 0.7 })
    io.observe(isl.current)
    return () => { io.disconnect(); clear() }
  }, [])
  const later = (f, ms) => timers.current.push(setTimeout(f, ms))
  const move = (next) => { setSt(next); isl.current.focus({ preventScroll: true }) }
  const run = (i, self) => {
    clear(); setAuto(!!self); setAsk(i); setSt('listen')
    const top = isl.current.getBoundingClientRect().top
    if (!self && top < 76) glide(scrollY + top - 92) // on a phone the answer opens above the prompts
    const words = ASKS[i].say.split(' ')
    if (reduced()) { setTyped(ASKS[i].say); later(() => setSt('ask'), 600); return }
    setTyped('')
    words.forEach((_, k) => later(() => setTyped(words.slice(0, k + 1).join(' ')), 260 + k * 230))
    later(() => setSt('ask'), 260 + words.length * 230 + 500)
  }
  const a = ASKS[ask]
  return (
    <div className="curo">
      <div className="cu-phone">
        <p className="vh" role="status">{{ ask: a.q, done: a.done, undo: 'Undone. Nothing was changed.' }[auto && st === 'ask' ? '' : st] || ''}</p>
        <div className={'cu-isl ' + st} ref={isl} tabIndex={-1}>
          {st === 'rest' && <span className="cu-rest"><Icon n="mic" /> Ask Curo</span>}
          {st === 'listen' && <><div className="u-row between"><span className="cu-l"><Wave /> Listening</span></div><p>{typed || ' '}</p></>}
          {st === 'ask' && <><span className="cu-ai"><Icon n="spark" /> Confirm</span><p>{a.q}</p><div className="cu-b"><button type="button" onClick={() => move('done')}>Yes</button><button type="button" className="no" onClick={() => move('rest')}>No</button></div></>}
          {st === 'done' && <><span className="cu-ok"><Icon n="check" w={2.4} /> Done</span><div className="u-row between"><p>{a.done}</p><button type="button" className="undo" onClick={() => move('undo')}>Undo</button></div></>}
          {st === 'undo' && <><span className="cu-l"><Icon n="undo" /> Undone</span><p>Nothing was changed.</p></>}
        </div>
        <div className="cu-back" aria-hidden="true">{[['11:30', 'Vikram Singh', 'Crown fitting'], ['11:50', 'Kavya Iyer', 'Root canal'], ['12:10', 'Lakshmi Reddy', 'Check-up']].map((v) => <p key={v[0]}><time>{v[0]}</time><span><b>{v[1]}</b>{v[2]}</span></p>)}</div>
      </div>
      <div className="cu-asks" role="group" aria-label="Try asking Curo">
        <p>Try one</p>
        {ASKS.map((x, i) => <button key={x.say} type="button" className={'hl' + (st !== 'rest' && ask === i ? ' on' : '')} onClick={() => run(i)}><Icon n="mic" /><span className="hangq">“{x.say}”</span></button>)}
      </div>
    </div>
  )
}

export const DEMOS = { 'ai-receptionist': Call, appointments: Schedule, reminders: Remind, whatsapp: Chat, scribe: Scribe, voice: Curo, scan: Scan, billing: Pay, insights: Advisor, inventory: Stock, team: Team }
