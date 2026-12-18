import { useEffect, useState } from 'react'
import { FEATURES, SPECIALITIES } from '../data.js'

export default function Nav({ sp, onPick, onEarlyAccess }) {
  const [open, setOpen] = useState(false)
  const [fopen, setFopen] = useState(false)

  useEffect(() => {
    const close = () => { setOpen(false); setFopen(false) }
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  return (
    <nav>
      <a className="logo" href="/">CruDoc</a>
      <div className="links">
        <div className={'fdd' + (fopen ? ' open' : '')} onMouseLeave={() => setFopen(false)}>
          <button type="button" aria-haspopup="true" aria-expanded={fopen} onMouseEnter={() => setFopen(true)} onClick={(e) => { e.stopPropagation(); setOpen(false); setFopen((o) => !o) }}>
            Features <span aria-hidden="true">▾</span>
          </button>
          <div className="fddm">
            <div className="mega">
              <div className="mega-h">
                <span>Features</span>
                <a href="/features">All features →</a>
              </div>
              <div className="mega-g">
                {FEATURES.map((f, i) => (
                  <a key={f.slug} href={'/features/' + f.slug}>
                    <b>{String(i + 1).padStart(2, '0')}</b>
                    <strong>{f.tag}</strong>
                    <em>{f.title}</em>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
        {Object.entries(SPECIALITIES).map(([k, d]) => <a key={k} href={'/for/' + k}>{d.full}</a>)}
      </div>
      <div className="nr">
        <div className={'dd' + (open ? ' open' : '')}>
          <button type="button" aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setOpen((o) => !o) }}>
            <span>{SPECIALITIES[sp].label}</span> ▾
          </button>
          <div className="ddm">
            <small>Choose your speciality</small>
            {Object.entries(SPECIALITIES).map(([k, d]) => (
              <button key={k} className={sp === k ? 'act' : ''} onClick={() => { onPick(k); setOpen(false) }}>{d.full}</button>
            ))}
          </div>
        </div>
        <a className="btn sm ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
      </div>
    </nav>
  )
}
