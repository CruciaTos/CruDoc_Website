import { useEffect, useRef } from 'react'
import { FEATURES, SPECIALITIES } from '../data.js'

export default function Footer({ onEarlyAccess }) {
  const ref = useRef(null)

  // As the page lifts away, the footer content drifts into place (--p goes 0 to 1).
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const left = document.documentElement.scrollHeight - innerHeight - scrollY
      el.style.setProperty('--p', Math.min(1, Math.max(0, 1 - left / el.offsetHeight)).toFixed(3))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])

  return (
    <footer className="ft" ref={ref}>
      <div className="ft-in">
        <div className="ft-top"><span>Get in touch</span></div>

        <div className="ft-hero">
          <div>
            <h2 className="ft-h">Clinic<br />in mind?</h2>
            <div className="ft-cta">
              <a className="ft-pill ea" href="#access" onClick={onEarlyAccess}>
                <i aria-hidden="true">●</i> Get started
              </a>
              <span className="ft-note">Set up your clinic on CruDoc.</span>
            </div>
          </div>
          <svg className="ft-mark" viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <linearGradient id="ftg1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f4f5f7" /><stop offset=".45" stopColor="#8c919c" /><stop offset="1" stopColor="#2a2d34" />
              </linearGradient>
              <linearGradient id="ftg2" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffffff" /><stop offset=".5" stopColor="#a9aebb" /><stop offset="1" stopColor="#3a3e48" />
              </linearGradient>
            </defs>
            <rect x="72" y="14" width="56" height="172" rx="10" fill="url(#ftg1)" />
            <rect x="14" y="72" width="172" height="56" rx="10" fill="url(#ftg2)" />
            <rect x="72" y="72" width="56" height="56" fill="#e9ebef" opacity=".9" />
          </svg>
        </div>

        <div className="ft-cols">
          <div className="ft-c">
            <p>Clinical HMIS</p>
            <p>For physio, dental, and more</p>
            <p className="ft-live"><i aria-hidden="true" /> Available now</p>
          </div>
          <div className="ft-c">
            <span className="ft-l">Pages</span>
            <div className="ft-n">
              <a className="roll" href="/"><span data-t="Home">Home</span></a>
              <a className="roll" href="/features"><span data-t="Features">Features</span></a>
              {Object.entries(SPECIALITIES).map(([k, d]) => <a key={k} className="roll" href={'/for/' + k}><span data-t={d.full}>{d.full}</span></a>)}
              <a className="roll" href="/security"><span data-t="Security">Security</span></a>
              <a className="roll" href="/contact"><span data-t="Contact">Contact</span></a>
            </div>
          </div>
          <div className="ft-c ft-r">
            <span className="ft-l">Features</span>
            <div className="ft-n">
              {FEATURES.map((f) => <a key={f.slug} className="roll" href={'/features/' + f.slug}><span data-t={f.tag}>{f.tag}</span></a>)}
            </div>
          </div>
        </div>

        <div className="ft-word" aria-hidden="true">CRUDOC</div>
        <div className="ft-bot"><span>© 2026 CruDoc</span><span>Clinical HMIS</span></div>
      </div>
    </footer>
  )
}
