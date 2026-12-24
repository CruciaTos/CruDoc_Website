import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Ph from './Ph.jsx'

export default function FeaturePage({ slug, sp, onEarlyAccess }) {
  const i = FEATURES.findIndex((f) => f.slug === slug)
  const f = FEATURES[i]
  if (!f) {
    return (
      <header className="hero">
        <div>
          <h1 className="sub">That page doesn’t exist.</h1>
          <a className="btn" href="/">Back to home</a>
        </div>
      </header>
    )
  }
  // related: same group first, then the rest
  const others = FEATURES.filter((x) => x.slug !== slug)
  const related = [...others.filter((x) => x.group === f.group), ...others.filter((x) => x.group !== f.group)].slice(0, 3)

  return (
    <>
      <div className="fdark">
        <header className="hero fpage">
          <div>
            <a className="back" href="/features">← All features</a>
            <p className="eyebrow">{f.tag}</p>
            <Split as="h1" className="sub" text={f.title} delay={0.05} />
            <Reveal as="p" kind="left" className="lead" delay={0.25}>{f.lead}</Reveal>
            <ul className="pts">{f.points.map((p, n) => <Reveal as="li" kind="left" key={p} delay={0.35 + n * 0.08}>{p}</Reveal>)}</ul>
            <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get started</a>
          </div>
          <Reveal kind="right" delay={0.2}><Device sp={sp} cur={i} /></Reveal>
        </header>

        <section className="sec fp-how">
          <div className="sec-h">
            <Reveal as="p" className="sec-k">How it works</Reveal>
            <Split as="h2" text={'Three steps.\nNothing to learn.'} />
          </div>
          <ol className="fp-steps">
            {f.steps.map(([t, d], n) => (
              <Reveal as="li" kind="right" key={t} delay={n * 0.09}>
                <div className="fp-step"><em>{String(n + 1).padStart(2, '0')}</em><h3>{t}</h3><p>{d}</p></div>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="sec fp-show">
          <Reveal><Ph label={'Product image: ' + f.tag} className="fp-ph" /></Reveal>
        </section>
      </div>

      <div className="fl">
        <section className="sec fp-faq">
          <div className="sec-h"><Split as="h2" text="Common questions." /></div>
          <ul className="fp-q">
            {f.faq.map(([q, a], n) => (
              <Reveal as="li" kind="right" key={q} delay={n * 0.08}><details><summary>{q}</summary><p>{a}</p></details></Reveal>
            ))}
          </ul>
        </section>

        <section className="sec fp-rel">
          <div className="sec-h"><Split as="h2" text="Works with" /></div>
          <ul className="mn-g fp-relg">
            {related.map((x, n) => (
              <Reveal as="li" kind="right" key={x.slug} delay={n * 0.07}>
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
