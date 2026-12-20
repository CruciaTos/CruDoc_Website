import { useEffect, useState } from 'react'
import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Picker from './Picker.jsx'
import Features from './Features.jsx'
import AnimatedList from './AnimatedList.jsx'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar01Icon, WhatsappIcon, Invoice01Icon, Notification01Icon, AiChat01Icon, Mic01Icon } from '@hugeicons/core-free-icons'

const DELAY = 5000
const ICONS = { appointments: Calendar01Icon, whatsapp: WhatsappIcon, billing: Invoice01Icon, reminders: Notification01Icon, 'ai-receptionist': AiChat01Icon, voice: Mic01Icon }
const LIST = FEATURES.map((x) => ({ id: x.slug, icon: <HugeiconsIcon icon={ICONS[x.slug]} size={18} strokeWidth={1.8} />, title: x.tag, description: x.text }))

export default function FeaturesIndex({ sp, onPick, onEarlyAccess, home }) {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(false)
  const f = FEATURES[i]

  useEffect(() => {
    if (!auto) return
    const t = setTimeout(() => setI((n) => (n + 1) % FEATURES.length), DELAY)
    return () => clearTimeout(t)
  }, [i, auto])

  const pick = (n) => { setAuto(false); setI(n) }
  const onKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); pick((i + 1) % FEATURES.length) }
    if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); pick((i + FEATURES.length - 1) % FEATURES.length) }
  }

  return (
    <div className="fdark">
      <section className="xp" id="features">
        <div className="xp-l">
          <p className="eyebrow">Features</p>
          <h2 className="sub">See CruDoc at work.</h2>
          <Picker label="Show me" sp={sp} onPick={onPick} />
          <div style={{ marginTop: 28 }}>
            <AnimatedList items={LIST} initialSelectedIndex={i} onItemSelect={(_, n) => pick(n)} width={380} maxHeight={300} gap={6} radius={12} fadeSize={32} />
          </div>
        </div>

        <div className="xp-r">
          <div className="xp-info" key={f.slug}>
            <h2>{f.title}</h2>
            <p>{f.lead}</p>
            <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
            <div className="xp-cta">
              <a className="btn" href={'/features/' + f.slug}>Explore {f.tag} →</a>
              <a className="btn ghost ea" href="#access" onClick={onEarlyAccess}>Get early access</a>
            </div>
          </div>
          <Device sp={sp} cur={i} />
        </div>
      </section>
      {!home && <Features />}
    </div>
  )
}
