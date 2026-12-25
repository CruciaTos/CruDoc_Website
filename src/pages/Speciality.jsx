import { Closing, Credit, FeatureTiles, Tiles } from '../ui/Bits.jsx'
import Frames from '../ui/Frames.jsx'
import Icon from '../ui/Icon.jsx'
import Repertory from '../ui/Repertory.jsx'
import { Compare, Dose, Lab, PatientLink, Perio, Sessions, Weigh } from '../ui/Special.jsx'
import { Explain, Mouth } from '../ui/Mouth.jsx'
import { ChartDemo, ImplantPlan } from '../ui/Teeth.jsx'
import { tint, tone } from '../ui/tone.js'

const Top = ({ title, lead, children }) => <section className={tone('ink')}><div className="wrap top"><h1 className="h1">{title}</h1><div className="hero-b"><p className="lead">{lead}</p><div className="cta"><a className="btn" href="/start">Get started</a></div></div></div><div className="wrap opens">{children}</div></section>
const Also = ({ title, items }) => <section className={tone('ink') + ' also'}><div className="sec wrap"><h2 className="h2 mb">{title}</h2><Tiles items={items} /></div></section>
const With = ({ slugs }) => <section className="wrap with"><h2 className="h3">Works with</h2><FeatureTiles slugs={slugs} cls="c3" /></section>
const Side = ({ title, text, note, children, flip, cls = '' }) => <section className={'wrap side sec' + (flip ? ' flip' : '')}><div className="side-t"><h2 className="h2">{title}</h2><p className="lead">{text}</p>{note && <p className="credit">{note}</p>}</div><div className={'side-v ' + cls}>{children}</div></section>

export function Dental() {
  return (
    <div className={tone('fog')}>
      <section className={'phero den ' + tone('ink')}><div className="wrap">
        <div className="phero-t"><h1 className="h1">Every tooth, every visit.</h1><p className="lead">Chart, plan and invoice from one screen. When a patient needs to see it, open the mouth in 3D.</p><div className="cta"><a className="btn" href="/start">Get started</a></div></div>
        <div className="phero-b"><Mouth /></div>
      </div></section>
      <section className={tone('ink') + ' den-c'}><div className="wrap"><div className="den-h"><h2 className="h2">Tap a tooth.<br />The plan writes itself.</h2><p className="lead">Chart in FDI, build the plan tooth by tooth and turn what the patient accepts into an invoice.</p></div><ChartDemo /></div></section>
      <section className={tone('ink') + ' den-x'}><div className="wrap"><div className="den-h"><h2 className="h2">Let them see the problem.</h2><p className="lead">The 3D mouth opens from your tooth chart and explains 12 treatments step by step, in words a patient understands.</p></div><Explain /></div></section>
      <section className={tone('night') + ' band'}><div className="wrap side"><div className="side-t"><h2 className="h2">Call out the pockets.</h2><p className="lead">Say the readings in English and the perio chart fills in while your gloves stay on. Add bone loss and risk factors, and CruDoc suggests the stage and grade from the 2017 classification, with the reasons.</p></div><div className="side-v"><Perio /></div></div></section>
      <Side flip title="See how far the nerve is." text="Open a CBCT beside the patient’s record, trace the canal and place an implant. The distance turns green, amber or red as you plan." note="A simplified diagram. The CBCT viewer runs on computers and tablets, and supports your planning. It is not a surgical guide." cls={'panel ' + tint('ink')}><ImplantPlan /></Side>
      <section className="wrap"><div className={'panel p-lab ' + tint('ink')}><div className="panel-h"><h2 className="h2">Where is that crown?</h2><p className="lead">Follow each case from scan to fitted, with material, shade and due date. The lab prescription goes out on WhatsApp.</p></div><Lab /></div></section>
      <Also title="The rest of your dental day" items={[
        ['A second read on X-rays', 'When you ask, AI points out what it sees on a 2D X-ray. You accept, edit or reject each finding. It is off until you turn it on.', 'spark', 'blue'],
        ['X-rays in one worklist', 'Open DICOM files, pictures and patient CDs. Each study waits until its report is signed.', 'folder', 'amber'],
        ['Consent, signed on screen', 'Extractions, implants, child care and general treatment, with the risks listed.', 'file', 'green'],
        ['Go back to any visit', 'See how the mouth looked then, and what has changed since.', 'clock', 'violet'],
        ['Milk teeth too', 'Child charts, individual tooth surfaces, and FDI or Universal numbers.', 'tooth', 'cyan'],
        ['Root canals, canal by canal', 'Working lengths and progress stay on the record between visits.', 'scan', 'coral'],
        ['Referrals that report back', 'Sent, accepted, patient seen, completed. Specialists and labs included.', 'people', 'blue'],
        ['Recalls and sterilisation', 'Who is due for a check-up, and a log of every cycle.', 'bell', 'violet'],
      ]} />
      <With slugs={['ai-receptionist', 'billing', 'inventory']} />
      <Closing />
    </div>
  )
}

const EX = [['knee-bodyweight-squat', 'Squat'], ['core-bird-dog', 'Bird dog'], ['shoulder-pendulum', 'Pendulum'], ['lb-cat-camel', 'Cat camel'], ['hip-clamshell', 'Clamshell'], ['neck-chin-tuck', 'Chin tuck'], ['back-open-book', 'Open book'], ['lb-bridge', 'Bridge'], ['shoulder-wall-slide', 'Wall slide'], ['core-dead-bug', 'Dead bug'], ['ankle-calf-raise', 'Calf raise'], ['hip-flexor-stretch', 'Hip flexor']]
const TR = [['tens', 'TENS'], ['us', 'Ultrasound'], ['cupping', 'Cupping'], ['tape', 'Taping'], ['traclum', 'Traction'], ['cpm', 'Knee machine']]
const KIT = [['knee-static-bike', 'Exercise bike', 413, 665], ['gait-parallel-bars', 'Parallel bars', 859, 775], ['ball-seated-pelvic-tilt', 'Exercise ball', 376, 615], ['shoulder-overhead-pulley', 'Pulley', 314, 855]]
const Exercises = ({ items, cls = '' }) => <ul className={'exs ' + cls}>{items.map(([s, t]) => <li key={s}><img src={`/media/ex/${s}.webp`} width="528" height="528" alt="" loading="lazy" /><span>{t}</span></li>)}</ul>

export function Physio() {
  return (
    <>
      <section className={'phero ' + tone('ink')}><div className="wrap">
        <div className="phero-t"><h1 className="h1">Show them where it hurts.</h1><p className="lead">A 3D body on every patient’s page. Turn it, look beneath the surface, and mark the muscle, joint or nerve that needs work.</p><div className="cta"><a className="btn" href="/start">Get started</a></div></div>
        <div className="phero-b"><Frames dir="body" count={36} w={410} h={855} mode="drag" eager alt="A 3D model of the muscles of the body" /><span className="hint"><Icon n="drag" />Drag to turn</span></div>
        <Credit />
      </div></section>
      <Side title="Over 180 exercises. Every one moves." text="Patients see how the movement is done and which muscles do the work. Pick from the library, set the sets and reps, and send the plan." cls={'panel p-squat ' + tint('ink')}><Frames dir="squat" count={24} still={12} w={399} h={799} mode="scroll" alt="A 3D body performing a squat as the page scrolls" /></Side>
      <div className={'wallband ' + tone('ink')}><div className="wrap"><h2 className="h3 mb-s">A few from the library</h2><Exercises items={EX} /></div>
      <section className="wrap kit"><h2 className="h2">They see the equipment too.</h2><p className="lead">Patients see how to hold it, where to stand and how it should move. When an exercise needs something, it says so.</p>
        <ul>{KIT.map(([s, t, w, h]) => <li key={s} style={{ flexGrow: w }}><img src={`/media/kit/${s}.webp`} width={w} height={h} alt="" loading="lazy" /><span>{t}</span></li>)}</ul>
        <p className="kit-m">Also resistance bands, dumbbells, kettlebells, ankle weights, foam rollers, wobble boards, steps, cones, walking frames and crutches.</p></section>
      <Side flip title="See inside a treatment." text="29 treatments shown on the body in four steps, with a cut through the layers beneath. Plain words for the patient, clinical words for you."><Exercises items={TR} cls="six" /></Side><div className="wrap crd"><Credit /></div></div>
      <section className={tone('fog') + ' band'}><div className="wrap side"><div className="side-t"><h2 className="h2">Bill the package once.</h2><p className="lead">Tick off each session in a tap. CruDoc tells you when a package is about to end, and when someone stops coming with sessions left.</p></div><div className="side-v"><Sessions /></div></div></section>
      <Side title="Their plan, on their phone." text="Send a private link by WhatsApp or email. The page shows the exercises and treatments from the session, with no surname, phone number or findings on it. You can turn it off at any time." cls={'panel p-link ' + tint('ink')}><PatientLink /></Side>
      <Also title="From first assessment to last session" items={[
        ['An assessment in order', 'Health check, range and strength, neuro screen, special tests, then your opinion.', 'tasks', 'blue'],
        ['60 special tests', 'How to do each one, what a positive means, and a result for each side.', 'check', 'green'],
        ['A full neuro screen', 'Power, sensation and reflexes by spinal level.', 'spark', 'violet'],
        ['Progress you can show', 'Pain, daily function, Timed Up and Go and the Six Minute Walk Test, tracked over time.', 'clock', 'coral'],
        ['Posture and movement photos', 'Eight guided views, with a before and after you can export.', 'scan', 'amber'],
        ['30 rehab protocols', 'Start from one, or save your own as a template.', 'file', 'cyan'],
        ['A scribe that knows physio', 'Pain, range, strength and special tests each land in the right field.', 'mic', 'coral'],
        ['Home visits', 'Stops on a map, in order, with travel time between them.', 'pin', 'green'],
      ]} />
      <With slugs={['scribe', 'whatsapp', 'appointments']} />
      <Closing />
    </>
  )
}

export function Homeo() {
  return (
    <div className={tone('fog')}>
      <Top title="The whole case, on one page." lead="Case, totality, repertorization, remedy, dose plan and dispensing, one after the other on the patient’s own page."><div className="wide"><Repertory /></div></Top>
      <Side title="Give every symptom its weight." text="Mark a rubric normal, important or characteristic and watch the remedies change places. If you like, AI suggests rubrics from the case sheet, each with the patient’s words that led to it. You choose which ones fit."><Weigh /></Side>
      <section className="wrap"><div className={'panel p-dose ' + tint('ink')}><div className="panel-h"><h2 className="h2">Plan the dose. Remember the review.</h2><p className="lead">Choose the potency and how to take it. The slip is ready to share. The review comes back to you on the day, and with recalls on, the patient is reminded too.</p></div><Dose /></div></section>
      <div className={tone('fog')}><Side flip title="Two remedies, side by side." text="A quick-reference materia medica of 250 remedies, searchable by name or keynote. When two are close, compare them." note="A quick reference. Check your own materia medica for the full picture."><Compare /></Side></div>
      <Also title="Everything around the remedy" items={[
        ['Remedy stock', 'What you dispense comes off the shelf count, by remedy, potency and form.', 'box', 'green'],
        ['Skin, visit by visit', 'Photograph the same spot each time and see earlier beside later.', 'scan', 'amber'],
        ['A scribe for long cases', 'It drafts the case sheet, fills only the empty fields and never overwrites your words.', 'mic', 'coral'],
        ['12 tissue salts', 'Search them by number, name or what they are for.', 'search', 'cyan'],
        ['Potencies in a tap', '6C to 50M, LM1 to LM6, or type any other.', 'plus', 'blue'],
        ['Reviews remembered', 'Set the date in the dose plan. With recalls on, the patient is reminded too.', 'bell', 'violet'],
      ]} />
      <With slugs={['scribe', 'reminders', 'inventory']} />
      <Closing />
    </div>
  )
}
