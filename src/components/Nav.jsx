import { useEffect, useState } from 'react'
import { SPECIALITIES } from '../data.js'

export default function Nav({ sp, onPick, onEarlyAccess }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  return (
    <nav>
      <a className="logo" href="/">CruDoc</a>
      <div className="links">
        <a href="/features">Features</a>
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
