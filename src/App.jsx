import { useCallback, useEffect, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import SpecialityPage from './components/SpecialityPage.jsx'
import FeaturesIndex from './components/FeaturesIndex.jsx'
import FeaturePage from './components/FeaturePage.jsx'
import EarlyAccessModal from './components/EarlyAccessModal.jsx'

const getPath = () => location.pathname.replace(/\/+$/, '') || '/'

export default function App() {
  const [path, setPath] = useState(getPath)
  useEffect(() => {
    const on = () => setPath(getPath())
    const click = (e) => {
      const el = e.target.closest('a[href^="/"]')
      if (!el || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || el.target) return
      e.preventDefault()
      if (el.getAttribute('href') !== location.pathname) history.pushState(null, '', el.getAttribute('href'))
      on()
      scrollTo(0, 0)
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
  else if (path !== '/') page = <FeaturePage slug="" />

  return (
    <>
      <Nav sp={sp} onPick={setSp} onEarlyAccess={openModal} />
      <div className={'toast' + (toast.show ? ' show' : '')} role="status" aria-live="polite">{toast.text}</div>

      {page ? page : (
        <>
          <Hero sp={sp} onPick={setSp} onEarlyAccess={openModal} />
          <FeaturesIndex home sp={sp} onPick={setSp} onEarlyAccess={openModal} />

          <section className="ux">
            <h2>Made so simple, no training needed.</h2>
            <ul>
              <li>Every screen is curated.</li>
              <li>Less clicking.</li>
              <li>More patients.</li>
            </ul>
          </section>
        </>
      )}

      <section className="final" id="access">
        <h2>CruDoc arrives this December.</h2>
        <a className="btn ea" href="#access" onClick={openModal}>Get early access</a>
      </section>
      <footer><span>© 2026 CruDoc</span><span>Clinical HMIS</span></footer>

      {modalOpen && <EarlyAccessModal onClose={closeModal} />}
    </>
  )
}
