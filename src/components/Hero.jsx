import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import { useReady } from '../motion.js'

export default function Hero({ sp, onPick, onEarlyAccess }) {
  const ready = useReady()


  return (
    <div className="hwrap">
    <header
      className={'hero dark' + (ready ? ' go' : '')}
      id="top"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        const s = e.currentTarget.style
        const fx = (e.clientX - r.left) / r.width - 0.5
        const fy = (e.clientY - r.top) / r.height - 0.5
        s.setProperty('--px', fx * -36 + 'px')
        s.setProperty('--py', fy * -28 + 'px')
        s.setProperty('--ry', fx * 16 + 'deg')
        s.setProperty('--rx', fy * -10 + 'deg')
      }}
    >
      <div className="htxt">
        <Split as="h1" className="h-title h-yes" text={'We know exactly why you’re here.'} delay={0.1} />
        <Reveal as="p" className="h-turn" delay={0.7}><span>The smoothest clinic day you’ve had.</span><br /><b>That’s CruDoc. Every day.</b></Reveal>
        <Reveal className="h-cta" delay={1.0}>
          <a className="btn ea" href="#access" onClick={onEarlyAccess}>Get started</a>
          <a className="lm" href="#features">Learn more</a>
        </Reveal>
      </div>
    </header>
    </div>
  )
}
