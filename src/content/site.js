export const SITE = {
  email: 'info@svayatta.in',
  phone: '+91 93215 59182',
  whatsapp: '919321559182',
  privacy: 'https://svayatta.in/crudoc/privacy',
  terms: 'https://svayatta.in/crudoc/terms',
  deletion: 'https://svayatta.in/crudoc/data-deletion',
  company: 'Svayatta Intelligence Private Limited',
  address: '77 Boridkar House, Pandurang Bhoir Road, Opp. Keni Arts, Dahisar West, Mumbai 400068',
}
export const waLink = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`
export const mailLink = (subject, body) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const SPECIALITIES = [
  { slug: 'dental', name: 'Dental', line: 'Charting, plans, imaging and a mouth patients can understand.' },
  { slug: 'physiotherapy', name: 'Physiotherapy', line: 'A 3D body to chart on, and over 180 exercises that move.' },
  { slug: 'homeopathy', name: 'Homeopathy', line: 'From case taking to remedy, on one page.' },
]

export const FAQ = [
  ['Is CruDoc available now?', 'Yes. Tell us about your clinic and our team will help you set it up.'],
  ['Which clinics is it made for?', 'Dental, physiotherapy and homeopathy clinics, each with its own clinical tools. It works for a single doctor and for a clinic with a full team.'],
  ['What does it cost?', 'It depends on what your clinic uses. We’ll show you the price and exactly what it includes before you pay for anything.'],
  ['Can I bring my existing patients?', 'Yes. Patients and past visits can come in from a spreadsheet, with a check for duplicates. Paper records can be scanned.'],
  ['Does it work without internet?', 'On phones and Windows, yes. Your records are on the device, and everything syncs when you are back online. AI features need a connection.'],
  ['Which devices does it run on?', 'Android, iPhone and iPad, Windows and the web. Some tools need a particular device: the CBCT viewer, for example, needs a computer or tablet.'],
  ['Who owns the records?', 'Your clinic does. You can export them, and ask us to delete them.'],
  ['Will my team need training?', 'CruDoc is made to be simple from the first screen. There’s a one-minute tour, and you can ask Curo how to do something at any time.'],
]

// The icon and colour for each item in SECURITY, in the same order.
export const GUARD = [['folder', 'blue'], ['pin', 'coral'], ['lock', 'green'], ['phone', 'cyan'], ['grid', 'violet'], ['people', 'violet'], ['clock', 'amber'], ['check', 'green'], ['spark', 'blue'], ['mic', 'coral']]
export const SECURITY = [
  ['Your clinic owns its records', 'We process them to run CruDoc for you. We don’t sell them, and we don’t show advertising.'],
  ['Hosted in India', 'CruDoc’s database, file storage and server functions are hosted in India. Some services you choose to use, such as AI, maps and messaging, may process data elsewhere.'],
  ['Encrypted on the way and at rest', 'Data is encrypted as it travels and in our cloud storage. Sensitive patient fields are encrypted once more before they are stored.'],
  ['Encrypted on your phone', 'On Android and iPhone, the records on the device are encrypted. On Windows, use a device password and disk encryption.'],
  ['Each clinic kept apart', 'No clinic can see another’s patients unless you refer one to them. This is enforced on our servers, not only hidden on the screen.'],
  ['Roles that mean something', 'You decide who sees what. When someone leaves, their access ends at once.'],
  ['You can see who looked', 'An activity log shows who opened a patient’s record or downloaded a file. It can’t be edited in the app.'],
  ['AI waits for you', 'Money, messages and prescriptions stop for your approval. Everyday changes can be undone. AI has no tool to permanently delete a record.'],
  ['AI is your choice', 'Cloud AI is off until you allow it, and tells you who will receive the data. You can turn it off again at any time.'],
  ['Consent before recording', 'The scribe asks for the patient’s consent before it listens.'],
]

// Page titles and descriptions for search and sharing. Feature pages take theirs from features.js.
export const META = {
  '/': ['CruDoc | The calm behind a busy clinic', 'Clinic software for dental, physiotherapy and homeopathy clinics in India. CruDoc answers the phone, drafts your notes and keeps every patient, payment and follow-up in one place.'],
  '/features': ['Everything in CruDoc', 'Appointments, AI receptionist, scribe, WhatsApp, billing, inventory and more, in one place for your clinic.'],
  '/security': ['Security and patient data | CruDoc', 'How CruDoc looks after patient records: hosting in India, encryption, roles, an activity log and AI that waits for your approval.'],
  '/start': ['Get started with CruDoc', 'Tell us about your clinic and our team will help you set up CruDoc.'],
  '/credits': ['Credits | CruDoc', 'Licences and credits for the open work used on this website.'],
  '/for/dental': ['CruDoc for dental clinics', 'FDI tooth charting, treatment plans, perio by voice, CBCT and DICOM viewing, lab cases and invoices for dental clinics.'],
  '/for/physiotherapy': ['CruDoc for physiotherapy clinics', 'A 3D body to chart on, over 180 moving exercises, home programmes, session packages and progress reports for physiotherapists.'],
  '/for/homeopathy': ['CruDoc for homeopathy clinics', 'Case taking, totality, repertorization, a 250-remedy materia medica, dose plans and remedy stock for homeopaths.'],
}
