import { useEffect, useState } from 'react'
import { FEATURES, GROUPS, SPECIALITIES } from '../data.js'

export default function Nav({ sp, onPick, onEarlyAccess }) {
  const [open, setOpen] = useState(false)
  const [fopen, setFopen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const path = location.pathname.replace(/\/+$/, '') || '/'

  useEffect(() => {
    const close = () => { setOpen(false); setFopen(false); setMenu(false) }
    const key = (e) => e.key === 'Escape' && close()
    const on = () => setScrolled(scrollY > 8)
    on()
    document.addEventListener('click', close)
    document.addEventListener('keydown', key)
    addEventListener('scroll', on, { passive: true })
    return () => { document.removeEventListener('click', close); document.removeEventListener('keydown', key); removeEventListener('scroll', on) }
  }, [])

  // Lock page scroll while the mobile menu is open.
  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : ''
    return () => { document.documentElement.style.overflow = '' }
  }, [menu])

  const onFeatures = path.startsWith('/features')

  return (
    <nav className={(scrolled ? 'nscr ' : '') + (menu ? 'mo' : '')}>
      <a className="logo" href="/" aria-label="CruDoc home"><span className="logo-m" aria-hidden="true">+</span>CruDoc</a>

      <div className="links">
        <div className={'fdd' + (fopen ? ' open' : '')} onMouseLeave={() => setFopen(false)}>
          <button type="button" className={onFeatures ? 'cur' : ''} aria-haspopup="true" aria-expanded={fopen} onMouseEnter={() => setFopen(true)} onClick={(e) => { e.stopPropagation(); setOpen(false); setFopen((o) => !o) }}>
            Features <span aria-hidden="true">▾</span>
          </button>
          <div className="fddm">
            <div className="mega">
              <div className="mega-h">
                <span>Everything in one place</span>
                <a href="/features">All features ›</a>
              </div>
              <div className="mega-g">
                {GROUPS.map((g) => (
                  <div className="mega-c" key={g}>
                    <h4>{g}</h4>
                    {FEATURES.filter((f) => f.group === g).map((f) => (
                      <a key={f.slug} href={'/features/' + f.slug}>
                        <strong>{f.tag}</strong>
                        <em>{f.title}</em>
                      </a>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {Object.entries(SPECIALITIES).map(([k, d]) => (
          <a key={k} className={'nl' + (path === '/for/' + k ? ' cur' : '')} href={'/for/' + k}>{d.full}</a>
        ))}
        <a className={'nl' + (path === '/security' ? ' cur' : '')} href="/security">Security</a>
      </div>

      <div className="nr">
        <div className={'dd' + (open ? ' open' : '')}>
          <button type="button" aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setFopen(false); setOpen((o) => !o) }}>
            <span>{SPECIALITIES[sp].label}</span> ▾
          </button>
          <div className="ddm">
            <small>Choose your speciality</small>
            {Object.entries(SPECIALITIES).map(([k, d]) => (
              <button key={k} className={sp === k ? 'act' : ''} onClick={() => { onPick(k); setOpen(false) }}>{d.full}</button>
            ))}
          </div>
        </div>
        <a className="btn sm ea" href="#access" onClick={onEarlyAccess}>Get started</a>
        <button type="button" className="burger" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={(e) => { e.stopPropagation(); setOpen(false); setFopen(false); setMenu((m) => !m) }}>
          <i /><i />
        </button>
      </div>

      <div className="mnav" onClick={(e) => e.stopPropagation()}>
        <a href="/features">Features</a>
        {Object.entries(SPECIALITIES).map(([k, d]) => <a key={k} href={'/for/' + k}>{d.full}</a>)}
        <a href="/security">Security</a>
        <div className="mnav-f">
          {FEATURES.map((f) => <a key={f.slug} href={'/features/' + f.slug}>{f.tag}</a>)}
        </div>
        <a className="btn ea" href="#access" onClick={(e) => { setMenu(false); onEarlyAccess(e) }}>Get started</a>
      </div>
    </nav>
  )
}
