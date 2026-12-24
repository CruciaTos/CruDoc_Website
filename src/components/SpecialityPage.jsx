import { FEATURES, SPECIALITIES } from '../data.js'
import Device from './Device.jsx'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Ph from './Ph.jsx'

export default function SpecialityPage({ slug, onEarlyAccess }) {
  const s = SPECIALITIES[slug]
  if (!s) return <header className="hero"><div><h1 className="sub">That page doesn’t exist.</h1><a className="btn" href="/">Back to home</a></div></header>
  return (
    <>
      <div className="fdark">
        <header className="hero fpage">
          <div>
            <a className="back" href="/">← Home</a>
            <p className="eyebrow">CruDoc for</p>
            <Split as="h1" className="sub" text={s.full + ' clinics'} delay={0.05} />
            <Reveal as="p" kind="left" className="lead" delay={0.25}>{s.lead}</Reveal>
            <ul className="pts">{s.points.map((p, n) => <Reveal as="li" kind="left" key={p} delay={0.35 + n * 0.08}>{p}</Reveal>)}</ul>
            <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get started</a>
          </div>
          <Reveal kind="right" delay={0.2}><Device sp={slug} cur={0} /></Reveal>
        </header>

        {s.tools && (
          <section className="sec sp-tools">
            <div className="sec-h">
              <Reveal as="p" className="sec-k">Built for {s.full.toLowerCase()}</Reveal>
              <Split as="h2" text={'The tools your\nclinic works with.'} />
            </div>
            <ul className="sp-rows">
              {s.tools.map(([t, d], n) => (
                <Reveal as="li" kind="sides" key={t} className={'sp-row' + (n % 2 ? ' rev' : '')}>
                  <div className="sp-txt"><em>{String(n + 1).padStart(2, '0')}</em><h3>{t}</h3><p>{d}</p></div>
                  <Ph label={s.full + ' · ' + t} className="sp-ph" />
                </Reveal>
              ))}
            </ul>
          </section>
        )}
      </div>

      <div className="fl">
        <section className="sec">
          <div className="sec-h"><Split as="h2" text={'Every feature,\nfor ' + s.full.toLowerCase() + '.'} /></div>
          <ul className="mn-g">
            {FEATURES.map((x, n) => (
              <Reveal as="li" kind="right" key={x.slug} delay={(n % 4) * 0.06}>
                <a className="mn-c" href={'/features/' + x.slug}>
                  <p className="pk-k">{x.tag}</p>
                  <h3>{x.title}</h3>
                  <p className="pk-t">{x.lead}</p>
                  <span className="lm">Learn more</span>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>
      </div>
    </>
  )
}
