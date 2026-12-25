import { useMemo, useRef, useState } from 'react'
import { glide } from '../motion.js'

// An original tooth chart drawn in code: average crown sizes in mm, placed along two arches, FDI numbering.
const UP = { w: [8.5, 6.5, 7.6, 7.1, 6.8, 10.3, 9.8, 8.6], d: [7, 6.2, 8, 9, 9, 11.2, 10.8, 10] }
const LO = { w: [5.4, 5.8, 6.8, 7, 7.2, 11, 10.5, 9.8], d: [6, 6.3, 7.6, 7.8, 8.3, 10.4, 10, 9.4] }
const KIND = ['central incisor', 'lateral incisor', 'canine', 'first premolar', 'second premolar', 'first molar', 'second molar', 'third molar']
const QUAD = { 1: 'Upper right', 2: 'Upper left', 3: 'Lower left', 4: 'Lower right' }
export const toothName = (f) => `${QUAD[Math.floor(f / 10)]} ${KIND[(f % 10) - 1]}`

const r1 = (n) => Math.round(n * 10) / 10

// Rounded outline: molars are squarer, front teeth flatter on the cheek side.
function outline(w, d, k) {
  const e = k > 5 ? 3.3 : k > 3 ? 2.5 : 2.2
  const pts = []
  for (let i = 0; i < 28; i++) {
    const t = (i / 28) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t)
    let x = Math.sign(c) * Math.abs(c) ** (2 / e) * (w / 2)
    const y = Math.sign(s) * Math.abs(s) ** (2 / e) * (d / 2)
    if (k <= 3) x *= 1 - 0.3 * (y / d + 0.5) // narrower towards the tongue
    pts.push([x, y])
  }
  let p = ''
  pts.forEach(([x, y], i) => {
    const [nx, ny] = pts[(i + 1) % 28]
    p += (i ? 'Q' : `M${r1((pts[27][0] + x) / 2)} ${r1((pts[27][1] + y) / 2)}Q`) + `${r1(x)} ${r1(y)} ${r1((x + nx) / 2)} ${r1((y + ny) / 2)}`
  })
  return p + 'Z'
}
function grooves(w, d, k) {
  if (k > 5) return `M${r1(-w * 0.26)} ${r1(-d * 0.06)}Q0 ${r1(d * 0.1)} ${r1(w * 0.26)} ${r1(-d * 0.06)}M0 ${r1(-d * 0.27)}Q${r1(w * 0.05)} 0 0 ${r1(d * 0.27)}`
  if (k > 3) return `M${r1(-w * 0.2)} 0Q0 ${r1(d * 0.08)} ${r1(w * 0.2)} 0`
  return `M${r1(-w * 0.26)} ${r1(-d * 0.16)}Q0 ${r1(-d * 0.28)} ${r1(w * 0.26)} ${r1(-d * 0.16)}`
}

function arch(size, upper, a, b, cy) {
  const S = 6
  const order = upper ? [18, 17, 16, 15, 14, 13, 12, 11, 21, 22, 23, 24, 25, 26, 27, 28] : [48, 47, 46, 45, 44, 43, 42, 41, 31, 32, 33, 34, 35, 36, 37, 38]
  const curve = (t) => [-a * Math.cos(t), (upper ? -1 : 1) * b * Math.sin(t)]
  const N = 1200, len = [0]
  for (let i = 1; i <= N; i++) { const p = curve((Math.PI * (i - 1)) / N), q = curve((Math.PI * i) / N); len.push(len[i - 1] + Math.hypot(q[0] - p[0], q[1] - p[1])) }
  const total = order.reduce((s, f) => s + size.w[(f % 10) - 1], 0)
  let run = 0
  return order.map((f) => {
    const k = f % 10, w = size.w[k - 1], d = size.d[k - 1]
    const mid = ((run + w / 2) / total) * len[N]
    run += w
    const i = Math.max(1, Math.min(N - 1, len.findIndex((l) => l >= mid)))
    const t = (Math.PI * i) / N, [x, y] = curve(t)
    const q = curve(t + 0.01), p = curve(t - 0.01)
    let rot = (Math.atan2(q[1] - p[1], q[0] - p[0]) * 180) / Math.PI
    if (!upper) rot += 180
    const fit = len[N] / total
    return { f, k, x: r1(x * S), y: r1(cy + y * S), rot: r1(rot), path: outline(w * S * fit * 0.94, d * S, k), g: grooves(w * S, d * S, k) }
  })
}

export const CARE = {
  decay: { label: 'Decay', plan: 'Filling', fee: 1800 },
  root: { label: 'Root canal', plan: 'Root canal', fee: 6500 },
  crown: { label: 'Crown', plan: 'Crown, zirconia', fee: 9000 },
  implant: { label: 'Implant', plan: 'Implant', fee: 32000 },
}

export function Chart({ marks, sel, onSel, label = 'Tooth chart' }) {
  const teeth = useMemo(() => [...arch(UP, true, 28.5, 42, -22), ...arch(LO, false, 26.5, 39, 22)], [])
  const live = !!onSel
  // A tap picks the nearest tooth, so the small front teeth are easy to hit on a phone.
  const near = (e) => {
    const r = e.currentTarget.getBoundingClientRect(), k = Math.max(444 / r.width, 620 / r.height)
    const x = (e.clientX - r.left - r.width / 2) * k, y = (e.clientY - r.top - r.height / 2) * k - 6
    const [t, d] = teeth.reduce((m, q) => { const n = Math.hypot(q.x - x, q.y - y); return n < m[1] ? [q, n] : m }, [null, 1e9])
    if (d < 46) onSel(t.f)
  }
  return (
    <svg className={'teeth' + (live ? ' live' : '')} viewBox="-222 -316 444 620" role={live ? 'group' : 'img'} aria-label={label} onClick={live ? near : undefined}>
      <text x="0" y="-118" className="t-lab">Upper</text>
      <text x="0" y="126" className="t-lab">Lower</text>
      <text x="-206" y="5" className="t-lab">R</text>
      <text x="206" y="5" className="t-lab">L</text>
      {teeth.map((t) => {
        const m = marks[t.f]
        return (
          <g
            key={t.f} className={'t' + (m ? ' ' + m : '') + (sel === t.f ? ' sel' : '')} transform={`translate(${t.x} ${t.y})`}
            {...(live ? { role: 'button', tabIndex: 0, 'aria-pressed': sel === t.f, 'aria-label': `Tooth ${t.f}, ${toothName(t.f)}${m ? ', ' + CARE[m].label : ''}`, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSel(t.f) } } } : {})}
          >
            <g transform={`rotate(${t.rot})`}><path className="t-o" d={t.path} /><path className="t-g" d={t.g} /></g>
            <text y="4.5" className="t-n">{t.f}</text>
          </g>
        )
      })}
    </svg>
  )
}

const inr = (n) => '₹' + n.toLocaleString('en-IN')

// Tap a tooth, mark it, and the treatment plan writes itself. Same flow as the app, with sample fees.
export function ChartDemo() {
  const [marks, setMarks] = useState({ 16: 'decay', 36: 'root' })
  const [sel, setSel] = useState(36)
  const [done, setDone] = useState(false)
  const pick = useRef(null)
  const choose = (f) => {
    setSel(f)
    const r = pick.current.getBoundingClientRect()
    if (r.bottom > innerHeight - 12) glide(scrollY + r.bottom - innerHeight + 20) // show the choices on a phone
  }
  const rows = Object.entries(marks)
  const total = rows.reduce((s, [, m]) => s + CARE[m].fee, 0)
  const mark = (m) => { setDone(false); setMarks((x) => { const n = { ...x }; n[sel] === m ? delete n[sel] : (n[sel] = m); return n }) }
  return (
    <div className="chartdemo">
      <div className="cd-chart"><Chart marks={marks} sel={sel} onSel={choose} label="Tooth chart. Choose a tooth to mark it." /></div>
      <div className="cd-side">
        <div className="u-card cd-pick" ref={pick}>
          <p className="u-sub">Tooth {sel}</p>
          <p className="u-h">{toothName(sel)}</p>
          <div className="u-chips" role="group" aria-label={`Mark tooth ${sel}`}>
            {Object.entries(CARE).map(([k, c]) => <button key={k} type="button" className={'u-chip ' + k} aria-pressed={marks[sel] === k} onClick={() => mark(k)}><i />{c.label}</button>)}
          </div>
        </div>
        <div className="u-card cd-plan" aria-live="polite">
          <div className="u-row between"><p className="u-h">Treatment plan</p><span className="u-sub">{done ? 'Invoiced' : rows.length ? 'Proposed' : 'Empty'}</span></div>
          <ul>
            {rows.map(([f, m]) => <li key={f}><b>{f}</b><span>{CARE[m].plan}</span><em>{inr(CARE[m].fee)}</em></li>)}
            {!rows.length && <li className="cd-none">Mark a tooth and its treatment appears here.</li>}
          </ul>
          <div className="u-row between cd-total"><span>Estimate</span><b>{inr(total)}</b></div>
          <button type="button" className={'u-btn' + (done ? ' ok' : '')} aria-disabled={!rows.length || done} onClick={() => rows.length && setDone(true)}>{done ? 'Invoice ready' : 'Accept and invoice'}</button>
        </div>
        <p className="cd-note">Sample fees. In CruDoc, they come from your own list.</p>
      </div>
    </div>
  )
}

// A root canal told in five drawings, the way CruDoc tells it to a patient.
const RCT = [
  ['The problem', 'Decay has reached the nerve inside the tooth. That is why it hurts.'],
  ['Numb and open', 'We numb the area, then make a small opening to reach inside.'],
  ['Clean', 'We gently clean out the canals, right down to the tip of each root.'],
  ['Fill', 'We fill the canals so germs cannot come back.'],
  ['Protect', 'A cap covers the tooth, so you can chew on it again.'],
]
export function RootCanal() {
  const [i, setI] = useState(0)
  const pulp = ['#D9534F', '#E58F8A', '#FFFFFF', '#F0926A', '#F0926A'][i]
  const cap = <path className="rct-cap" d="M84 200C70 150 72 96 96 78c18-14 34 4 50 4s22-14 34-14 18 14 34 14 32-18 50-4c24 18 26 72 12 122-30 14-162 14-192 0z" fill={i === 4 ? '#F7F9FF' : '#FBF8F1'} stroke={i === 4 ? '#3155E0' : '#DDD5C3'} strokeWidth={i === 4 ? 3 : 2} />
  return (
    <div className="rct">
      <svg viewBox="0 0 360 440" role="img" aria-label={`Drawing of a molar. ${RCT[i][0]}: ${RCT[i][1]}`}>
        <path d="M0 212C40 194 72 196 98 208H262C288 196 320 194 360 212V440H0z" fill="#F3B9B4" />
        <path d="M0 250C40 238 70 240 96 250H264C290 240 320 238 360 250V440H0z" fill="#EADFC8" />
        <path d="M92 196C96 250 98 330 122 404c6 18 20 16 24-2 8-44 14-92 34-92s26 48 34 92c4 18 18 20 24 2 24-74 26-154 30-208z" fill="none" stroke="#F3B9B4" strokeWidth="11" />
        <path d="M92 196C96 250 98 330 122 404c6 18 20 16 24-2 8-44 14-92 34-92s26 48 34 92c4 18 18 20 24 2 24-74 26-154 30-208z" fill="#F0DDB4" stroke="#D9BF8C" strokeWidth="2" />
        {i < 4 && cap}
        <path d="M140 172c6-20 14-24 20-10 6-12 34-12 40 0 6-14 14-10 20 10 8 26-2 46-4 70-4 46-2 100 2 146-14-50-14-116-26-146-6-8-18-8-24 0-12 30-12 96-26 146 4-46 6-100 2-146-2-24-12-44-4-70z" fill={pulp} stroke="rgba(15,23,42,.18)" strokeWidth="1.5" style={{ transition: 'fill .5s' }} />
        {i === 4 && cap}
        {i === 0 && <path d="M150 82c10 18 14 40 16 74 10 6 18 4 26-2 0-30 8-54 22-72-12 2-20-14-34-14s-18 12-30 14z" fill="#6B4A33" opacity=".85" />}
        {(i === 1 || i === 2) && <path d="M156 80c4 24 4 52 4 84 14-8 26-8 40 0 0-32 0-60 4-84-10-2-14-12-24-12s-14 10-24 12z" fill="#EEF2FB" />}
        {i === 3 && <path d="M156 80c4 24 4 52 4 84 14-8 26-8 40 0 0-32 0-60 4-84-10-2-14-12-24-12s-14 10-24 12z" fill="#F4E9D2" />}
      </svg>
      <div className="u-card rct-c">
        <p className="u-sub">Step {i + 1} of {RCT.length}</p>
        <p className="u-h">{RCT[i][0]}</p>
        <p className="rct-t" aria-live="polite">{RCT[i][1]}</p>
        <div className="u-row between">
          <span className="dots" aria-hidden="true">{RCT.map((_, n) => <i key={n} className={n === i ? 'on' : ''} />)}</span>
          <span className="u-row">
            <button type="button" className="u-btn ghost" aria-disabled={!i} onClick={() => i && setI(i - 1)}>Back</button>
            <button type="button" className="u-btn" onClick={() => setI((i + 1) % RCT.length)}>{i === RCT.length - 1 ? 'Again' : 'Next'}</button>
          </span>
        </div>
      </div>
    </div>
  )
}

// Implant planning, drawn as a diagram: move the implant and watch the distance to the nerve canal.
export function ImplantPlan() {
  const [len, setLen] = useState(10)
  const gap = Math.round((14.4 - len) * 10) / 10
  const tone = gap >= 2 ? 'ok' : gap >= 1 ? 'mid' : 'bad'
  const note = { ok: 'Clear of the nerve canal', mid: 'Close to the nerve canal', bad: 'Too close to the nerve canal' }[tone]
  const y = 96 + len * 14
  return (
    <div className="implant">
      <svg viewBox="0 0 320 380" role="img" aria-label={`Diagram of an implant ${len} millimetres long, ${gap} millimetres above the nerve canal`}>
        <path d="M70 100C62 180 60 270 92 330c24 40 112 40 136 0 32-60 30-150 22-230-40-16-140-16-180 0z" fill="none" stroke="currentColor" strokeWidth="9" opacity=".28" />
        <path d="M84 112C78 190 78 262 104 316c20 32 92 32 112 0 26-54 26-126 20-204-34-10-118-10-152 0z" fill="currentColor" opacity=".07" />
        <circle cx="160" cy="306" r="13" className="nerve" />
        <text x="180" y="311">Nerve</text>
        <path d={`M142 92h36l-3 ${y - 100}q-15 14-30 0z`} className="screw" />
        {Array.from({ length: Math.floor((y - 112) / 11) }, (_, i) => <path key={i} d={`M141 ${112 + i * 11}l38 -4`} className="thread" />)}
        <path d="M150 92V66h20v26" className="screw" />
        <path d={`M160 ${y + 6}V292`} className={'gap ' + tone} />
        <text x="172" y={(y + 304) / 2 + 2} className={'gapt ' + tone}>{gap.toFixed(1)} mm</text>
      </svg>
      <div className="u-card">
        <span className="u-row between"><label className="u-h" htmlFor="implant-len">Implant length</label><b>{len} mm</b></span>
        <input id="implant-len" type="range" aria-valuetext={`${len} mm. ${gap} mm above the nerve canal. ${note}`} min="8" max="14" step="0.5" value={len} onChange={(e) => setLen(+e.target.value)} />
        <span className={'imp-s ' + tone}>{note}</span>
      </div>
    </div>
  )
}
