import { useCallback, useEffect, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import SpecialityPage from './components/SpecialityPage.jsx'
import FeaturesIndex from './components/FeaturesIndex.jsx'
import FeaturePage from './components/FeaturePage.jsx'
import Footer from './components/Footer.jsx'
import EarlyAccessModal from './components/EarlyAccessModal.jsx'
import Split from './components/Split.jsx'
import Reveal from './components/Reveal.jsx'
import Specialities from './components/Specialities.jsx'
import Stats from './components/Stats.jsx'
import AiShowcase from './components/AiShowcase.jsx'
import Money from './components/Money.jsx'
import Safe from './components/Safe.jsx'
import InfoPage from './components/InfoPage.jsx'
import ScrollWords from './components/ScrollWords.jsx'
import { initLenis, jump, setReady } from './motion.js'

const getPath = () => location.pathname.replace(/\/+$/, '') || '/'

export default function App() {
  const [path, setPath] = useState(getPath)
  const [pt, setPt] = useState('')
  const busy = useRef(false)
  const bar = useRef(null)

  useEffect(() => { initLenis(); setReady(true) }, [])

  // Scroll progress line along the very top of the page.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(update) }
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on) }
  }, [])

  // Client-side routing with a curtain wipe between pages.
  useEffect(() => {
    const on = () => { setPath(getPath()); jump(0) }
    const go = (href) => {
      busy.current = true
      setReady(false)
      setPt('cover')
      setTimeout(() => {
        history.pushState(null, '', href)
        setPath(getPath())
        jump(0)
        setPt('leave')
        setTimeout(() => setReady(true), 250)
      }, 700)
      setTimeout(() => { setPt(''); busy.current = false }, 1500)
    }
    const click = (e) => {
      const el = e.target.closest('a[href^="/"]')
      if (!el || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || el.target) return
      e.preventDefault()
      const href = el.getAttribute('href')
      if (busy.current) return
      if (href === location.pathname) return jump(0)
      go(href)
    }
    addEventListener('popstate', on)
    document.addEventListener('click', click)
    return () => { removeEventListener('popstate', on); document.removeEventListener('click', click) }
  }, [])

  const [sp, setSp] = useState('physio')
  const [toast, setToast] = useState({ text: '', show: false })
  const [modalOpen, setModalOpen] = useState(false)
  const timer = useRef(null)
  const lastFocus = useRef(null)

  const showToast = useCallback((text) => {
    setToast({ text, show: true })
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setToast((t) => ({ ...t, show: false })), 3600)
  }, [])
  const hideToast = useCallback(() => setToast((t) => (t.show ? { ...t, show: false } : t)), [])

  const openModal = (e) => {
    e.preventDefault()
    lastFocus.current = document.activeElement
    setModalOpen(true)
  }
  const closeModal = useCallback(() => {
    setModalOpen(false)
    lastFocus.current?.focus()
  }, [])

  let page = null
  let m
  if ((m = path.match(/^\/features\/([\w-]+)$/))) page = <FeaturePage slug={m[1]} sp={sp} onEarlyAccess={openModal} />
  else if (path === '/features') page = <FeaturesIndex sp={sp} onPick={setSp} onEarlyAccess={openModal} />
  else if ((m = path.match(/^\/for\/([\w-]+)$/))) page = <SpecialityPage slug={m[1]} onEarlyAccess={openModal} />
  else if (path === '/security' || path === '/contact') page = <InfoPage slug={path.slice(1)} onEarlyAccess={openModal} />
  else if (path !== '/') page = <FeaturePage slug="" />

  return (
    <>
      <div className="prog" aria-hidden="true"><i ref={bar} /></div>
      <div className={'pt ' + pt} aria-hidden="true"><span>CruDoc</span></div>

      <Nav sp={sp} onPick={setSp} onEarlyAccess={openModal} />
      <div className={'toast' + (toast.show ? ' show' : '')} role="status" aria-live="polite">{toast.text}</div>

      <div className="mainwrap">
        {page ? page : (
          <>
            <Hero sp={sp} onPick={setSp} onEarlyAccess={openModal} />
            <FeaturesIndex home sp={sp} onPick={setSp} onEarlyAccess={openModal} />
            <AiShowcase sp={sp} />
            <Money />
            <Safe />
            <div className="fl"><Stats /></div>

            <section className="ux">
              <Reveal as="p" className="ux-k">Made simple</Reveal>
              <ScrollWords as="h2" className="ux-t" text="Made so simple, no training needed. Every screen is curated. Less clicking. More patients." />
            </section>
            <Specialities />
          </>
        )}

        <section className="final" id="access">
          <Split as="h2" className="final-h" text={'Your clinic,\non CruDoc.'} />
          <Reveal delay={0.25}><a className="btn ea" href="#access" onClick={openModal}>Get started</a></Reveal>
        </section>
      </div>
      <Footer onEarlyAccess={openModal} />

      {modalOpen && <EarlyAccessModal onClose={closeModal} />}
    </>
  )
}
