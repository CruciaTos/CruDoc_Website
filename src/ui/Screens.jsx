import Icon from './Icon.jsx'

// The CruDoc dashboard rebuilt in HTML from the product's own design, with sample patients. Sized in em so it scales as one piece.
export const CLINIC = {
  dental: {
    label: 'Dentist', tool: ['tooth', 'Charting'],
    next: { i: 'KI', name: 'Kavya Iyer', meta: '29 y · Female · Returning · Last visit 14 Aug', reason: 'Root canal, tooth 36. Second visit.', alert: 'Allergic to penicillin', chips: [['Tooth', '36'], ['X-ray', '14 Aug'], ['Plan', '2 of 4 done']] },
    rows: [['11:30', 'VS', 'Vikram Singh', '45 M', 'Crown fitting', 'In consultation'], ['11:50', 'KI', 'Kavya Iyer', '29 F', 'Root canal', 'Waiting · 8 min'], ['12:10', 'MA', 'Mohammed Ansari', '38 M', 'Scaling', 'Booked'], ['12:30', 'LR', 'Lakshmi Reddy', '67 F', 'Denture check', 'Booked']],
    todo: [['box', 'Crown is back', 'Vikram Singh · zirconia, A2', 'View'], ['phone', '2 recalls due', 'Rahul Verma, Neha Das', 'Call'], ['rupee', 'Plan awaiting a yes', 'Sunita Joshi · ₹18,000', 'Open']],
  },
  physiotherapy: {
    label: 'Physiotherapist', tool: ['body', 'Physio'],
    next: { i: 'RM', name: 'Rohan Mehta', meta: '34 y · Male · Returning · Session 6 of 10', reason: 'Right knee, after ACL repair. Week 7.', alert: null, chips: [['Pain', '3 / 10'], ['Knee bend', '118°'], ['Sessions left', '4']] },
    rows: [['11:30', 'AP', 'Arjun Patil', '52 M', 'Frozen shoulder', 'In consultation'], ['11:50', 'RM', 'Rohan Mehta', '34 M', 'Knee rehab', 'Waiting · 8 min'], ['12:10', 'SK', 'Sneha Kulkarni', '41 F', 'Low back pain', 'Booked'], ['12:30', 'AG', 'Anil Gupta', '56 M', 'Neck pain', 'Booked']],
    todo: [['clock', 'Package ending', 'Fatima Shaikh · 6 days left', 'Tell her'], ['phone', '2 patients went quiet', 'Rahul Verma, Neha Das', 'Call'], ['calendar', 'A free slot at 5 pm', 'Three patients could take it', 'Fill']],
  },
  homeopathy: {
    label: 'Homeopath', tool: ['leaf', 'Remedies'],
    next: { i: 'SJ', name: 'Sunita Joshi', meta: '46 y · Female · Follow-up · Last visit 21 Aug', reason: 'Migraine, third follow-up. Fewer attacks.', alert: null, chips: [['Last remedy', 'Nat-m 200C'], ['Thermal', 'Hot'], ['Review', 'Today']] },
    rows: [['11:30', 'PN', 'Priya Nair', '31 F', 'Allergic rhinitis', 'In consultation'], ['11:50', 'SJ', 'Sunita Joshi', '46 F', 'Migraine follow-up', 'Waiting · 8 min'], ['12:10', 'AP', 'Arjun Patil', '9 M', 'New case', 'Booked'], ['12:30', 'FK', 'Farah Khan', '34 F', 'Eczema, review', 'Booked']],
    todo: [['box', 'Pulsatilla 30C is low', 'About 4 days left', 'Reorder'], ['phone', '2 reviews due', 'Rahul Verma, Neha Das', 'Call'], ['leaf', 'Wait and watch ends', 'Anil Gupta · day 21', 'Open']],
  },
}
const tone = (s) => (s.startsWith('In') ? 'now' : s.startsWith('Wait') ? 'wait' : '')
export const Mark = () => <span className="mark" aria-hidden="true"><Icon n="plus" s={0.72} w={3} /></span>

export function Dashboard({ sp }) {
  const c = CLINIC[sp]
  const nav = [['Today'], ['grid', 'Dashboard', 1], ['calendar', 'Schedule', 0, '2 waiting'], ['tasks', 'Tasks'], ['Patients'], ['people', 'Patients'], [c.tool[0], c.tool[1]], ['mic', 'Scribe'], ['folder', 'Files'], ['Clinic'], ['box', 'Inventory'], ['rupee', 'Revenue'], ['megaphone', 'Campaigns']]
  const bars = [62, 55, 84, 4, 78, 78, 68]
  return (
    <div className="u dash" role="img" aria-label={`The CruDoc dashboard for a ${c.label.toLowerCase()}, with the next patient, today’s schedule and the day’s collections. Sample data.`}>
      <div className="d-side" aria-hidden="true">
        <div className="d-logo"><Mark />CruDoc</div>
        <div className="u-card d-clinic"><b>S</b><span><strong>Sanjeevani Clinic</strong><small>{c.label}</small></span></div>
        {nav.map((n) => (n.length === 1 ? <p key={'h-' + n[0]}>{n[0]}</p> : <div key={n[1]} className={'d-n' + (n[2] ? ' on' : '')}><Icon n={n[0]} />{n[1]}{n[3] && <em><i />{n[3]}</em>}</div>))}
        <div className="d-me"><span className="av">AD</span><span><strong>Dr. Ananya Deshpande</strong><small>Account & settings</small></span></div>
      </div>
      <div className="d-main" aria-hidden="true">
        <div className="d-head">
          <div><small>Wednesday, 23 September</small><h4>Good morning, Dr. Deshpande</h4></div>
          <div className="u-row"><span className="u-card d-search"><Icon n="search" />Search patients or ask Curo<kbd>Ctrl K</kbd></span><span className="u-btn"><Icon n="plus" />New visit</span></div>
        </div>
        <div className="u-card d-stats">
          <div className="u-row"><svg className="ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" /><circle cx="20" cy="20" r="16" pathLength="100" strokeDasharray="39 100" /></svg><span><small>Seen today</small><b>5 <i>of 13</i></b></span></div>
          <div><small>Waiting now</small><b>2</b><em className="amber">Average wait 9 min</em></div>
          <div><small>Follow-ups due</small><b>7</b><em>This week</em></div>
          <div><small>Collected today</small><b>₹3,400</b><em className="up">₹600 more than last Wednesday</em></div>
        </div>
        <div className="d-cols">
          <div>
            <div className="d-next" key={sp}>
              <div className="u-row between"><span><b>Up next</b> · Token 7</span><span className="pill"><Icon n="clock" s={1.1} />Waiting 8 min</span></div>
              <div className="u-row d-who"><span className="av">{c.next.i}</span><span><strong>{c.next.name}</strong><small>{c.next.meta}</small></span></div>
              <small>Reason for visit</small><p>{c.next.reason}</p>
              <div className="u-row d-chips">{c.next.alert ? <span className="alert">{c.next.alert}</span> : <span>No known allergies</span>}{c.next.chips.map(([a, b]) => <span key={a}>{a} <b>{b}</b></span>)}</div>
              <div className="u-row"><span className="u-btn white">Start consultation</span><span className="u-btn glass">View history</span></div>
            </div>
            <div className="u-card d-sched">
              <div className="u-row between"><span><h5>Today’s schedule</h5><small>13 appointments · 9:30 AM to 6:10 PM</small></span><span className="seg"><b>All</b><i>Waiting 2</i><i>Done 5</i></span></div>
              {c.rows.map((r) => <div className={'d-r ' + tone(r[5])} key={r[2]}><b>{r[0]}</b><i /><span className="av">{r[1]}</span><span><strong>{r[2]} <i>{r[3]}</i></strong><small>{r[4]}</small></span><em>{r[5]}</em></div>)}
            </div>
          </div>
          <div>
            <div className="u-card d-todo">
              <h5>Suggestions</h5>
              {c.todo.map((t) => <div className="u-row" key={t[1]}><span className="tile"><Icon n={t[0]} /></span><span><strong>{t[1]}</strong><small>{t[2]}</small></span><em>{t[3]}</em></div>)}
            </div>
            <div className="u-card d-coll"><div className="u-row between"><h5>Collections</h5><small>Last 7 days</small></div><b>₹21,300</b><small>UPI ₹13,100 · Cash ₹8,200</small><div className="bars">{bars.map((h, i) => <span key={i}><i style={{ height: h + '%' }} />{['Th', 'Fr', 'Sa', 'Su', 'Mo', 'Tu', 'We'][i]}</span>)}</div></div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function PhoneHome({ sp }) {
  const c = CLINIC[sp]
  const acts = [['people', 'Check in'], ['scan', 'Scan'], ['calendar', 'Book visit'], ['plus', 'New patient'], ['rupee', 'Payment'], ['file', 'Invoice'], ['mic', 'Dictate'], ['box', 'Medicine']]
  return (
    <div className="u phone" role="img" aria-label={`CruDoc on a phone for a ${c.label.toLowerCase()}: today’s numbers, quick actions and the next patient. Sample data.`}>
      <div className="p-scr" aria-hidden="true">
        <div className="p-isl" />
        <p className="p-hi">Good morning, <b>Dr. Deshpande</b></p>
        <div className="u-card p-stat"><div><small>Seen today</small><b>5<i>/13</i></b><small>8 still to see</small></div><dl><dt>Waiting</dt><dd>2</dd><dt>Booked</dt><dd>13</dd><dt>Collected</dt><dd>₹3,400</dd></dl></div>
        <div className="p-acts">{acts.map(([i, t]) => <span key={t}><i><Icon n={i} s={1.6} /></i>{t}</span>)}</div>
        <div className="u-card p-next" key={sp}><small>Up next · Waiting 8 min</small><div className="u-row"><span className="av">{c.next.i}</span><span><strong>{c.next.name}</strong><small>{c.next.reason}</small></span></div></div>
        <div className="p-bar"><span className="on"><Icon n="grid" /></span><span><Icon n="calendar" /></span><span><Icon n="people" /></span><span><Icon n="tasks" /></span></div>
      </div>
    </div>
  )
}
