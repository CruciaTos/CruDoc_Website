import { useRef, useState } from 'react'
import { ORDER, FEATURES } from '../content/features.js'
import { FAQ, GUARD, SECURITY, SPECIALITIES } from '../content/site.js'
import { clamp, reduced, useScroll } from '../motion.js'
import { Closing, Credit, Faq, FeatureTiles, Go, Tiles } from '../ui/Bits.jsx'
import { Call, Close, Curo, Pay, Remind, Scan, Scribe } from '../ui/Demos.jsx'
import Frames from '../ui/Frames.jsx'
import Icon from '../ui/Icon.jsx'
import Repertory from '../ui/Repertory.jsx'
import { Dashboard, PhoneHome } from '../ui/Screens.jsx'
import { ChartDemo } from '../ui/Teeth.jsx'
import { tint, tone } from '../ui/tone.js'

function Hero() {
  const [sp, setSp] = useState('dental')
  return (
    <section className={tone('ink') + ' hero-c'}><div className="hero wrap opens">
      <h1 className="h1">The calm behind a busy clinic.</h1>
      <div className="hero-b">
        <p className="lead">CruDoc answers the phone, drafts your notes and keeps every patient, payment and follow-up in one place.</p>
        <div className="cta"><a className="btn" href="/start">Get started</a><Go to="/#day">See a day with CruDoc</Go></div>
      </div>
      <div className="switch" role="group" aria-label="Show the app for">
        {SPECIALITIES.map((s) => <button key={s.slug} type="button" aria-pressed={sp === s.slug} onClick={() => setSp(s.slug)}>{s.name}</button>)}
      </div>
      <div className="stage hero-s"><Dashboard sp={sp} /><PhoneHome sp={sp} /></div>
    </div></section>
  )
}

const SAY = 'You look after the patient. CruDoc looks after the phone, the notes, the payments and the follow-up.'.split(' ')
function Statement() {
  const ref = useScroll((el) => {
    if (reduced()) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--p', clamp((innerHeight * 0.9 - r.top) / (innerHeight * 0.42 + r.height)))
  })
  return <section className={tone('ink')}><div className="sec wrap"><p className="say" ref={ref} style={{ '--n': SAY.length }}>{SAY.map((w, i) => <span key={i} style={{ '--i': i }} className={i < 5 ? 'you' : ''}>{w} </span>)}</p></div></section>
}

function Specialities() {
  return (
    <section className="wrap spec">
      <h2 className="h2">Built around what you practise.</h2>
      <article className={'panel p-den ' + tint('ink')}>
        <div className="panel-h"><h3 className="h3">Dental: from the chart to the invoice.</h3><p className="sub">Tap a tooth and mark it. The plan and the estimate follow.</p><Go to="/for/dental">See dental</Go></div>
        <ChartDemo />
      </article>
      <div className="spec-2">
        <article className={'panel p-phy ' + tint('ink')}>
          <div className="panel-h"><h3 className="h3">Physiotherapy: show them where it hurts.</h3><p>A 3D body to turn, chart on and teach with.</p><Go to="/for/physiotherapy">See physiotherapy</Go><Credit /></div>
          <div className="phy-b"><Frames dir="body" count={36} w={410} h={855} mode="drag" alt="A 3D model of the muscles of the body" /><span className="hint"><Icon n="drag" />Drag to turn</span></div>
        </article>
        <article className={'panel p-hom ' + tint('ink')}>
          <div className="panel-h"><h3 className="h3">Homeopathy: weigh the case, rubric by rubric.</h3><Go to="/for/homeopathy">See homeopathy</Go></div>
          <Repertory compact />
        </article>
      </div>
    </section>
  )
}

const DAY = [
  ['08:40', 'The first call comes before you open.', 'The AI receptionist answers, offers a time that is really free and books the visit.', Call, 'ai-receptionist'],
  ['10:20', 'You talk. The note is waiting.', 'With the patient’s consent, CruDoc listens and drafts the note. You check it and add it.', Scribe, 'scribe'],
  ['12:10', 'An old page becomes a record.', 'Photograph a handwritten note, in English, Hindi or Marathi, and file it with the patient.', Scan, 'scan'],
  ['13:15', 'Paid before they leave.', 'A UPI code for the exact amount. The money goes straight to your clinic.', Pay, 'billing'],
  ['18:00', 'Tomorrow’s patients already know.', 'Reminders go out on their own at six, on WhatsApp or email.', Remind, 'reminders'],
  ['20:00', 'The day closes in one look.', 'What came in, what is still due and who is coming tomorrow.', Close, 'billing'],
]
function Day() {
  const [i, setI] = useState(0)
  const last = useRef(0)
  const ref = useScroll((el) => {
    let k = 0
    el.querySelectorAll('.mo').forEach((m, n) => { if (m.getBoundingClientRect().top < innerHeight * 0.55) k = n })
    if (k !== last.current) { last.current = k; setI(k) }
  })
  return (
    <>
    <div className={`daywrap tone t-h${i}` + (i > 3 ? ' deep eve' : '')}>
      <div className="skies" aria-hidden="true"><div className="sky">{DAY.map((d, n) => <i key={d[0]} className={n === i ? 'on' : ''} />)}<b /></div></div>
      <section id="day" className="wrap day" ref={ref}>
        <header><h2 className="h2">One day at the clinic.</h2><p className="lead">Six moments when CruDoc takes something off your hands.</p></header>
        <div className="day-g">
          <div className="clock" aria-hidden="true"><div><time>{DAY[i][0]}</time><ol>{DAY.map((d, n) => <li key={d[0]} className={n === i ? 'on' : n < i ? 'was' : ''}>{d[0]}</li>)}</ol></div></div>
          <div>
            {DAY.map(([t, h, p, Demo, slug]) => (
              <article className="mo" key={t}>
                <time className="mo-t">{t}</time>
                <h3 className="h3">{h}</h3><p className="sub">{p} <a href={'/features/' + slug}>{FEATURES[slug].name}</a></p>
                <Demo />
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
    <div className={tone('night')}>
      <section className="wrap curo-s"><header><h2 className="h2">Ask Curo. It does the tapping.</h2><p className="lead">Hold, say what you need and check it. Instant response, under 0.4 seconds.</p></header><Curo /><Go to="/features/voice">More about Curo</Go></section>
    </div>
    </>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Specialities />
      <Day />
      <section className={tone('ink')}><div className="sec wrap">
        <h2 className="h2 mb">Records stay with your clinic.</h2>
        <Tiles items={[0, 1, 2, 5, 7, 9].map((n) => SECURITY[n])} apps={[0, 1, 2, 5, 7, 9].map((n) => GUARD[n])} />
        <div className="gapt-s"><Go to="/security">How we look after data</Go></div>
      </div></section>
      <section className="sec wrap index">
        <h2 className="h2">Everything else is here too.</h2>
        <FeatureTiles slugs={ORDER}><li><a className={'all ' + tint('ink')} href="/features"><strong>See it all.</strong><span>Every feature, in one page.</span><Icon n="arrow" s={1.8} w={1.5} /></a></li></FeatureTiles>
      </section>
      <Faq items={FAQ} title="Before you ask." />
      <Closing />
    </>
  )
}
