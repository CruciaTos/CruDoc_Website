// Every line here was checked against the CruDoc product code or confirmed by the owner (see WEBSITE_PLAN.md).
// Keep it that way: if a feature changes in the app, change it here.
export const GROUPS = [
  { name: 'Front desk', slugs: ['ai-receptionist', 'appointments', 'reminders', 'whatsapp'] },
  { name: 'Consulting room', slugs: ['scribe', 'voice', 'scan'] },
  { name: 'Back office', slugs: ['billing', 'insights', 'inventory', 'team'] },
]

export const FEATURES = {
  'ai-receptionist': {
    name: 'AI receptionist',
    line: 'Answers the phone, day or night.',
    title: 'It picks up. Always.',
    lead: 'When you can’t reach the phone, the AI receptionist does. It checks your real free slots, reads the time back to the caller and books the visit.',
    talk: {
      title: 'Patients can just talk.',
      text: 'Eleven Indian languages and English, or a few in one sentence. Nobody has to press a number to choose one. The receptionist understands, and books the visit.',
      say: [
        ['Kal subah ka appointment milega?', 'Offers tomorrow morning’s free slots'],
        ['Mala udya evening la yaycha aahe', 'Looks for a slot tomorrow evening'],
        ['Friday ko nahi aa sakta, change kar do', 'Finds another time and moves the visit'],
      ],
    },
    steps: [
      ['Keep your clinic number', 'Forward every call, or only the ones you miss. CruDoc guides you through it for Jio, Airtel, Vi and BSNL.'],
      ['It talks to the caller', 'It offers only the slots that are actually free, then books, moves or cancels the visit.'],
      ['You see it in the app', 'Bookings appear in your schedule. If the caller wants a person, the call goes to your reception.'],
    ],
    details: [
      ['Open round the clock', 'Late evenings, Sundays and the middle of a procedure.'],
      ['Speaks their language', 'Hindi, Marathi, Gujarati, Punjabi, Bengali, Assamese, Odia, Tamil, Telugu, Kannada, Malayalam and English. If a caller switches halfway, so does the receptionist.'],
      ['Knows its limits', 'It never answers medical or fee questions. Those wait for you.'],
      ['Leaves a message for you', 'If nobody can take the call, you get a callback card with the reason.'],
    ],
    faq: [
      ['Do I need a new phone number?', 'No. Patients keep calling the number they already have. You forward calls from it to CruDoc.'],
      ['What if a caller asks for a person?', 'The call is passed to the reception number you choose. If you haven’t set one, it takes a message.'],
      ['Is it included?', 'No, it is an add-on. We’ll tell you exactly what it covers before you turn it on.'],
    ],
  },
  appointments: {
    name: 'Appointments',
    line: 'One schedule for bookings, walk-ins and the queue.',
    title: 'The whole day, on one page.',
    lead: 'Booked visits, walk-ins and home visits sit in one schedule. The front desk and the doctor always see the same thing.',
    steps: [
      ['Book it', 'From the front desk, by voice, or through the AI receptionist.'],
      ['Check them in', 'Patients join a live queue with a token and an average wait.'],
      ['Finish and call next', 'One tap closes the visit and brings in the next patient.'],
    ],
    details: [
      ['Day, week, month, agenda', 'Move between views without losing your place.'],
      ['More than one doctor', 'Each doctor has a colour. See everyone together, or filter to one.'],
      ['Home visits', 'Stops on a map, in order, with travel time between them.'],
      ['In your phone’s calendar', 'Visits appear in Google, iCloud or Outlook. Patient names stay hidden unless you show them.'],
    ],
    faq: [
      ['How do walk-ins work?', 'Add them at the desk and they join the same queue as booked patients.'],
      ['Can I tell a patient about a change?', 'Yes. Reschedule the visit and a ready WhatsApp message opens for you to send.'],
    ],
  },
  reminders: {
    name: 'Reminders',
    line: 'Sent the evening before, on their own.',
    title: 'Tomorrow’s patients already know.',
    lead: 'At six in the evening, everyone booked for tomorrow gets a reminder. Nobody at the desk has to remember to send it.',
    steps: [
      ['The visit is booked', 'By anyone, in any way. The reminder is set from that moment.'],
      ['It goes out at 6 pm', 'On WhatsApp or email, in the order you choose, with a catch-up at 8 the next morning.'],
      ['Recalls follow too', 'Turn on recalls, and a patient who is due back is asked to book again on the day.'],
    ],
    details: [
      ['No medical details', 'A reminder says when and where. It never says why.'],
      ['Easy to stop', 'A patient replies STOP, or “band”, and the messages end.'],
      ['See what was delivered', 'Sent, delivered, read or failed. If one fails, you hear about it the same evening.'],
      ['Follow-ups remembered', 'Set a review date in the note, and it comes back to you when it is due.'],
    ],
    faq: [
      ['Which number do reminders come from?', 'Your clinic’s own WhatsApp Business number, or a shared CruDoc number if you haven’t connected one.'],
      ['Can I still use WhatsApp Business on my phone?', 'Yes. Connecting your number keeps the app on your phone working as before.'],
    ],
  },
  whatsapp: {
    name: 'WhatsApp',
    line: 'Follow-ups booked in the chat they already use.',
    title: 'Where your patients already are.',
    lead: 'Reminders, prescriptions, invoices and exercise plans reach patients on WhatsApp. When a follow-up is due, they can book it right there.',
    steps: [
      ['Connect your number', 'Sign in and scan a code. Your WhatsApp Business app keeps working.'],
      ['CruDoc asks about the follow-up', 'A few days before it is due, the patient is asked what time suits them.'],
      ['They reply, it’s booked', 'They type a time or pick a free slot, and it appears in your schedule.'],
    ],
    details: [
      ['Documents in a tap', 'Send a prescription, invoice or report as a PDF from the patient’s page.'],
      ['Health campaigns', 'Tell patients about a check-up drive, and see each delivery.'],
      ['Official WhatsApp connection', 'Built on Meta’s own business platform.'],
      ['Permission first', 'Anyone can opt out with one word, and CruDoc remembers it.'],
    ],
    faq: [
      ['Do patients need to install anything?', 'No. It all happens in the WhatsApp they already have.'],
      ['Can I see whether a reminder arrived?', 'Yes. Reminders and campaigns show their delivery status, and failed campaign messages can be sent again.'],
    ],
  },
  scribe: {
    name: 'AI scribe',
    line: 'Your consultation, drafted as a note.',
    title: 'You talk. The note is waiting.',
    lead: 'With the patient’s consent, CruDoc listens to the visit and drafts a clear, structured note. You read it, correct it and add it to the record.',
    steps: [
      ['Ask, then record', 'The patient’s consent comes first, every time.'],
      ['Talk as you normally do', 'Nobody has to face a screen. The words are written down for you.'],
      ['Review and add', 'CruDoc marks anything it was unsure of. Nothing is saved until you say so.'],
    ],
    details: [
      ['Structured, not a transcript', 'Complaint, history, examination, assessment, treatment and advice, each in its place.'],
      ['Speaks your speciality', 'Range and strength for physiotherapy. The full case sheet for homeopathy.'],
      ['A head start on the prescription', 'Open a prescription and it begins with what the note already says.'],
      ['The recording is not kept', 'It is used to write the note, then deleted. Before the AI drafts the note, the patient’s name is removed from the text.'],
    ],
    faq: [
      ['Can the AI save something without me?', 'No. The note stays a draft until you review it and tap Add to record.'],
      ['Which language are the notes in?', 'Clear English.'],
      ['Does it work offline?', 'The scribe needs a connection. The rest of the patient’s record is still there without one.'],
    ],
  },
  voice: {
    name: 'Curo, by voice or text',
    line: 'Ask for it, and it’s done.',
    title: 'Just say it.',
    lead: 'Curo is the assistant inside CruDoc. Ask in your own language, or mix a few. It finds the slot, checks with you and books it.',
    talk: {
      title: 'Say it in your language.',
      text: 'Eleven Indian languages, and English. Mix them in one sentence if you like. The names on the screen stay the same, so “dashboard” is always “dashboard”.',
      say: [
        ['Dashboard dikhao', 'Hindi'],
        ['Dashboard dakhav', 'Marathi'],
        ['Dashboard batavo', 'Gujarati'],
        ['Dashboard kaattu', 'Tamil'],
        ['Dashboard dekhao', 'Bengali'],
        ['Riya ko kal five o’clock book karo', 'Hindi and English'],
      ],
    },
    steps: [
      ['Hold and talk', 'Hold the space bar on a computer, or the bottom bar on a phone. Or type.'],
      ['See what it understood', 'The screen opens and fills in as you speak. Instant response, under 0.4 seconds.'],
      ['Confirm', 'Say “confirm” or tap Yes. Changed your mind? Tap Undo.'],
    ],
    details: [
      ['Knows its way around', 'Bookings, patients, free slots, records and how-to questions.'],
      ['Waits for your OK', 'Money, messages and prescriptions always stop for your approval.'],
      ['Respects roles', 'Curo can only do what the person asking is allowed to do.'],
      ['Names stay private', 'Curo’s AI model works with markers in place of patient names, phones and ID numbers.'],
    ],
    faq: [
      ['Which languages does Curo understand?', 'Hindi, Marathi, Gujarati, Punjabi, Bengali, Assamese, Odia, Tamil, Telugu, Kannada, Malayalam and English. On their own, or mixed in one sentence.'],
      ['Can I type instead?', 'Yes. Curo understands the same requests typed into the chat. Everyday changes happen straight away with an Undo. Money, messages and prescriptions wait for your OK.'],
      ['Where does voice work?', 'On Android, iPhone and Windows.'],
      ['Can I turn it off?', 'Yes. Cloud AI is off until you allow it, and you can turn it off again in Settings.'],
    ],
  },
  scan: {
    name: 'Scan',
    line: 'Paper in. Records out.',
    title: 'Paper in. Records out.',
    lead: 'Point the camera at a handwritten note, a lab report or a supplier’s bill. CruDoc reads it, and you check it before it’s saved.',
    steps: [
      ['Hold it steady', 'The camera finds the page, captures it and straightens it.'],
      ['CruDoc reads it', 'English, Hindi and Marathi, printed or by hand.'],
      ['Check and file', 'It suggests whose page it is. You confirm, and it goes where it belongs.'],
    ],
    details: [
      ['Old notes, readable', 'Handwriting becomes clean text beside the original page.'],
      ['Lab reports, sorted', 'Filed with the patient, with high and low results marked.'],
      ['Bills into stock', 'Item, batch, expiry, quantity and rate, read line by line.'],
      ['Pay for what you read', 'Basic text reading on the phone is free. Deep AI reading uses one credit a page.'],
    ],
    faq: [
      ['What if it can’t read a page?', 'The credit is returned, so an unreadable page costs you nothing.'],
      ['Where can I scan?', 'With the camera on Android and iPhone. On Windows, open a file.'],
    ],
  },
  billing: {
    name: 'Billing',
    line: 'Paid before they leave.',
    title: 'Paid before they leave.',
    lead: 'Make the invoice, show a UPI code for the exact amount, and mark it paid. The money goes straight to your clinic.',
    steps: [
      ['Make the invoice', 'Itemised, on your letterhead, with GST if you need it.'],
      ['Collect it', 'UPI, card, cash or bank transfer, in one place.'],
      ['Close the day', 'See what came in, how it was paid and what is still due.'],
    ],
    details: [
      ['Straight to your account', 'The UPI code is your clinic’s own. CruDoc never holds your money.'],
      ['Ticked off by itself', 'On Android, a UPI payment can be matched from the bank’s SMS, read only on that phone.'],
      ['Packages and sessions', 'Bill a block of sessions once, then tick them off visit by visit.'],
      ['Daily collection summary', 'Collections by day and by doctor, expenses, dues and a cash count.'],
    ],
    faq: [
      ['Does CruDoc charge a fee on payments?', 'No. UPI goes straight from the patient to your own UPI ID.'],
      ['Can I give this to my accountant?', 'Yes. Export to Excel, or give them their own login that shows accounts and not clinical records.'],
    ],
  },
  insights: {
    name: 'Clinic advisor',
    line: 'The few things that need you today.',
    title: 'Know who to call back.',
    lead: 'The advisor reads your clinic’s own day and points at what needs you: a free slot, a package about to end, a bill gone quiet.',
    steps: [
      ['It watches the gaps', 'Schedule, packages, dues and stock, all day.'],
      ['It tells you once', 'A short list on your home screen, and one morning summary before your first patient.'],
      ['You act in a tap', 'Fill the slot, send the reminder, order the stock.'],
    ],
    details: [
      ['Packages ending', 'Sessions about to expire in the next 14 days.'],
      ['Quiet bills', 'Invoices unpaid for more than 30 days.'],
      ['Patients who drifted away', 'People who stopped coming with sessions left.'],
      ['How long things really take', 'It learns from the queue, and suggests more time for the visits that always run over.'],
    ],
    faq: [
      ['Is this AI guessing?', 'No. The advisor follows fixed rules on your own data, so every suggestion has a reason you can see.'],
      ['Will it keep sending notifications?', 'No. If there is nothing worth saying in the morning, it stays quiet.'],
    ],
  },
  inventory: {
    name: 'Inventory',
    line: 'Know what’s running out before it does.',
    title: 'Never the last box.',
    lead: 'Medicines, remedies and supplies, with batches and expiry dates. CruDoc tells you about how many days are left.',
    steps: [
      ['Photograph the bill', 'Every line is read for you to check. Or add items by hand.'],
      ['Use it as you work', 'Dispense or treat, and the count comes down.'],
      ['Reorder in time', 'Low stock and near expiry show up before they matter.'],
    ],
    details: [
      ['Batches and expiry', 'Know which box to use first.'],
      ['Days left', 'Based on how quickly you actually use it.'],
      ['Remedies by potency', 'For homeopathy: remedy, potency and form, each counted on its own.'],
      ['Supplies too', 'Gloves, needles, gel and tape, beside the medicines.'],
    ],
    faq: [
      ['Do I have to type in every bill?', 'No. Photograph it, check the lines and save.'],
    ],
  },
  team: {
    name: 'Team and referrals',
    line: 'Everyone sees what their work needs.',
    title: 'The right view for everyone.',
    lead: 'Invite doctors, reception and your accountant. Each person sees what their role needs and nothing more.',
    steps: [
      ['Invite them', 'They join your clinic from their own phone or computer.'],
      ['Pick a role', 'Admin, Doctor, Receptionist, Assistant or Accountant. Or make your own.'],
      ['Work together', 'Tasks, files and referrals move between people inside CruDoc.'],
    ],
    details: [
      ['Clinical records stay clinical', 'A receptionist’s role does not open them by default.'],
      ['An activity log', 'See who opened a patient’s record or downloaded a file.'],
      ['Referrals that report back', 'Sent, accepted, patient seen, completed. The findings return to you.'],
      ['Files across the room', 'On the clinic’s Wi-Fi, files move directly between your devices, encrypted, even without internet.'],
    ],
    faq: [
      ['What happens when someone leaves?', 'Remove them and their access ends at once.'],
      ['Can I refer to a doctor outside my clinic?', 'Yes. Use their CruDoc ID, or send a referral letter on WhatsApp.'],
    ],
  },
}
export const ORDER = GROUPS.flatMap((g) => g.slugs)
