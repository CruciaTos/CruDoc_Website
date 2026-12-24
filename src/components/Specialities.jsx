import { useState } from 'react'
import { SPECIALITIES } from '../data.js'
import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Ph from './Ph.jsx'

const TONES = {
  physio: 'linear-gradient(165deg,#1976d2 0%,#061a30 70%)',
  homeo: 'linear-gradient(165deg,#0f4a85 0%,#061a30 70%)',
  dental: 'linear-gradient(165deg,#2a2a31 0%,#15151a 70%)',
}

// Three panels; hovering one opens it up.
export default function Specialities() {
  const [on, setOn] = useState(0)
  return (
    <section className="spx" id="specialities">
      <div className="spx-head">
        <p className="spx-k">Built for</p>
        <Split as="h2" className="spx-h" text={'Made for your\nspeciality.'} />
      </div>
      <Reveal kind="sides" className="spx-g">
        {Object.entries(SPECIALITIES).map(([k, d], n) => (
          <a
            key={k}
            href={'/for/' + k}
            className={'spx-p' + (on === n ? ' on' : '')}
            style={{ background: TONES[k] }}
            onMouseEnter={() => setOn(n)}
            onFocus={() => setOn(n)}
            data-cursor="Explore"
          >
            <Ph label={'Background image: ' + d.full} className="ph-bg" />
            <span className="spx-n">{String(n + 1).padStart(2, '0')}</span>
            <div className="spx-b">
              <h3>{d.full}</h3>
              <div className="spx-x">
                <p>{d.lead}</p>
                <ul>{d.points.slice(0, 3).map((p) => <li key={p}>{p}</li>)}</ul>
              </div>
              <span className="spx-go">See CruDoc for {d.full.toLowerCase()} →</span>
            </div>
          </a>
        ))}
      </Reveal>
    </section>
  )
}
