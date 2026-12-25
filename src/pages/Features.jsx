import { FEATURES, GROUPS, ORDER } from '../content/features.js'
import { SPECIALITIES } from '../content/site.js'
import { App, Closing, Faq, SpecTiles, Tiles } from '../ui/Bits.jsx'
import { Advisor, DEMOS, Schedule, Scribe } from '../ui/Demos.jsx'
import Icon from '../ui/Icon.jsx'
import Mini from '../ui/Minis.jsx'
import { tint, tone } from '../ui/tone.js'

export function FeaturesIndex() {
  const show = [null, Scribe, Advisor]
  const say = ['Every call, booking and message, handled in one place.', 'More looking at the patient, less looking at a screen.', 'Know where the clinic stands without asking around.']
  return (
    <>
      <section className={tone('ink')}><div className="wrap top"><h1 className="h1">Everything the clinic does, in one app.</h1><p className="lead">From the first call in the morning to closing the day at night.</p></div><div className="wrap opens"><div className="stagep"><Schedule /></div></div></section>
      {GROUPS.map((g, i) => {
        const Demo = show[i]
        return (
          <section className={tone('fog')} key={g.name}><div className={'wrap fgroup' + (Demo ? ' duo' : '') + (i === 2 ? ' flip' : '')}>
            {Demo && <div className={'panel stagep ' + tint('ink')}><Demo /></div>}
            <div className="ix"><div><h2 className="h3">{g.name}</h2><p className="sub">{say[i]}</p></div><ul>{g.slugs.map((s) => <li key={s}><a className="hl" href={'/features/' + s}><App n={s} /><strong>{FEATURES[s].name}</strong><span>{FEATURES[s].line}</span><Icon n="arrow" /></a></li>)}</ul></div>
          </div></section>
        )
      })}
      <section className="sec wrap"><h2 className="h2 mb">Then, your speciality.</h2><SpecTiles items={SPECIALITIES} /></section>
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
      <section className={tone(slug === 'voice' ? 'night' : 'ink')}><div className="wrap top">
        <App n={slug} /><h1 className="h1">{f.title}</h1>
        <div className="hero-b"><p className="lead"><b>{f.name}.</b> {f.lead}</p><div className="cta"><a className="btn" href="/start">Get started</a></div></div>
      </div><div className="wrap opens"><div className="stagep"><Demo /></div></div>
        {f.talk && <div className="lang wrap"><h2 className="h2">{f.talk.title}</h2><p className="lead">{f.talk.text}</p>
          <ul>{f.talk.say.map(([q, d]) => <li key={q}><q>{q}</q><span>{d}</span></li>)}</ul>
          <small>Speech recognition by Sarvam, built for Indian languages.</small></div>}
      </section>
      <section className="sec wrap two">
        <h2 className="h2 stick">How it works</h2>
        <ol className="steps">{f.steps.map(([t, d], i) => <li key={t}><i>{i + 1}</i><div><h3 className="h3">{t}</h3><p className="sub">{d}</p></div></li>)}</ol>
      </section>
      <section className={tone('ink')}><div className="sec wrap"><h2 className="h2 mb">Good to know</h2><Tiles items={f.details} /></div></section>
      <Faq items={f.faq} />
      <a className={'nextf ' + tone('ink')} href={'/features/' + next}><div className="wrap"><small>Next</small><strong className="h2">{FEATURES[next].name}</strong><Mini n={next} /></div></a>
    </>
  )
}
