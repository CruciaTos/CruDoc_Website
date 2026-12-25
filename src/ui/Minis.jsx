import Icon from './Icon.jsx'
import { Chart } from './Teeth.jsx'

// A small still of the real screen for each feature. Decorative: the tile it sits in carries the words. Sample data.
const Line = ({ i, t, s, end, c = '' }) => <div className="mi-l"><span className={'mi-i ' + c}><Icon n={i} s={1.35} w={1.9} /></span><span><b>{t}</b><small>{s}</small></span>{end && <em>{end}</em>}</div>
const Bar = ({ t, w, c, d }) => <div className="mi-b"><p><b>{t}</b><em className={'c-' + c}>{d}</em></p><i><i className={'h-' + c} style={{ width: w + '%' }} /></i></div>
const grade = [[3, 2, 3, 2], [3, 3, 2, 2], [1, 1, 1, 0], [3, 2, 3, 2], [3, 2, 0, 0]]
const S = {
  'ai-receptionist': <><div className="mi-c"><Line i="phone" c="h-green" t="Incoming call" s="AI receptionist · 8:40 AM" /></div><p className="mi-q">Is 11:30 free today?</p><p className="mi-q a">It is. Shall I book it?</p></>,
  appointments: <div className="mi-c mi-w">{[['Priya Nair', 'h-blue', 1], ['Fatima Shaikh', 'h-cyan', 2], ['Rahul Verma', 'h-blue', 1], ['Neha Das', 'h-coral', 2], ['Arjun Patil', 'h-cyan', 1], ['Rohan Mehta', 'h-cyan', 1]].map(([t, c, n]) => <span key={t} className={c} style={{ gridRow: 'span ' + n }}>{t}</span>)}</div>,
  reminders: <div className="mi-c"><Line i="bell" c="h-violet" t="Ritu Malhotra" s="Tomorrow, 10:00" end="Read" /><Line i="bell" c="h-violet" t="Suresh Pawar" s="Tomorrow, 10:30" end="Delivered" /><Line i="bell" c="h-violet" t="Imran Qureshi" s="Tomorrow, 11:50" end="Delivered" /></div>,
  whatsapp: <div className="mi-wa"><p>Your follow-up is due on Monday. What time suits you?</p><p className="me">5:30 PM</p><p>You’re booked for Monday at 5:30 PM.</p></div>,
  scribe: <div className="mi-c"><p className="mi-r">AI draft<span>{[5, 9, 14, 8, 16, 11, 6, 13, 17, 9, 12, 6, 10, 15, 7].map((h, i) => <i key={i} style={{ height: h / 11 + 'em' }} />)}</span></p><dl><dt>Complaint</dt><dd>Right knee pain for two weeks</dd><dt>Examination</dt><dd>Mild swelling. Bends to 118°</dd></dl></div>,
  voice: <div className="mi-v"><p><Icon n="mic" s={1.3} />“Book Riya tomorrow at five”</p><b>Book Riya Sen for 5:00 PM tomorrow?</b><span><i>Yes</i><i>No</i></span></div>,
  scan: <div className="paper"><span className="corners"><i /><i /><i /><i /></span><p>रुग्ण: सुनीता जोशी</p><p>डोकेदुखी, ३ दिवस</p><p>उन्हात जास्त त्रास</p><p>BP 124/80</p></div>,
  billing: <div className="mi-c mi-p"><span className="mi-i h-green"><Icon n="check" s={1.7} w={2.6} /></span><strong>₹1,400</strong><small>Received by UPI</small><p><span>Consultation</span><b>₹600</b></p><p><span>Follow-up</span><b>₹800</b></p></div>,
  insights: <div className="mi-c"><Line i="clock" c="h-amber" t="A free slot at 5 pm" s="Three could come sooner" /><Line i="rupee" c="h-coral" t="₹1,400 unpaid" s="For 34 days" /><Line i="box" c="h-green" t="Package ends in 6 days" s="3 sessions left" /></div>,
  inventory: <div className="mi-c"><Bar t="Nitrile gloves, M" w={78} c="green" d="26 days" /><Bar t="Lignocaine 2%" w={46} c="amber" d="14 days" /><Bar t="Composite A2" w={14} c="coral" d="Low, 4 days" /></div>,
  team: <div className="mi-c"><Line i="people" c="h-blue" t="Doctor" s="Records and prescriptions" /><Line i="calendar" c="h-cyan" t="Receptionist" s="Schedule and payments" /><Line i="rupee" c="h-amber" t="Accountant" s="Payments and expenses" /></div>,
  dental: <div className="mi-t"><Chart marks={{ 16: 'decay', 13: 'crown', 24: 'implant', 26: 'root' }} label="" /></div>,
  physiotherapy: <img className="mi-m" src="/media/body/00.webp" width="410" height="855" alt="" loading="lazy" />,
  homeopathy: <div className="mi-c mi-g">{grade.flat().map((g, i) => <i key={i} className={'g' + g}>{g || '·'}</i>)}</div>,
}
export default function Mini({ n }) { return <div className={'u mini mi-' + n} aria-hidden="true">{S[n]}</div> }
