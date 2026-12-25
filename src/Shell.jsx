import { useEffect, useRef, useState } from 'react'
import { FEATURES, GROUPS } from './content/features.js'
import { SITE, SPECIALITIES } from './content/site.js'
import { usePath } from './router.jsx'
import { lock } from './motion.js'
import Icon from './ui/Icon.jsx'
import { Mark } from './ui/Screens.jsx'
import { opening, tint, tone } from './ui/tone.js'

export function Nav() {
  const path = usePath()
  const [open, setOpen] = useState(false)
  const [look, setLook] = useState(null)
  const box = useRef(null)
  const keyed = useRef(false)

  useEffect(() => setOpen(false), [path])
  useEffect(() => {
    const small = open && innerWidth <= 960
    lock(small)
    for (const e of [document.getElementById('main'), document.querySelector('.foot')]) if (e) e.inert = small // the menu covers the page on a phone
    if (open && keyed.current) [...box.current.querySelectorAll('#menu a')].find((a) => a.offsetParent)?.focus()
    keyed.current = false
  }, [open])
  useEffect(() => {
    // The header takes the colour of the section under it.
    let raf = 0
    const run = () => {
      raf = 0
      const under = [...document.querySelectorAll('.tone')].filter((e) => { const r = e.getBoundingClientRect(); return r.top < 36 && r.bottom > 36 }).pop()
      setLook(under ? under.className.match(/\bt-\w+|\bdeep\b/g).join(' ') : scrollY > 36 ? 't-mist' : null)
      document.querySelector('meta[name=theme-color]')?.setAttribute('content', getComputedStyle(under || document.body).backgroundColor)
    }
    const on = () => { raf ||= requestAnimationFrame(run) }
    on()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    const mo = new MutationObserver(on)
    mo.observe(document.getElementById('main'), { subtree: true, attributes: true, attributeFilter: ['class'] })
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); mo.disconnect(); cancelAnimationFrame(raf) }
  }, [path])
  useEffect(() => {
    if (!open) return
    const key = (e) => { if (e.key === 'Escape') { setOpen(false); [...box.current.querySelectorAll('[aria-expanded]')].find((b) => b.offsetParent)?.focus() } }
    const out = (e) => { if (!box.current.contains(e.target)) setOpen(false) }
    const wide = () => setOpen(false)
    const mq = matchMedia('(max-width: 960px)')
    addEventListener('keydown', key); addEventListener('pointerdown', out); mq.addEventListener('change', wide)
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', out); mq.removeEventListener('change', wide) }
  }, [open])

  const here = (p) => (path === p ? 'page' : undefined)
  const close = () => setOpen(false)
  const toggle = (e) => { keyed.current = e.detail === 0; setOpen(!open) }
  const left = (e) => { if (open && e.relatedTarget && !box.current.contains(e.relatedTarget)) setOpen(false) }
  return (
    <header ref={box} onBlur={left} className={`nav ${look || tint(opening(path))}` + (open ? ' open' : '')}>
      <div className="wrap nav-in">
        <a className="logo" href="/" aria-label="CruDoc home" onClick={close}><Mark />CruDoc</a>
        <nav className="nav-l" aria-label="Main">
          <button type="button" aria-expanded={open} aria-controls="menu" onClick={toggle}>Features<Icon n="chev" s={0.95} w={2} /></button>
          {SPECIALITIES.map((s) => <a key={s.slug} href={'/for/' + s.slug} aria-current={here('/for/' + s.slug)}>{s.name}</a>)}
          <a href="/security" aria-current={here('/security')}>Security</a>
        </nav>
        <a className="btn sm" href="/start" onClick={close}>Get started</a>
        <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={toggle}>{open ? 'Close' : 'Menu'}</button>
      </div>
      <div id="menu" className={'mega' + (open ? ' on' : '')} onClick={(e) => e.target.closest('a') && close()} data-lenis-prevent>
        <div className="wrap mega-in">
          <ul className="m-only">
            {SPECIALITIES.map((s) => <li key={s.slug}><a href={'/for/' + s.slug}><strong>{s.name}</strong></a></li>)}
            <li><a href="/security"><strong>Security</strong></a></li>
          </ul>
          {GROUPS.map((g) => (
            <div key={g.name}><h2>{g.name}</h2><ul>{g.slugs.map((s) => <li key={s}><a href={'/features/' + s} aria-current={here('/features/' + s)}><strong>{FEATURES[s].name}</strong><small>{FEATURES[s].line}</small></a></li>)}</ul></div>
          ))}
          <a className="mega-all" href="/features">See everything CruDoc does<span>All features<Icon n="arrow" /></span></a>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className={'foot ' + tone('navy')}><div className="wrap">
      <div className="foot-g">
        <div><a className="logo" href="/" aria-label="CruDoc home"><Mark />CruDoc</a><p className="foot-a">For dental, physiotherapy and homeopathy clinics in India.</p></div>
        <div><h2>Product</h2><ul><li><a href="/features">All features</a></li>{SPECIALITIES.map((s) => <li key={s.slug}><a href={'/for/' + s.slug}>{s.name}</a></li>)}<li><a href="/security">Security</a></li></ul></div>
        <div><h2>Contact</h2><ul><li><a href="/start">Get started</a></li><li><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></li><li><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li><li><a href={'tel:' + SITE.phone.replace(/\s/g, '')}>{SITE.phone}</a></li></ul></div>
        <div><h2>Legal</h2><ul><li><a href={SITE.privacy} target="_blank" rel="noreferrer">Privacy</a></li><li><a href={SITE.terms} target="_blank" rel="noreferrer">Terms</a></li><li><a href={SITE.deletion} target="_blank" rel="noreferrer">Delete your data</a></li><li><a href="/credits">Credits</a></li></ul></div>
      </div>
      <div className="foot-b"><span>© 2026 {SITE.company}</span><span>{SITE.address}</span></div>
    </div></footer>
  )
}
