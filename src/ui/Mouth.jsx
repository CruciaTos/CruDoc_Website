import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'

// The app's 3D mouth, built from CruDoc's own formula teeth. The app calls these gum styles Solid and Glass.
// A still picture stands in until the live model is ready, and stays where 3D cannot run.
export function Mouth() {
  const [gum, setGum] = useState('solid')
  const [live, setLive] = useState(null)
  const box = useRef(null)
  const cv = useRef(null)

  useEffect(() => {
    let dead = false, made = null
    import('../mouth3d/viewer.js')
      .then((v) => (dead ? null : v.start(box.current, cv.current, 'solid')))
      .then((m) => { if (dead) m?.dispose(); else { made = m; setLive(m) } })
      .catch((e) => console.warn('3D mouth not shown:', e.message))
    return () => { dead = true; made?.dispose() }
  }, [])
  useEffect(() => { live?.setGum(gum) }, [live, gum])

  return (
    <div className="mouth">
      <div ref={box} className={'frames drag' + (live ? ' ready' : '')} style={{ aspectRatio: '900/726' }} tabIndex={0} role="slider" aria-label="A 3D model of the mouth" aria-valuemin={-60} aria-valuemax={60} aria-valuenow={0} aria-valuetext="Facing forward">
        <img src={`/media/mouth/still-${gum}.webp`} width="900" height="726" alt="" draggable="false" />
        <canvas ref={cv} aria-hidden="true" />
      </div>
      <div className="mouth-c">
        <div className="pick" role="group" aria-label="Gums">
          {[['solid', 'Gums'], ['glass', 'Roots']].map(([k, t]) => <button key={k} type="button" aria-pressed={gum === k} onClick={() => setGum(k)}>{t}</button>)}
        </div>
        <span className="hint"><Icon n="drag" />Drag to turn</span>
      </div>
    </div>
  )
}

// Four of the app's treatments, with the words it uses for the patient.
const CARE = [
  ['rct', 'Root canal', [
    ['Inside the tooth', 'The nerve inside is infected. That is the cause of the pain.'],
    ['Open', 'We make a small opening on top to reach the nerve.'],
    ['Clean the canals', 'We remove the infected nerve and clean each canal.'],
    ['Fill the canals', 'We fill the canals so germs cannot come back.'],
    ['Close', 'We close the opening. A cap is usually needed afterwards to protect the tooth.'],
  ]],
  ['crown', 'Crown', [
    ['Shape the tooth', 'We trim the tooth a little all around to make room for the cap.'],
    ['Measure', 'We take a scan or mould so the lab can make your cap.'],
    ['Fit the cap', 'The cap slides over the tooth and is cemented in place.'],
  ]],
  ['bridge', 'Bridge', [
    ['The gap', 'The missing tooth leaves a gap.'],
    ['Shape the supports', 'We trim the teeth on each side of the gap.'],
    ['Fit the bridge', 'One piece: caps on the supports with a false tooth joined in the middle.'],
  ]],
  ['braces', 'Braces', [
    ['Now', 'The teeth are out of line.'],
    ['Brackets and wire', 'A bracket is bonded on each tooth and joined by a wire.'],
    ['Teeth move', 'Over months the wire guides each tooth into place.'],
    ['Remove', 'The braces come off. A retainer keeps the result.'],
  ]],
]

export function Explain() {
  const [c, setC] = useState(0)
  const [i, setI] = useState(0)
  const steps = CARE[c][2]
  return (
    <div className="explain">
      <div className="ex-pic">
        {CARE.map(([k, nm, st], m) => st.map(([t], n) => {
          const on = m === c && n === i
          return <img key={k + n} src={`/media/mouth/${k}/${n}.webp`} width="1100" height="825" alt={on ? `3D picture. ${nm}, step ${n + 1}: ${t}` : ''} aria-hidden={!on} className={on ? 'on' : ''} loading="lazy" />
        }))}
      </div>
      <div className="ex-t">
        <div className="pick" role="group" aria-label="Treatment">
          {CARE.map(([k, t], n) => <button key={k} type="button" aria-pressed={n === c} onClick={() => { setC(n); setI(0) }}>{t}</button>)}
        </div>
        <div className="ex-s" aria-live="polite"><p className="ex-n">Step {i + 1} of {steps.length}</p><h3 className="h3">{steps[i][0]}</h3><p>{steps[i][1]}</p></div>
        <div className="ex-b">
          <button type="button" className="btn line" aria-disabled={!i} onClick={() => i && setI(i - 1)}>Back</button>
          <button type="button" className="btn" onClick={() => setI((i + 1) % steps.length)}>{i === steps.length - 1 ? 'Again' : 'Next'}</button>
        </div>
      </div>
    </div>
  )
}
