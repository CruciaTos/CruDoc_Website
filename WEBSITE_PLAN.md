# CruDoc website plan

Status: plan, plus the first copy fixes (see section 4). The sideways gallery is removed from the home page.
**Ground rules from the product owner:** (1) CruDoc has **launched**, so the site is written as live, with no "arriving" or "early access" wording. (2) The old Platform Guide is **outdated**; it is not evidence for or against anything. Only the owner's word and the current code count. (3) The voice claim, the WhatsApp booking claim and the other site claims are true and stay.
Sources: the product repo (`Svayatta_CruDoc\CruDoc`), the subscription code, and this site's `src/data.js`. Module status labels come from file names and sizes, not from running the app, so treat them as "likely shipped", not "tested".

---

## 1. One-line positioning

**CruDoc is a set of super-advanced tools for physiotherapy, homeopathy and dental clinics: it answers the phone, writes the notes, and handles messages and payments, so the doctor and staff can focus on patients.** The clinic is run by its people. CruDoc is the toolset they run it on, so the copy never says the product "runs the clinic" or works on its own.

The three ideas the whole site hangs on, in this order:

1. **Made for your speciality**, not generic clinic software. This is the biggest gap the product has over competitors.
2. **AI that does real front-desk and paperwork jobs.** Call answering, consultation notes, scanning paper.
3. **Runs the way Indian clinics run.** WhatsApp, UPI, Hindi and Marathi handwriting, works offline, ABHA.

---

## 2. Strongest selling points (ranked, with evidence)

| # | Selling point | What the product actually has | Confidence |
|---|---|---|---|
| 1 | Deep speciality tools | Dental is the largest module (about 58k lines): treatment plans with line items, referrals, 3D explain, DICOM and CBCT viewer. Physio has exercise plans, modalities, outcome scores, muscle chart and neuro screen. Homeopathy module exists (about 25k lines). | High for dental and physio. **Homeopathy specifics not yet read.** |
| 2 | AI voice receptionist | Answers calls, books appointments that show live in the app, transfers to a human. Python service on Pipecat, Twilio, Sarvam, Gemini. | High that it exists. Latency claim is wrong (see section 4). |
| 3 | AI scribe | Records the consultation and writes the note and prescription (about 7k lines). **Not on the website at all today.** | Medium-high |
| 4 | AI that is safe to trust | AI actions need confirmation before writes, every write can be undone, no hard-delete tools, per-tool audit log, consent required. | High |
| 5 | WhatsApp built in | Appointment confirmations and reminders through Meta's official API, delivery status (sent, delivered, read, failed), 1-click resend, opt-out handling, only operational details sent. Campaigns module for outreach. | High |
| 6 | Scan paper into records | OCR of handwritten notes and bills, reads Hindi and Marathi handwriting. Credit packs: 10 pages for ₹30, 25 for ₹70, 50 for ₹125. | High |
| 7 | Works offline, encrypted | Encrypted local database, syncs when online. The Platform Guide marks this **Live**. | High |
| 8 | Every device | Android, iPhone and iPad, Windows desktop, web. Windows installer and auto-update exist. | High (Android, iOS, Windows, web per the guide) |
| 9 | Money side | Invoices, UPI and cash collection, Razorpay online payments, bank-SMS payment matching, accounts. | High |
| 10 | Growth nudges ("advisor") | Flags packages expiring in 14 days, patients with nothing booked in 30 days, payments unpaid over 30 days. | Medium-high |
| 11 | India-specific records | ABHA linking and QR (ABDM), DigiLocker autofill (partial). | Medium |
| 12 | Clinic operations | Patient queue and check-in, inventory with bill import, team roles, multiple doctors, calendar sync. | High |

Do **not** lead with: tasks and todos (small), reports (partial), messaging (unclear), calendar sync (small).

---

## 3. What stays off the site

- The internal cloud cost estimate (₹130 to 180 per clinic per month). It is an internal number.
- Plan names and module prices as customer-facing copy, until the owner confirms them (display names live outside the repo; no Starter price or trial length was found).
- Anything the owner has not confirmed is live. The old Platform Guide is outdated and is **not** a reason to include or exclude a claim, so items it called "planned" (field-level encryption, access audit trail, data staying in India, backups, retention) are simply **unconfirmed** until the owner says they are live. They are listed under decisions in section 9.

---

## 4. Claims: owner decisions

| Claim | Decision |
|---|---|
| Voice responds in under 0.4 seconds | **Keep.** Lead with "Instant response", back it with "under 0.4 seconds". Done in `data.js` and the stat card. |
| Patients reply and book from the same WhatsApp chat | **Keep.** True; the booking flow exists but is not pushed to the repo yet. Keep it on the WhatsApp page. |
| "24/7" answering and "daily collection summary" | **Keep.** The earlier "not found" notes are withdrawn. |
| UPI, card and cash in one flow | **Keep**, same reasoning. |
| "Arriving this December" and "Get early access" | **Removed.** CruDoc has launched. Hero eyebrow, final call to action, footer, FAQ, modal and every button now read as live (done). |

Copy changes already made on the site: buttons say **Get started**; closing headline is "Your clinic, on CruDoc."; FAQ question is "Is CruDoc available now?"; footer says "Available now"; the sign-up popup now says "our team will get in touch". The popup still collects a Gmail address and emails `hello@crudoc.com`, because I do not know your real sign-up or download link. **Replace it with the real link when you have one.**

---

## 5. Home page plan (`/`)

Rules: Apple-style rhythm of alternating black and light sections. **No sideways scrolling anywhere.** One idea per screen. Every claim comes from section 2.

| # | Section | Background | Content | Goal |
|---|---|---|---|---|
| 1 | Hero | Black | "The advanced tools your clinic runs on." Subline in plain words. **Get started** plus "Learn more". Phone mock cropped at the bottom. | Promise and action |
| 2 | Works-with strip | Black | Small icon row: WhatsApp, UPI, ABHA, Android, iPhone, Windows, Web, offline. No logos we don't have rights to. | Instant "this fits India" trust |
| 3 | **Made for your speciality** (moved up) | White | Three big cards: Physiotherapy, Homeopathy, Dental. Each gets one speciality-specific line, linking to its page. | The main differentiator, shown early |
| 4 | **Your front desk, covered** | Light gray | Two large cards: the AI receptionist (calls become bookings) and WhatsApp (confirmations, reminders, delivery tracking). | The most visual, most buyable features |
| 5 | **Less typing** (new) | Black | AI scribe (consultation to note and prescription) and Scan (handwritten notes and bills to records, Hindi and Marathi). | Shows the AI value that is missing today |
| 6 | See CruDoc at work | Black | The existing row list of features with the highlighted row. Links to feature pages. | Navigation into detail |
| 7 | **Run the money and the day** (new) | Light gray | Four small cards: invoices and UPI, advisor nudges (lapsed patients, expiring packages, overdue payments), queue and check-in, team roles. | Shows it is a full clinic system |
| 8 | **Safe by design** (new) | Black | Offline and encrypted, confirm-and-undo on AI actions, per-clinic isolation, role-based access. Only items the owner confirms. Link to `/security`. | Doctors worry about patient data |
| 9 | At a glance | Light gray | Replace the four stats with verified ones, for example: 3 specialities, 4 platforms, 6 AI tools or modules, 1 place. Keep the "Instant response, under 0.4s" and 24/7 cards (owner-confirmed). | Quick proof |
| 10 | "Made so simple" statement | Black | Keep the scroll-lit statement. | Brand moment |
| 11 | FAQ | White | Is it available now, which clinics, pricing (answer honestly), data and privacy, does it work offline, which devices, languages. | Removes doubts |
| 12 | Final call to action | Light gray | "Your clinic, on CruDoc." plus **Get started**. | Convert |

Sections removed from home: the sideways gallery (done), "How it works" (done earlier).

---

## 6. Individual pages

### Feature pages (`/features/:slug`)

Same template for every page: **hero** (one promise, one real screen mock) → **4 verified bullets** → **how it works** in 3 steps → **works with** links to related features → **2 FAQs** → early-access call to action.

| Page | Status | Promise (draft) | Core proof points |
|---|---|---|---|
| `/features/appointments` | exists | "Your day, booked." | Online booking, calendar, queue and check-in, multiple doctors |
| `/features/reminders` | exists | "No more no-shows." | Reminders and follow-ups, expiring-package nudges |
| `/features/whatsapp` | exists | "Reports, delivered." | Official Meta API, delivery status, 1-click resend, no clinical data in messages, opt-out, campaigns |
| `/features/billing` | exists | "Paid before they leave." | Invoices, UPI, card and cash, online payments, bank-SMS matching, daily collection summary |
| `/features/ai-receptionist` | exists | "It picks up. Always." | Answers day or night, books into the app live, transfers to a human |
| `/features/voice` | exists | "Just say it." | Instant response, under 0.4 seconds. In-app voice commands for the doctor. **Needs a check:** the site treats this as the same thing as the phone receptionist; they are different modules. |
| `/features/scribe` | **new** | "Talk. It writes the note." | Records the consultation, drafts the note and prescription, doctor reviews |
| `/features/scan` | **new** | "Paper in. Records out." | OCR of notes and bills, Hindi and Marathi handwriting, credit packs |
| `/features/insights` | **new** | "Know who to call back." | Advisor flags: lapsed patients, expiring packages, unpaid over 30 days |
| `/features/inventory` | optional | "Stock without spreadsheets." | Stock, vendors, bill scan and import |

### Speciality pages (`/for/:slug`)

Template: hero line, the clinic's real day in 4 bullets, the **speciality tools** (the part competitors lack), a sample screen, shared features that matter most for that speciality, FAQ, call to action.

- **Dental** (strongest page): FDI tooth charting, treatment plans with line items, referrals, 3D explain for patients, DICOM and CBCT viewer. Mention "multi-sitting" only after it is verified.
- **Physiotherapy** (module is called "therapy"): home exercise plans, modalities, outcome scores, muscle chart, neuro screen, package-expiry nudges. Verify "recurring session booking".
- **Homeopathy**: **gap.** The module is large but only reminders and follow-ups were traced. Needs one more read of the module before writing anything specific.

### New supporting pages

| Page | Why |
|---|---|
| `/security` | One page for doctors, built only from what the owner confirms is live (encrypted offline database, clinic isolation, short-lived file links, AI confirm and undo, roles; add encryption, audit trail and data-location points if confirmed). |
| `/pricing` | **Your decision.** Options: hide until launch, show "pricing at launch", or show module pricing. Prices exist in code but the plan names do not. |
| Get started | Today a Gmail popup that emails the team. Replace with the real sign-up or download link. |
| `/privacy`, `/terms` | Required before taking sign-ups. Not yet written. |
| `/contact` | Footer has "Get in touch" with no destination today. |

---

## 7. Navigation

- Top bar: **Features** (mega menu grouped as Front desk, Records, Money, Messaging), **Physiotherapy**, **Homeopathy**, **Dental**, **Security**, then the **Get started** button. Pricing joins when it exists.
- Footer: Product, Specialities, Company (security, contact), Legal.
- The mega menu groups replace the flat list of six once there are 9 or more features.

---

## 8. Build order

1. **Done:** sideways gallery removed from home.
2. **Done:** launch wording removed and voice claim reframed (section 4).
3. Re-order the home page to section 5, add the new "Less typing", "Run the money", "Safe by design" and works-with sections.
4. Add `/features/scribe`, `/features/scan`, `/features/insights`; regroup the Features menu.
5. Rewrite the three speciality pages from the real module lists (read the homeopathy module first).
6. Add `/security`, contact, privacy and terms.
7. Pricing page once you decide.
8. Real screenshots from the app to replace the mock `Device` screens, if you can export a few.

---

## 9. Decisions needed from you

1. **Get started link.** What should the button open: a sign-up page, a download page, a demo booking? Today it is the Gmail popup.
2. **Pricing.** Hidden, "contact us", or public? Confirm plan names if public.
3. **Security and data points.** Which of these are live now, so the Security page can state them: field-level encryption of names and phones, access audit trail, data stored in India, backups and recovery, automatic retention?
4. **Compliance wording.** Can the site say "DPDP compliant", or should it say "built with the DPDP Act in mind"?
5. **Scribe and scan.** OK to publish them as features?
6. **Voice.** Should the site separate the phone receptionist from the in-app voice commands? Right now it blends them.
7. **Languages.** Hindi and Marathi handwriting reading is confirmed in code. Is there Hindi or Marathi voice or UI, and should the site say so?
8. **Homeopathy.** What are its headline tools (case taking, remedy library, potency tracking)? I could only confirm reminders and follow-ups.

## 10. Known gaps in this research

- Module status is judged from file sizes, not from running the app.
- Homeopathy specifics, multi-sitting dental tracking and one-tap recurring physio bookings are unconfirmed in code (the owner has said the site claims are true).
- Which modules are switched on in production, and how stable they are, was not checked.
- The WhatsApp in-chat booking flow is not in the repo yet (not pushed), so I could not read it.
