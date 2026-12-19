import Split from './Split.jsx'
import Reveal from './Reveal.jsx'
import Peek from './Peek.jsx'

export default function LessTyping({ sp }) {
  return (
    <div className="fdark">
      <section className="sec" id="records">
        <div className="sec-h">
          <Reveal as="p" className="sec-k">Records</Reveal>
          <Split as="h2" text={'Less typing.\nMore patients.'} />
        </div>
        <div className="pk-g">
          <Peek slug="scribe" sp={sp} kicker="AI scribe" title="Talk. It writes the note." text="Record the consultation and CruDoc drafts the note and the prescription." />
          <Peek slug="scan" sp={sp} kicker="Scan" title="Paper in. Records out." text="Handwritten notes and bills, read into the record. Hindi and Marathi too." />
        </div>
      </section>
    </div>
  )
}
