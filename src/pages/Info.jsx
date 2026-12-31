import { useEffect, useState } from 'react'
import { GUARD, SECURITY, SITE, SPECIALITIES, mailLink, waLink } from '../content/site.js'
import { Closing, Go, Tiles } from '../ui/Bits.jsx'
import { Team } from '../ui/Demos.jsx'
import { tint, tone } from '../ui/tone.js'

export function Security() {
  return (
    <>
      <section className={tone('ink')}><div className="wrap top"><h1 className="h1">Your patients trust you. We protect that.</h1><p className="lead">What CruDoc does to look after patient data, in plain words.</p></div><div className="wrap opens"><Tiles items={SECURITY} apps={GUARD} /></div></section>
      <section className={tone('fog')}><div className="sec wrap side"><div className="side-t"><h2 className="h2">Each role sees its own part.</h2><p className="lead">Reception runs the day without opening a clinical record. Your accountant sees the money and not the medicine.</p></div><div className="side-v"><Team /></div></div></section>
      <section className="sec wrap two"><h2 className="h2">Read the details</h2><div><p className="lead">Our privacy policy lists what is collected, why, and which services process it.</p><div className="cta gapt-s"><a className="btn line" href={SITE.privacy} target="_blank" rel="noreferrer">Privacy policy</a><a className="btn line" href={SITE.terms} target="_blank" rel="noreferrer">Terms</a></div><p className="sub gapt-s">Found something that worries you? Write to <a className="ul" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p></div></section>
      <Closing />
    </>
  )
}

export function Start() {
  const [sp, setSp] = useState('Dental')
  const [sent, setSent] = useState('')
  const [err, setErr] = useState({})
  const [live, setLive] = useState(false) // the form needs JavaScript, so it stays off until the page is ready
  useEffect(() => setLive(true), [])
  const submit = (e) => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    const bad = {}
    if (!f.name.trim()) bad.name = 'Please add your name.'
    if (f.phone.replace(/\D/g, '').length < 10) bad.phone = 'Please add a 10-digit phone number.'
    setErr(bad)
    const first = Object.keys(bad)[0]
    if (first) { e.currentTarget.elements[first].focus(); return }
    const by = e.nativeEvent.submitter?.value === 'email' ? 'email' : 'WhatsApp'
    const row = (label, v) => (v.trim() ? [`${label}: ${v.trim()}`] : [])
    const text = ['Hello, I would like to get started with CruDoc.', '', ...row('Name', f.name), ...row('Phone', f.phone), ...row('Clinic', f.clinic), ...row('Speciality', sp), ...row('City', f.city)].join('\n')
    if (by === 'email') location.href = mailLink('Getting started with CruDoc', text)
    else window.open(waLink(text), '_blank', 'noopener')
    setSent(by)
  }
  const Field = (name, label, props) => (
    <label className="field"><span>{label}</span><input name={name} aria-invalid={!!err[name]} aria-describedby={err[name] ? 'e-' + name : undefined} {...props} />{err[name] && <em id={'e-' + name}>{err[name]}</em>}</label>
  )
  return (
    <section className={tone('ink')}><div className="wrap start">
      <div><h1 className="h1">Let’s get you started.</h1><p className="lead">Tell us about your clinic. We’ll show you CruDoc with your speciality’s tools, talk through the price and help you move in.</p>
        <dl className="reach"><div><dt>WhatsApp or call</dt><dd><a href={'tel:' + SITE.phone.replace(/\s/g, '')}>{SITE.phone}</a></dd></div><div><dt>Email</dt><dd><a href={'mailto:' + SITE.email}>{SITE.email}</a></dd></div></dl></div>
      <form className={'form ' + tint('paper')} onSubmit={submit} noValidate>
        <fieldset><legend>Your speciality</legend><div className="switch">{[...SPECIALITIES.map((s) => s.name), 'Other'].map((s) => <button key={s} type="button" aria-pressed={sp === s} onClick={() => setSp(s)}>{s}</button>)}</div></fieldset>
        {Field('name', 'Your name', { autoComplete: 'name', required: true })}
        {Field('phone', 'Phone', { type: 'tel', inputMode: 'tel', autoComplete: 'tel', required: true })}
        <div className="f2">{Field('clinic', 'Clinic name (optional)', { autoComplete: 'organization' })}{Field('city', 'City (optional)', { autoComplete: 'address-level2' })}</div>
        <div className="cta"><button className="btn" type="submit" value="whatsapp" disabled={!live}>Continue on WhatsApp</button><button className="btn line" type="submit" value="email" disabled={!live}>Email instead</button></div>
        <noscript><p className="sub fine">This form needs JavaScript. You can also write to us at {SITE.email} or on WhatsApp at {SITE.phone}.</p></noscript>
        <p className="sub fine" role="status">{sent ? `Your message is ready in ${sent === 'email' ? 'your email app' : 'WhatsApp'}. Press send there and we’ll reply. If nothing opened, write to ${SITE.email}.` : 'This opens WhatsApp or your email with these details filled in. Nothing is sent until you press send.'}</p>
      </form>
    </div></section>
  )
}

export function Credits() {
  return (
    <>
      <section className={tone('fog')}><div className="wrap top"><h1 className="h1">Credits</h1><p className="lead">The open work this website is built with.</p></div></section>
      <section className="sec wrap"><dl className="rows one">
        <div><dt>3D anatomy</dt><dd>The body, exercise and treatment images are rendered from the 3D models of <a className="ul" href="https://www.z-anatomy.com" target="_blank" rel="noreferrer">Z-Anatomy</a> and <a className="ul" href="https://lifesciencedb.jp/bp3d/" target="_blank" rel="noreferrer">BodyParts3D</a>, © The Database Center for Life Science, licensed under <a className="ul" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>. We changed the pose, colours, lighting and background. These images are shared under the same licence, and so are the lighter copies of the model that draw the <a className="ul" href="/media/body3d/body.bin.gz" download>turning body</a> and the <a className="ul" href="/media/body3d/squat.bin.gz" download>squat</a>. The grey figure’s head is from Blender Studio’s human base meshes (CC0).</dd></div>
        <div><dt>Typeface</dt><dd>Geist, © The Geist Project Authors, SIL Open Font License 1.1.</dd></div>
        <div><dt>Teeth and diagrams</dt><dd>The tooth chart uses the 3D tooth picture from the CruDoc app. The implant diagram was drawn for this website. The 3D mouth and treatment pictures use our own tooth shapes, so the teeth in the app look slightly different. All of them are simplified and are not for clinical use.</dd></div>
        <div><dt>Names and numbers</dt><dd>Every patient, clinic, doctor, phone call and amount shown in the app screens is invented.</dd></div>
        <div><dt>Trademarks</dt><dd>WhatsApp, Android, iPhone, Windows and other names belong to their owners, who are not connected with this website.</dd></div>
      </dl></section>
    </>
  )
}

export function Missing() {
  return <section className={tone('ink')}><div className="wrap top missing"><h1 className="h1">This page isn’t here.</h1><p className="lead">It may have moved. These will get you back on track.</p><div className="cta"><a className="btn" href="/">Go to the homepage</a><Go to="/features">All features</Go></div></div></section>
}
