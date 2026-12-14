import { useCallback, useRef, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Stage from './components/Stage.jsx'
import EarlyAccessModal from './components/EarlyAccessModal.jsx'

export default function App() {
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

  return (
    <>
      <Nav sp={sp} onPick={setSp} onEarlyAccess={openModal} />
      <div className={'toast' + (toast.show ? ' show' : '')} role="status" aria-live="polite">{toast.text}</div>

      <Hero sp={sp} onPick={setSp} onEarlyAccess={openModal} />
      <Stage sp={sp} onToast={showToast} onToastHide={hideToast} />

      <section className="ux">
        <h2>Made so simple, no training needed.</h2>
        <ul>
          <li>Every screen is curated.</li>
          <li>Less clicking.</li>
          <li>More patients.</li>
        </ul>
      </section>

      <section className="final" id="access">
        <h2>CruDoc arrives this December.</h2>
        <a className="btn ea" href="#access" onClick={openModal}>Get early access</a>
      </section>
      <footer><span>© 2026 CruDoc</span><span>Clinical HMIS</span></footer>

      {modalOpen && <EarlyAccessModal onClose={closeModal} />}
    </>
  )
}
