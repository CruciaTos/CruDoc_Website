import { useRef, useState } from 'react'
import { glide } from '../motion.js'
import { PICTURE, TEETH } from './teethShapes.js'

// The app's 3D tooth chart picture with one outline per tooth, FDI numbering.
const KIND = ['central incisor', 'lateral incisor', 'canine', 'first premolar', 'second premolar', 'first molar', 'second molar', 'third molar']
const QUAD = { 1: 'Upper right', 2: 'Upper left', 3: 'Lower left', 4: 'Lower right' }
export const toothName = (f) => `${QUAD[Math.floor(f / 10)]} ${KIND[(f % 10) - 1]}`

export const CARE = {
  decay: { label: 'Decay', plan: 'Filling', fee: 1800 },
  root: { label: 'Root canal', plan: 'Root canal', fee: 6500 },
  crown: { label: 'Crown', plan: 'Crown, zirconia', fee: 9000 },
  implant: { label: 'Implant', plan: 'Implant', fee: 32000 },
}

export function Chart({ marks, sel, onSel, label = 'Tooth chart' }) {
  const live = !!onSel
  // A tap picks the nearest tooth, so the small front teeth are easy to hit on a phone.
  const near = (e) => {
    const r = e.currentTarget.getBoundingClientRect(), k = Math.max(444 / r.width, 620 / r.height)
    const x = (e.clientX - r.left - r.width / 2) * k, y = (e.clientY - r.top - r.height / 2) * k - 6
    const [t, d] = TEETH.reduce((m, q) => { const n = Math.hypot(q.x - x, q.y - y); return n < m[1] ? [q, n] : m }, [null, 1e9])
    if (d < 46) onSel(t.f)
  }
  return (
    <svg className={'teeth' + (live ? ' live' : '')} viewBox="-222 -316 444 620" role={live ? 'group' : 'img'} aria-label={label} onClick={live ? near : undefined}>
      <image href="/media/chart/teeth-silver.webp" x={PICTURE.x} y={PICTURE.y} width={PICTURE.w} height={PICTURE.h} />
      <text x="0" y="-118" className="t-lab">Upper</text>
      <text x="0" y="126" className="t-lab">Lower</text>
      <text x="-206" y={PICTURE.mid + 5} className="t-lab">R</text>
      <text x="206" y={PICTURE.mid + 5} className="t-lab">L</text>
      {TEETH.map((t) => {
        const m = marks[t.f]
        return (
          <g
            key={t.f} className={'t' + (m ? ' ' + m : '') + (sel === t.f ? ' sel' : '')}
            {...(live ? { role: 'button', tabIndex: 0, 'aria-pressed': sel === t.f, 'aria-label': `Tooth ${t.f}, ${toothName(t.f)}${m ? ', ' + CARE[m].label : ''}`, onKeyDown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSel(t.f) } } } : {})}
          >
            <path className="t-o" d={t.path} />
            <path className="t-r" d={t.path} />
            <text x={t.x} y={t.y + 4.5} className="t-n">{t.f}</text>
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
        <path d="M70 100C62 180 60 270 92 330c24 40 112 40 136 0 32-60 30-150 22-230-40-16-140-16-180 0z" fill="#f8edd5" stroke="#d9bf8c" strokeWidth="9" />
        <path d="M84 112C78 190 78 262 104 316c20 32 92 32 112 0 26-54 26-126 20-204-34-10-118-10-152 0z" fill="#f0ddb4" />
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
