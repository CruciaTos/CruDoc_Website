import { FEATURES, GROUPS, ORDER } from '../content/features.js'
import { SPECIALITIES } from '../content/site.js'
import { Closing, Faq, Rows } from '../ui/Bits.jsx'
import { Advisor, DEMOS, Schedule, Scribe } from '../ui/Demos.jsx'
import Icon from '../ui/Icon.jsx'
import { FEATURE_TONE, tone } from '../ui/tone.js'

export function FeaturesIndex() {
  const show = [Schedule, Scribe, Advisor]
  const say = ['Every call, booking and message, handled in one place.', 'More looking at the patient, less looking at a screen.', 'Know where the clinic stands without asking around.']
  return (
    <>
      <section className={tone('blue')}><div className="wrap top"><h1 className="h1">Everything the clinic does, in one app.</h1><p className="lead">From the first call in the morning to closing the day at night.</p></div></section>
      {GROUPS.map((g, i) => {
        const Demo = show[i]
        return (
          <section className={tone(['apricot', 'teal', 'sky'][i])} key={g.name}><div className="wrap fgroup">
            <div className="stagep"><Demo /></div>
            <div className="ix"><div><h2 className="h3">{g.name}</h2><p className="sub">{say[i]}</p></div><ul>{g.slugs.map((s) => <li key={s}><a href={'/features/' + s}><strong>{FEATURES[s].name}</strong><span>{FEATURES[s].line}</span><Icon n="arrow" /></a></li>)}</ul></div>
          </div></section>
        )
      })}
      <section className="sec wrap"><h2 className="h2">Then, your speciality.</h2><div className="ix last"><span /><ul>{SPECIALITIES.map((s) => <li key={s.slug}><a href={'/for/' + s.slug}><strong>{s.name}</strong><span>{s.line}</span><Icon n="arrow" /></a></li>)}</ul></div></section>
      <Closing />
    </>
  )
}

export function FeaturePage({ slug }) {
  const f = FEATURES[slug]
  const next = ORDER[(ORDER.indexOf(slug) + 1) % ORDER.length]
  const Demo = DEMOS[slug]
  return (
    <>
      <section className={tone(FEATURE_TONE[slug])}><div className="wrap top">
        <h1 className="h1">{f.title}</h1>
        <div className="hero-b"><p className="lead"><b>{f.name}.</b> {f.lead}</p><div className="cta"><a className="btn" href="/start">Get started</a></div></div>
      </div><div className="wrap opens"><div className="stagep"><Demo /></div></div></section>
      <section className="sec wrap two">
        <h2 className="h2 stick">How it works</h2>
        <ol className="steps">{f.steps.map(([t, d], i) => <li key={t}><i>{i + 1}</i><div><h3 className="h3">{t}</h3><p className="sub">{d}</p></div></li>)}</ol>
      </section>
      <section className={tone('sky')}><div className="sec wrap"><h2 className="h2 mb">Good to know</h2><Rows items={f.details} /></div></section>
      <Faq items={f.faq} tone={[slug, next].some((s) => ['apricot', 'gold'].includes(FEATURE_TONE[s])) ? 'aqua' : 'apricot'} />
      <a className={'nextf ' + tone(FEATURE_TONE[next])} href={'/features/' + next}><span className="wrap"><small>Next</small><strong className="h2">{FEATURES[next].name}</strong><Icon n="arrow" s={2.2} w={1.3} /></span></a>
    </>
  )
}
