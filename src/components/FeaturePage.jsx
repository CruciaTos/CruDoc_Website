import { FEATURES } from '../data.js'
import Device from './Device.jsx'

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
  return (
    <div className="fdark">
      <header className="hero fpage">
        <div>
          <a className="back" href="/features">← All features</a>
          <p className="eyebrow">{f.tag}</p>
          <h1 className="sub">{f.title}</h1>
          <p className="lead">{f.lead}</p>
          <ul className="pts">{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
        </div>
        <Device sp={sp} cur={i} />
      </header>
      <section className="more">
        <h2>More from CruDoc</h2>
        <ul>
          {FEATURES.filter((x) => x.slug !== slug).map((x) => (
            <li key={x.slug}><a href={'/features/' + x.slug}><em>{x.tag}</em><span>{x.title}</span></a></li>
          ))}
        </ul>
      </section>
    </div>
  )
}
