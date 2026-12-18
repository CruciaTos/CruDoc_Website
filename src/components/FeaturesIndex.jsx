import { useEffect, useState } from 'react'
import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Picker from './Picker.jsx'
import Features from './Features.jsx'

const DELAY = 5000

export default function FeaturesIndex({ sp, onPick, onEarlyAccess, home }) {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const f = FEATURES[i]

  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setI((n) => (n + 1) % FEATURES.length), DELAY)
    return () => clearTimeout(t)
  }, [i, auto])

  const pick = (n) => { setAuto(false); setI(n) }
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick((i + 1) % FEATURES.length) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick((i + FEATURES.length - 1) % FEATURES.length) }
  }

  return (
    <div className="fdark">
      <section className="xp" id="features">
        <div className="xp-l">
          <p className="eyebrow">Features</p>
          <h2 className="sub">See CruDoc at work.</h2>
          <Picker label="Show me" sp={sp} onPick={onPick} />
          <div className="xp-tabs" role="tablist" aria-label="Features" onKeyDown={onKey}>
            {FEATURES.map((x, n) => (
              <button
                key={x.slug}
                role="tab"
                aria-selected={i === n}
                tabIndex={i === n ? 0 : -1}
                className={i === n ? 'on' : ''}
                onMouseEnter={() => pick(n)}
                onClick={() => pick(n)}
              >
                <b>{String(n + 1).padStart(2, '0')}</b>
                <span>{x.tag}</span>
                {i === n && auto && <i key={'p' + n} className="bar" style={{ animationDuration: DELAY + 'ms' }} />}
              </button>
            ))}
          </div>
        </div>

        <div className="xp-r">
          <div className="xp-info" key={f.slug}>
            <h2>{f.title}</h2>
            <p>{f.lead}</p>
            <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="xp-cta">
              <a className="btn" href={'/features/' + f.slug}>Explore {f.tag} →</a>
              <a className="btn ghost ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
            </div>
          </div>
          <Device sp={sp} cur={i} />
        </div>
      </section>
      {!home && <Features />}
    </div>
  )
}
