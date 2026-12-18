import { FEATURES } from '../data.js'

export default function Features() {
  return (
    <section className="feats" id="features" aria-label="CruDoc features">
      <h2>Everything your clinic needs.</h2>
      <ul>
        {FEATURES.map((f) => (
          <li key={f.slug}>
            <a href={'/features/' + f.slug}>
              <em>{f.tag}</em>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
              <span>Learn more →</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
