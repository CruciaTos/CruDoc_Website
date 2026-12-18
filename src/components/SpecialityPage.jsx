import { FEATURES, SPECIALITIES } from '../data.js'
import Device from './Device.jsx'

export default function SpecialityPage({ slug, onEarlyAccess }) {
  const s = SPECIALITIES[slug]
  if (!s) return <header className="hero"><div><h1 className="sub">That page doesn’t exist.</h1><a className="btn" href="/">Back to home</a></div></header>
  return (
    <div className="fdark">
      <header className="hero fpage">
        <div>
          <a className="back" href="/">← Home</a>
          <p className="eyebrow">CruDoc for</p>
          <h1 className="sub">{s.full} clinics</h1>
          <p className="lead">{s.lead}</p>
          <ul className="pts">{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
        </div>
        <Device sp={slug} cur={0} />
      </header>
      <section className="more">
        <h2>Features for {s.full.toLowerCase()}</h2>
        <ul>
          {FEATURES.map((x) => <li key={x.slug}><a href={'/features/' + x.slug}><em>{x.tag}</em><span>{x.title}</span></a></li>)}
        </ul>
      </section>
    </div>
  )
}
