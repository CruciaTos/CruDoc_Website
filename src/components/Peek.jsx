import { FEATURES } from '../data.js'
import Device from './Device.jsx'
import Reveal from './Reveal.jsx'

// A feature card: headline and link on top, the product screen peeking up from the bottom.
export default function Peek({ slug, sp, kicker, title, text }) {
  const i = FEATURES.findIndex((f) => f.slug === slug)
  return (
    <Reveal>
      <a className="pk" href={'/features/' + slug}>
        <p className="pk-k">{kicker}</p>
        <h3>{title}</h3>
        <p className="pk-t">{text}</p>
        <span className="lm">Learn more</span>
        <div className="pk-d"><Device sp={sp} cur={i} /></div>
      </a>
    </Reveal>
  )
}
