import { useRef, useState } from 'react'
import { FEATURES } from '../content/features.js'
import { clamp, glide, reduced, useScroll } from '../motion.js'
import { Call, Close, Pay, Remind, Scan, Scribe } from './Demos.jsx'

// One entry per moment. m: minutes since midnight. The sky, the ground and the sun are flat colours that blend as the clock runs.
const DAY = [
  { t: '08:40', m: 520, sky: '#ffdcc7', ground: '#f4b695', sun: '#ff7a48', tag: 'Call', h: 'The first call comes before you open.', p: 'The AI receptionist answers, offers a time that is really free and books the visit.', Demo: Call, slug: 'ai-receptionist' },
  { t: '10:20', m: 620, sky: '#cfe5ff', ground: '#a3cbf6', sun: '#ffb51f', tag: 'Note', h: 'You talk. The note is waiting.', p: 'With the patient’s consent, CruDoc listens and drafts the note. You check it and add it.', Demo: Scribe, slug: 'scribe' },
  { t: '12:10', m: 730, sky: '#badbff', ground: '#96c5f8', sun: '#ffc928', tag: 'Scan', h: 'An old page becomes a record.', p: 'Photograph a handwritten note, in English, Hindi or Marathi, and file it with the patient.', Demo: Scan, slug: 'scan' },
  { t: '13:15', m: 795, sky: '#ffe7b5', ground: '#f6cb7c', sun: '#ff9d0a', tag: 'Pay', h: 'Paid before they leave.', p: 'A UPI code for the exact amount. The money goes straight to your clinic.', Demo: Pay, slug: 'billing' },
  { t: '18:00', m: 1080, sky: '#2c2454', ground: '#1a1538', sun: '#ffa257', tag: 'Remind', h: 'Tomorrow’s patients already know.', p: 'Reminders go out on their own at six, on WhatsApp or email.', Demo: Remind, slug: 'reminders' },
  { t: '20:00', m: 1200, sky: '#0b1330', ground: '#050a1e', sun: '#ffa257', tag: 'Close', h: 'The day closes in one look.', p: 'What came in, what is still due and who is coming tomorrow.', Demo: Close, slug: 'billing' },
]
// Between 13:15 and 18:00 the colours pass through a sunset.
const DUSK = { sky: '#ff9e70', ground: '#a4495a', sun: '#fff0c2' }

const RISE = 360, SET = 1110, MOONRISE = 1120
// How far along the arc the sun or the moon is, 0 to 1 from horizon to horizon; a little more is below it.
const sunAt = (m) => clamp((m - RISE) / (SET - RISE), 0, 1.12)
const moonAt = (m) => clamp((m - MOONRISE) / 240, -.1, 1)
const place = (f) => `translate(${(280 - 250 * Math.cos(f * Math.PI)).toFixed(2)} ${(280 - 250 * Math.sin(f * Math.PI)).toFixed(2)})`
const run = (m) => (m < MOONRISE ? clamp(sunAt(m)) : clamp(moonAt(m)))

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join()})` }
const paint = (k, s, part) => {
  const a = DAY[k][part], b = DAY[Math.min(k + 1, 5)][part]
  if (k !== 3) return mix(a, b, s)
  return s < .42 ? mix(a, DUSK[part], s / .42) : mix(DUSK[part], b, (s - .42) / .58)
}

const ARC = 'M30 280A250 250 0 0 1 530 280'
const RAYS = Array.from({ length: 24 }, (_, n) => <path key={n} transform={`rotate(${n * 15})`} d={n % 2 ? 'M0 -43V-46' : 'M0 -43V-52'} />)
const STARS = [[42, 13, 1.5], [36, 33, 2], [30, 37, 1.5], [44, 45, 1.5], [91, 17, 2], [96, 29, 1.5], [93, 43, 2], [97, 56, 1.5], [2, 34, 1.5], [3, 12, 2]]

// "clear" is a disc of sky that keeps the arc away from the sun and the moon.
const SUN = <g className="orb"><circle className="clear" r="60" /><g className="rays">{RAYS}</g><circle r="34" /><circle r="24" fill="#fff" opacity=".2" /></g>
const MOON = (
  <g className="orb"><circle className="clear" r="44" />
    <g transform="rotate(-24)">
      <circle r="34" fill="#f3f1ea" />
      <path d="M-4 -24C6 -29 17 -22 16 -13C15 -5 6 -7 1 -3C-4 1 -12 -1 -14 -8C-15 -15 -11 -21 -4 -24ZM17 1C23 -2 28 3 26 9C24 15 16 14 14 9C13 5 14 2 17 1ZM-7 8C0 4 9 8 9 15C9 22 1 26 -6 23C-13 20 -14 12 -7 8Z" fill="#d9d5ca" />
      <g fill="#e6e3da"><circle cx="19" cy="20" r="3.5" /><circle cx="22" cy="-13" r="2.5" /><circle cx="6" cy="1" r="2" /></g>
      <path className="shade" d="M0 -34.5A34.5 34.5 0 0 0 0 34.5A21 34.5 0 0 1 0 -34.5Z" />
    </g>
  </g>
)

export default function Day() {
  const [i, setI] = useState(0)
  const last = useRef(0)
  const box = useScroll((el) => {
    const mid = innerHeight / 2
    const c = [...el.querySelectorAll('.mo')].map((a) => { const r = a.getBoundingClientRect(); return r.top + r.height / 2 - mid })
    let k = 0
    c.forEach((y, n) => { if (y <= 0) k = n })
    // The clock rests on each moment and runs in between. With reduced motion it steps.
    const f = k < 5 ? clamp((clamp(-c[k] / (c[k + 1] - c[k])) - .25) / .5) : 0
    const s = reduced() ? Math.round(f) : f * f * (3 - 2 * f)
    const m = DAY[k].m + (DAY[Math.min(k + 1, 5)].m - DAY[k].m) * s
    const q = (x) => el.querySelector(x)
    const sky = paint(k, s, 'sky')
    const at = Math.round(m), now = String(Math.floor(at / 60)).padStart(2, '0') + ':' + String(at % 60).padStart(2, '0')
    q('.dome time').textContent = now
    // Colours go straight on the few things that show them, so a scroll frame does not restyle the whole page.
    q('.sky').style.backgroundColor = sky
    q('.stage').style.setProperty('--sky', sky)
    q('.ground').style.backgroundColor = paint(k, s, 'ground')
    q('.sun').style.color = paint(k, s, 'sun')
    q('.sun').setAttribute('transform', place(sunAt(m)))
    q('.rays').setAttribute('transform', `rotate(${m * .3})`)
    q('.moon').setAttribute('transform', place(moonAt(m)))
    q('.ran').style.strokeDasharray = `${run(m)} 2`
    q('.ran').style.opacity = clamp(Math.abs(m - MOONRISE) / 14)
    document.querySelector('.nav')?.style.setProperty('--sky', sky)
    const w = s > (k === 3 ? .62 : .5) ? k + 1 : k // text turns light once the dusk is dark enough
    if (w !== last.current) { last.current = w; setI(w) }
  })
  const go = (n) => {
    const a = box.current.querySelectorAll('.mo')[n], r = a.getBoundingClientRect()
    glide(scrollY + Math.min(r.top - (innerHeight - r.height) / 2, a.querySelector('h3').getBoundingClientRect().top - 96))
  }
  return (
    <div ref={box} className={`daywrap tone t-h${i}` + (i > 3 ? ' deep eve' : '')}>
      <div className="skies" aria-hidden="true"><div className="sky" style={{ backgroundColor: DAY[0].sky }}>
        <svg className="stars">{STARS.map(([x, y, r]) => <circle key={x} cx={x + '%'} cy={y + '%'} r={r} />)}</svg>
        <i className="ground" style={{ backgroundColor: DAY[0].ground }} />
      </div></div>
      <section id="day" className="wrap day">
        <div className="day-l"><div className="stage">
          <h2 className="h2">One day at the clinic.</h2>
          <div className="dial">
            <div className="dome" aria-hidden="true">
              <svg viewBox="0 0 560 280">
                <clipPath id="horizon"><rect x="-80" y="-80" width="720" height="360" /></clipPath>
                <path className="arc" d={ARC} /><path className="arc ran" pathLength="1" strokeDasharray={`${run(520)} 2`} d={ARC} />
                {DAY.slice(0, 5).map((d, n) => <circle key={d.t} className={'pt' + (n <= i ? ' was' : '')} r="5" transform={place(sunAt(d.m))} />)}
                <g clipPath="url(#horizon)"><g className="sun" style={{ color: DAY[0].sun }} transform={place(sunAt(520))}>{SUN}</g><g className="moon" transform={place(-.1)}>{MOON}</g></g>
              </svg>
              <time>08:40</time>
            </div>
            <div className="stops" role="group" aria-label="Go to a time of day">
              {DAY.map((d, n) => <button key={d.t} type="button" aria-current={n === i ? 'step' : undefined} onClick={() => go(n)}><b>{d.t}</b><span>{d.tag}</span></button>)}
            </div>
          </div>
        </div></div>
        <div className="day-r">
          <p className="lead">Six moments when CruDoc takes something off your hands.</p>
          {DAY.map(({ t, h, p, Demo, slug }) => (
            <article className="mo" key={t}>
              <time className="vh">{t}</time>
              <h3 className="h3">{h}</h3><p className="sub">{p} <a href={'/features/' + slug}>{FEATURES[slug].name}</a></p>
              <Demo />
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
