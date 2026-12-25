import Icon from './Icon.jsx'
import { FEATURES } from '../content/features.js'
import Mini from './Minis.jsx'
import { GLYPH, HUE, tint, tone } from './tone.js'

// A flat colour icon, like the ones on a phone.
export const App = ({ n, hue, glyph }) => <span className={'app h-' + (hue || HUE[n])} aria-hidden="true"><Icon n={glyph || GLYPH[n]} s={1} w={1.8} /></span>
export const Go = ({ to, children }) => <a className="link" href={to}>{children}<Icon n="arrow" s={1.1} w={1.9} /></a>
export const Credit = () => <p className="credit">3D anatomy: Z-Anatomy, BodyParts3D, CC BY-SA 4.0, modified. <a href="/credits">Credits</a></p>
export function Faq({ items, title = 'Questions' }) {
  return (
    <section className={tone('fog')}><div className="sec wrap two">
      <h2 className="h2 stick">{title}</h2>
      <div className="faq">{items.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}<Icon n="plus" s={1.2} /></summary><p>{a}</p></details>)}</div>
    </div></section>
  )
}
export function Closing({ title = 'Let’s set up your clinic.', text = 'Tell us what you practise and how big your team is. We’ll take it from there.' }) {
  return (
    <section className={tone('ink') + ' end'}><div className="wrap closing"><h2 className="h1">{title}</h2><div><p className="lead">{text}</p><a className="btn" href="/start">Get started</a></div></div></section>
  )
}
export const Tiles = ({ items, apps }) => <ul className="tiles">{items.map(([t, d, glyph, hue], i) => <li key={t}>{(apps || glyph) && <App glyph={apps ? apps[i][0] : glyph} hue={apps ? apps[i][1] : hue} />}<p><strong>{/[.?!]$/.test(t) ? t : t + '.'}</strong> {d}</p></li>)}</ul>
const Tile = ({ to, name, line, n }) => <li><a className={tint('ink')} href={to}><App n={n} /><strong>{name}</strong><span>{line}</span><Mini n={n} /></a></li>
export const FeatureTiles = ({ slugs, cls = '', children }) => <ul className={'ftiles ' + cls}>{slugs.map((s) => <Tile key={s} to={'/features/' + s} name={FEATURES[s].name} line={FEATURES[s].line} n={s} />)}{children}</ul>
export const SpecTiles = ({ items }) => <ul className="ftiles c3 tall">{items.map((s) => <Tile key={s.slug} to={'/for/' + s.slug} name={s.name} line={s.line} n={s.slug} />)}</ul>
