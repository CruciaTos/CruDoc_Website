import Picker from './Picker.jsx'
import { useEffect, useRef } from 'react'
import Device from './Device.jsx'
import { FEATURES } from '../data.js'

export default function Hero({ sp, onPick, onEarlyAccess }) {
  const feed = useRef(null)
  const wrap = useRef(null)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0
    const update = () => {
      raf = 0
      const el = feed.current, w = wrap.current
      if (!el || !w) return
      const view = el.parentElement.clientHeight
      const max = Math.max(0, el.scrollHeight - view)
      const pin = reduce ? 0 : max * 0.6
      w.style.height = `calc(100vh - 64px + ${pin}px)`
      const p = pin ? Math.min(1, Math.max(0, (64 - w.getBoundingClientRect().top) / pin)) : 0
      el.style.transform = `translateY(${-p * max}px)`
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('resize', onScroll)
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(raf) }
  }, [])

  return (
    <div className="hwrap" ref={wrap}>
    <header className="hero dark" id="top">
      <div className="phone" aria-hidden="true">
        <div className="notch" />
        <div className="feed" ref={feed}>
          {FEATURES.map((f, i) => <Device key={f.slug} sp={sp} cur={i} />)}
        </div>
      </div>
      <div className="htxt">
        <h1 className="sub">Appointments, billing, WhatsApp reports and reminders for physiotherapy, homeopathy and dental clinics. Arriving this December.</h1>
        <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
        <Picker label="Show me" sp={sp} onPick={onPick} />
      </div>
    </header>
    </div>
  )
}
