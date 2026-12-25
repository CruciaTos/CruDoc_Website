import { useState } from 'react'
import Icon from './Icon.jsx'
import { at, useSteps } from './play.js'

// Pieces used only on the speciality pages. Sample data throughout.
const Again = ({ on }) => <button type="button" className="again" onClick={on}><Icon n="undo" s={1.1} />Play again</button>

export function Perio() {
  const said = ['Tooth three six', 'Three, two, four', 'Bleeding', 'Next tooth', 'Five, four, four']
  const [ref, n, play] = useSteps(6, 1000)
  const cells = { 35: [2, 2, 3], 36: n > 1 ? [3, 2, 4] : null, 37: n > 4 ? [5, 4, 4] : null }
  const cur = n > 3 ? 37 : 36
  return (
    <div className="u demo d-perio" ref={ref}>
      <div className="u-card">
        <div className="u-row between"><p className="u-h">Perio chart</p><span className="u-row said"><Icon n="mic" /><span>“{said[Math.min(4, Math.max(0, n - 1))]}”</span></span></div>
        <div className="pc">
          {[34, 35, 36, 37, 38].map((t) => {
            const v = t === 34 ? [2, 1, 2] : cells[t]
            return <div key={t} className={t === cur ? 'on' : ''}><b>{t}</b>{[0, 1, 2].map((i) => <span key={i} className={v && v[i] > 3 ? 'deep' : ''}>{v ? v[i] : '·'}</span>)}<i className={t === 36 && n > 2 ? 'bleed' : ''}>{t === 36 && n > 2 && 'Bleeds'}</i></div>
          })}
        </div>
        <div className={'pc-r ' + at(n, 5).className}><div><small>Suggested stage</small><b>II</b></div><div><small>Bleeding</small><b>1 site</b></div><div><small>Deepest pocket</small><b>5 mm</b></div></div>
      </div>
      <Again on={play} />
    </div>
  )
}

const LAB = ['Scanned', 'Sent to lab', 'Design', 'Milling', 'Quality check', 'Shipped', 'Received', 'Fitted']
export function Lab() {
  const [i, setI] = useState(4)
  return (
    <div className="u lab">
      <div className="u-card">
        <div className="u-row between"><span><p className="u-h">Crown, tooth 26</p><small>Meenal Shetty · Zirconia · Shade A3</small></span><span className="u-sub">Due 24 Sep</span></div>
        <ol>{LAB.map((s, k) => <li key={s} className={k < i ? 'was' : k === i ? 'on' : ''}><button type="button" onClick={() => setI(k)} aria-current={k === i ? 'step' : undefined}><i>{k < i && <Icon n="check" w={2.6} s={0.95} />}</i><span>{s}</span></button></li>)}</ol>
      </div>
    </div>
  )
}

export function Sessions() {
  const [used, setUsed] = useState(6)
  return (
    <div className="u demo d-sess">
      <div className="u-card">
        <div className="u-row between"><span><p className="u-h">Knee rehab, 10 sessions</p><small>Rohan Mehta · paid ₹8,000</small></span></div>
        <div className="sess" role="img" aria-label={`${used} of 10 sessions used`}>{Array.from({ length: 10 }, (_, k) => <i key={k} className={k < used ? 'on' : ''}>{k < used ? <Icon n="check" w={2.4} /> : k + 1}</i>)}</div>
        <div className="u-row between"><span aria-live="polite"><strong>{10 - used} left</strong><small>{used === 10 ? 'Time to renew' : 'Expires 30 October'}</small></span>
          <span className="u-row"><button type="button" className="u-btn ghost" aria-disabled={used < 7} onClick={() => used > 6 && setUsed(used - 1)}>Undo</button><button type="button" className="u-btn" aria-disabled={used > 9} onClick={() => used < 10 && setUsed(used + 1)}>Use session</button></span></div>
      </div>
    </div>
  )
}

export function PatientLink() {
  const list = [['core-bird-dog', 'Bird dog', '3 sets of 10'], ['lb-bridge', 'Bridge', '3 sets of 12'], ['hip-clamshell', 'Clamshell', '2 sets of 15, each side']]
  return (
    <div className="u phone plink" role="img" aria-label="A patient’s exercise page on their phone, with three exercises and their sets. Sample data.">
      <div className="p-scr" aria-hidden="true">
        <div className="p-isl" />
        <p className="p-hi">Your exercises, <b>Rohan</b></p>
        {list.map(([s, t, d]) => <div className="u-card" key={s}><img src={`/media/ex/${s}.webp`} width="528" height="528" alt="" loading="lazy" /><span><strong>{t}</strong><small>{d}</small></span></div>)}
        <span className="u-btn">Start</span>
      </div>
    </div>
  )
}

const REMEDIES = ['Nux vomica', 'Pulsatilla', 'Lycopodium', 'Natrum muriaticum']
const POT = ['6C', '30C', '200C', '1M', 'LM1']
const HOW = ['Single dose', 'Once daily', 'Twice daily', 'Weekly', 'In water daily', 'Wait and watch']
export function Dose() {
  const [r, setR] = useState(3)
  const [p, setP] = useState('200C')
  const [h, setH] = useState('Single dose')
  const [d, setD] = useState(21)
  const Pick = ({ label, v, set, list }) => <div role="group" aria-label={label}><p>{label}</p><div className="u-chips">{list.map((x) => <button key={x} type="button" className="u-chip" aria-pressed={v === x} onClick={() => set(x)}>{x}</button>)}</div></div>
  return (
    <div className="u dose">
      <div className="u-card">
        {Pick({ label: 'Remedy', v: REMEDIES[r], set: (x) => setR(REMEDIES.indexOf(x)), list: REMEDIES })}
        {Pick({ label: 'Potency', v: p, set: setP, list: POT })}
        {Pick({ label: 'How to take it', v: h, set: setH, list: HOW })}
        {Pick({ label: 'Review after', v: d + ' days', set: (x) => setD(parseInt(x)), list: ['7 days', '14 days', '21 days', '30 days'] })}
      </div>
      <div className="slip" aria-live="polite">
        <small>Sanjeevani Clinic</small>
        <p>{h === 'Wait and watch' ? 'No new dose' : `${REMEDIES[r]} ${p}`}</p>
        <dl><div><dt>Patient</dt><dd>Sunita Joshi</dd></div><div><dt>Take</dt><dd>{h}</dd></div><div><dt>Review</dt><dd>In {d} days</dd></div></dl>
        <span><Icon n="bell" />The review is on your list</span>
      </div>
    </div>
  )
}

export function Compare() {
  const rows = [['Mind', 'Irritable, impatient, driven', 'Mild, tearful, wants company'], ['Thermal', 'Chilly', 'Warm, wants open air'], ['Worse', 'Early morning, cold, rich food', 'Warm rooms, evening, rich food'], ['Better', 'Warmth, rest, evening', 'Open air, gentle movement']]
  return (
    <div className="u cmp"><div className="u-card">
      <table><caption className="vh">Two remedies compared</caption><thead><tr><td /><th scope="col">Nux vomica<small>Nux-v</small></th><th scope="col">Pulsatilla<small>Puls</small></th></tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}><th scope="row">{r[0]}</th><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
    </div></div>
  )
}

const SAID = [['“Please don’t comfort me, it makes it worse.”', 'Mind', 'Consolation, aggravates', 3], ['“I can’t sit in a stuffy room.”', 'Generals', 'Warm room, aggravates', 2], ['“The headache starts around ten in the morning.”', 'Particulars', 'Headache, forenoon', 1]]
export function Weigh() {
  const [w, setW] = useState(SAID.map((x) => x[3]))
  return (
    <div className="u weigh"><div className="u-card">
      <div className="u-row between"><p className="u-h">From the case</p><small>Sunita Joshi</small></div>
      {SAID.map(([q, ch, rub], i) => (
        <div className="wg" key={rub}><p className="hangq">{q}</p><strong><small>{ch}</small> {rub}</strong>
          <div className="u-chips" role="group" aria-label={'Weight for ' + rub}>{['Normal', 'Important', 'Characteristic'].map((t, k) => <button key={t} type="button" className="u-chip" aria-pressed={w[i] === k + 1} onClick={() => setW(w.map((v, n) => (n === i ? k + 1 : v)))}>{t}</button>)}</div></div>
      ))}
    </div></div>
  )
}
