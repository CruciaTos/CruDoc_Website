import Reveal from './Reveal.jsx'
import ScrollWords from './ScrollWords.jsx'


// Picks up straight from the hero ("So we took those off you.") and says how, before the chips.
export default function Strip() {
  return (
    <section className="strip" aria-label="How CruDoc takes it off you">
      <Reveal as="p" className="strip-k">Here’s how.</Reveal>
      <ScrollWords as="h2" className="strip-t" text="The note is drafted while you talk. The call is answered while you work. The payment is ready before they leave. You check, confirm, and treat the patient." />
    </section>
  )
}
