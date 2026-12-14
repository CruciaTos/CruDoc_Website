import { useCallback, useEffect, useRef, useState } from 'react'
import { FEATURES } from '../data.js'
import Device from './Device.jsx'

const N = FEATURES.length

export default function Stage({ sp, onToast, onToastHide }) {
  const stage = useRef(null)
  const shown = useRef(-1)
  const [cur, setCur] = useState(-1)

  const update = useCallback(() => {
    const el = stage.current
    const r = el.getBoundingClientRect()
    const h = r.height - innerHeight
    const p = Math.max(0, Math.min(0.999, -r.top / h))
    const i = Math.floor(p * N)
    const live = r.top <= 2 && r.bottom >= innerHeight * 0.9
    setCur(i)
    if (live && i !== shown.current) { shown.current = i; onToast(FEATURES[i].toast) }
    if (!live) {
      onToastHide()
      if (r.top > 0 || r.bottom < 0) shown.current = -1
    }
  }, [onToast, onToastHide])

  useEffect(() => {
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => { removeEventListener('scroll', update); removeEventListener('resize', update) }
  }, [update])

  const jump = (i) => {
    const el = stage.current
    scrollTo({ top: el.offsetTop + ((i + 0.5) / N) * (el.offsetHeight - innerHeight) })
  }

  return (
    <section id="stage" ref={stage} aria-label="CruDoc features in action">
      <div className="pin">
        <div>
          <div className="caps">
            {FEATURES.map((f, i) => (
              <div key={f.tag} className={'cp' + (cur === i ? ' on' : '')}>
                <em>{f.tag}</em><h2>{f.title}</h2><p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="rail">
            {FEATURES.map((f, i) => (
              <button key={f.tag} className={cur === i ? 'on' : ''} onClick={() => jump(i)}>{f.tag}</button>
            ))}
          </div>
        </div>
        <Device sp={sp} cur={cur} />
      </div>
    </section>
  )
}
