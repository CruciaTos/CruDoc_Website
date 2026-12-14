import { useEffect, useRef, useState } from 'react'

const GMAIL = /^[a-z0-9](?:[a-z0-9._+-]*[a-z0-9])?@gmail\.com$/
const timeout = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))])

export default function EarlyAccessModal({ onClose }) {
  const input = useRef(null)
  const [value, setValue] = useState('')
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState({ text: '', kind: '' })

  useEffect(() => {
    const t = setTimeout(() => input.current?.focus(), 50)
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    addEventListener('keydown', onKey)
    return () => { clearTimeout(t); removeEventListener('keydown', onKey) }
  }, [onClose])

  const submit = async () => {
    const v = value.trim().toLowerCase()
    if (!GMAIL.test(v)) {
      setMsg({ text: 'Only Gmail addresses are accepted, like yourname@gmail.com', kind: 'err' })
      input.current?.focus()
      return
    }
    setBusy(true)
    setMsg({ text: 'Saving…', kind: '' })
    let ok = false
    try {
      const db = window.claude ? await timeout(window.claude.use('db'), 4000) : null
      if (db) { await db.doc('signups/' + v).set({ email: v, at: new Date().toISOString() }); ok = true }
    } catch { /* fall through to mailto */ }
    setBusy(false)
    if (ok) {
      setMsg({ text: 'You’re on the list. We’ll be in touch before launch.', kind: 'ok' })
      setValue('')
      return
    }
    setMsg({ text: 'Almost done: send the email that just opened to confirm your request.', kind: 'ok' })
    location.href = 'mailto:hello@crudoc.com?subject=' + encodeURIComponent('CruDoc early access') +
      '&body=' + encodeURIComponent('Please add me to the CruDoc early access list: ' + v)
  }

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="eat" onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="sheet">
        <button className="x" type="button" aria-label="Close" onClick={onClose}>×</button>
        <h3 id="eat">Get early access to CruDoc</h3>
        <p>Enter your Gmail address and we’ll contact you before the December launch.</p>
        <input
          ref={input} type="email" inputMode="email" autoComplete="email" autoCapitalize="off" spellCheck="false"
          placeholder="yourname@gmail.com" aria-label="Gmail address" value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') submit() }}
        />
        <button className="btn" type="button" disabled={busy} onClick={submit}>Request access</button>
        <div className={'msg ' + msg.kind} role="status" aria-live="polite">{msg.text}</div>
      </div>
    </div>
  )
}
