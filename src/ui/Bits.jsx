import Icon from './Icon.jsx'
import { tone as on } from './tone.js'

export const Go = ({ to, children }) => <a className="link" href={to}>{children}<Icon n="arrow" s={1.1} w={1.9} /></a>
export const Credit = () => <p className="credit">3D anatomy: Z-Anatomy, BodyParts3D, CC BY-SA 4.0, modified. <a href="/credits">Credits</a></p>
export function Faq({ items, title = 'Questions', tone = 'mist' }) {
  return (
    <section className={on(tone)}><div className="sec wrap two">
      <h2 className="h2 stick">{title}</h2>
      <div className="faq">{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<Icon n="plus" s={1.2} /></summary><p>{a}</p></details>)}</div>
    </div></section>
  )
}
export function Closing({ title = 'Let’s set up your clinic.', text = 'Tell us what you practise and how big your team is. We’ll take it from there.' }) {
  return (
    <section className={on('blue')}><div className="wrap closing"><h2 className="h1">{title}</h2><div><p className="lead">{text}</p><a className="btn" href="/start">Get started</a></div></div></section>
  )
}
export const Rows = ({ items }) => <dl className="rows">{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
