---
title: University ID Card Design: Fields, Validity and Student ID Format
description: University ID card design guide: front and back fields, a to-scale CR80 layout, how to set validity by session or batch, student ID numbering and library barcodes.
slug: university-id-card-design
date: 2026-12-02
category: Design
keywords: university id card, college id card, college id card format, student id card university, university id card validity, university student id number format
image_alt: A university ID card stands like a gate on a stone bridge to a campus, beside the words Campus Pass
---

<div class="keytakeaways" markdown="1">
<b>Key takeaways</b>

- A university ID card front needs **university name and logo, photo, full name, permanent student ID, department or programme, session or batch, and a "valid until" date**. The card type (Undergraduate, Postgraduate, Staff) should be readable from a metre away.
- The back carries **blood group, an emergency contact, hall or residence, a library barcode or QR code, "if found" text and the registrar's or proctor's signature**.
- Set validity by the **programme, not the calendar year**: either one card for the whole programme with a one-year margin, or a yearly card with the academic year printed in a colour band.
- Make the student ID **permanent and digits-only** (for example `2026150017`). It never changes when a student moves semester, and as a Code 128 barcode it prints about 28 mm wide instead of 50 mm.
- Use the standard **CR80 size (85.6 × 54 mm)**. Landscape suits wallets and card readers; portrait suits lanyards.
</div>

A university ID card does more work than a school card. The same piece of plastic opens the library, gets a student into an exam hall, a residential hall and the campus gate, and in some places is required to vote in student union elections.

This guide covers what to print on each side, a to-scale layout, how to choose a validity date that survives delayed sessions, a student ID numbering scheme, and a production workflow for a few thousand cards at the start of each intake. It works the same way for colleges and affiliated colleges.

## How is a university ID card different from a school ID card?

If you have read our [school ID card design guide](/blog/school-id-card-design-guide/), most of the layout rules carry over. Four things change.

- **Students are adults.** There is no guardian on the front, and the emergency contact can be the student's own choice. Privacy still matters, because the card is carried off campus every day.
- **Students stay for four to six years**, not one class year. Class, section and roll number disappear; department, programme and session take their place.
- **The card is a key.** Libraries, exam halls, residential halls, transport and computer labs all check it, often with a scanner.
- **There are more card types**: undergraduate, master's, PhD, evening or weekend programmes, exchange students, faculty and support staff. Each needs to be told apart quickly.

The table below compares the fields side by side.

| Field | School card | University card |
|---|---|---|
| Main identifier | Roll number (changes yearly) | Permanent student ID |
| Group | Class and section | Department and programme |
| Time stamp | Session year | Session or batch plus "valid until" date |
| Contact on back | Guardian name and phone | Emergency contact chosen by the student |
| Scan code | Optional | Usually needed for library and halls |
| Renewal | Every year | Once per programme, or yearly with a band |

## What should be on the front of a university ID card?

The front is checked by guards, invigilators and librarians in a few seconds. Keep it to these fields, in this order of importance.

1. **University name and logo.** Use the short form if the full name runs past two lines, for example the common abbreviation plus the city.
2. **Photo**, about 22 × 28 mm on a landscape card or 26 × 32 mm on a portrait card, on a plain light background.
3. **Full name** as it appears in the admission records, 10–12 pt bold.
4. **Student ID**, 9–11 pt bold. This is the number every office will type or scan.
5. **Department and programme**, for example "Dept. of EEE · BSc (Engg.)".
6. **Session or batch**, for example "Session 2025–26" or "Batch 24". Use whatever your university already uses on mark sheets and notices.
7. **Card type and validity** in a coloured band: "UNDERGRADUATE · VALID UNTIL DEC 2030".

Leave off the student's home address, national ID number, date of birth and parents' names. None of them are checked at a gate, and all of them help an identity thief if the card is lost. If an office needs them, it can look them up from the student ID.

<figure>
<svg viewBox="0 0 780 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="To-scale layout of a landscape CR80 university ID card: front with header band, photo, name, student ID, department, session and a validity band; back with blood group, emergency contact, hall, return text, signature and library barcode">
<rect width="780" height="300" fill="#0f0f12"/>
<g font-family="Inter,sans-serif">
<text x="30" y="28" fill="#4fe3c1" font-size="12" font-weight="600">FRONT (85.6 × 54 mm, drawn at 4 px per mm)</text>
<text x="408" y="28" fill="#8b9cff" font-size="12" font-weight="600">BACK</text>
<rect x="30" y="40" width="342" height="216" rx="13" fill="#1c1c22" stroke="#4fe3c1" stroke-width="1.5"/>
<path d="M30 53a13 13 0 0 1 13-13h316a13 13 0 0 1 13 13v43H30z" fill="#4fe3c1" opacity="0.85"/>
<rect x="42" y="52" width="318" height="192" rx="4" fill="none" stroke="#a1a1aa" stroke-dasharray="4 4" stroke-width="1"/>
<circle cx="62" cy="68" r="14" fill="#0f0f12"/>
<text x="62" y="72" fill="#4fe3c1" font-size="8" text-anchor="middle">logo</text>
<text x="84" y="66" fill="#0f0f12" font-size="13" font-weight="700">UNIVERSITY NAME</text>
<text x="84" y="82" fill="#0f0f12" font-size="9">City · Student Identity Card</text>
<rect x="46" y="104" width="88" height="112" rx="4" fill="#2a2a33" stroke="#4fe3c1" stroke-width="1"/>
<text x="90" y="158" fill="#a1a1aa" font-size="10" text-anchor="middle">photo</text>
<text x="90" y="172" fill="#a1a1aa" font-size="9" text-anchor="middle">22 × 28 mm</text>
<text x="148" y="122" fill="#f4f4f5" font-size="15" font-weight="700">Student Full Name</text>
<text x="148" y="144" fill="#f4f4f5" font-size="12" font-weight="700">ID: 2026150017</text>
<text x="148" y="164" fill="#d4d4d8" font-size="11">Dept. of EEE · BSc (Engg.)</text>
<text x="148" y="182" fill="#d4d4d8" font-size="11">Session 2025–26</text>
<path d="M30 220h342v23a13 13 0 0 1-13 13H43a13 13 0 0 1-13-13z" fill="#8b9cff" opacity="0.85"/>
<text x="201" y="243" fill="#0f0f12" font-size="12" font-weight="700" text-anchor="middle">UNDERGRADUATE · VALID UNTIL DEC 2030</text>
<rect x="408" y="40" width="342" height="216" rx="13" fill="#1c1c22" stroke="#8b9cff" stroke-width="1.5"/>
<rect x="420" y="52" width="318" height="192" rx="4" fill="none" stroke="#a1a1aa" stroke-dasharray="4 4" stroke-width="1"/>
<text x="430" y="74" fill="#d4d4d8" font-size="10">Blood group: B+</text>
<text x="430" y="91" fill="#d4d4d8" font-size="10">Emergency: 01X-XXXX-XXXX</text>
<text x="430" y="108" fill="#d4d4d8" font-size="10">Hall: (residential hall, if any)</text>
<text x="430" y="136" fill="#f4f4f5" font-size="10" font-weight="600">This card is university property.</text>
<text x="430" y="152" fill="#a1a1aa" font-size="10">If found, return to the Registrar's Office</text>
<text x="430" y="167" fill="#a1a1aa" font-size="10">Address · Office phone</text>
<path d="M600 92c10-14 20 6 30-8s18 8 30-4" fill="none" stroke="#f4f4f5" stroke-width="1.5"/>
<line x1="590" y1="102" x2="720" y2="102" stroke="#a1a1aa" stroke-width="1"/>
<text x="655" y="116" fill="#a1a1aa" font-size="9" text-anchor="middle">Registrar</text>
<rect x="430" y="190" width="112" height="36" fill="#f4f4f5"/>
<g fill="#0f0f12"><rect x="440" y="194" width="2" height="28"/><rect x="445" y="194" width="1" height="28"/><rect x="449" y="194" width="3" height="28"/><rect x="455" y="194" width="1" height="28"/><rect x="459" y="194" width="2" height="28"/><rect x="464" y="194" width="1" height="28"/><rect x="468" y="194" width="3" height="28"/><rect x="474" y="194" width="2" height="28"/><rect x="479" y="194" width="1" height="28"/><rect x="483" y="194" width="2" height="28"/><rect x="488" y="194" width="3" height="28"/><rect x="494" y="194" width="1" height="28"/><rect x="498" y="194" width="2" height="28"/><rect x="503" y="194" width="1" height="28"/><rect x="507" y="194" width="3" height="28"/><rect x="513" y="194" width="2" height="28"/><rect x="518" y="194" width="1" height="28"/><rect x="522" y="194" width="2" height="28"/><rect x="527" y="194" width="3" height="28"/></g>
<text x="486" y="240" fill="#a1a1aa" font-size="9" text-anchor="middle">Code 128 · 28 × 9 mm</text>
<text x="560" y="206" fill="#d4d4d8" font-size="9">Library / hall scan code</text>
<text x="560" y="220" fill="#d4d4d8" font-size="9">encodes the student ID only</text>
</g>
</svg>
<figcaption>A landscape CR80 university ID card drawn to scale (4 px = 1 mm). The dashed line is a 3 mm safe margin; keep all text inside it.</figcaption>
</figure>

## What goes on the back?

The back is for whoever finds the card and for the offices that scan it. A typical university back side has:

| Field | Why it is there | Note |
|---|---|---|
| Blood group | First aid, blood donation drives | Print only what the student confirmed |
| Emergency contact | Accidents on or off campus | Let the student choose; one number is enough |
| Hall or residence | Hall entry, notices | Leave blank or omit for non-resident students |
| Library barcode or QR code | Borrowing, hall and lab entry | Encode the student ID only |
| "Property of the university" text | Makes return and confiscation clear | One line, plus "non-transferable" if your rules say so |
| Return address and office phone | Lost cards come back | Registrar's or proctor's office, not a person's mobile |
| Authorised signature | Shows the card is issued officially | Registrar, proctor or controller, as your rules require |

For more ideas and ready-to-copy return text, see our guide on [what to put on the back of an ID card](/blog/what-to-put-on-the-back-of-an-id-card/).

## How long should a university ID card be valid?

This is the decision most templates skip, and it decides how much work you do every year. There are two sound approaches.

| | One card per programme | Yearly card |
|---|---|---|
| Printed date | "Valid until" = expected end + margin | Academic year, for example "2026–27" |
| Cost | Lowest: one card per student | One card per student per year |
| Stale data risk | Higher: department transfers and hall changes need a reprint | Low: fresh data every year |
| Spotting expired cards | Guard has to read a date | Colour band changes every year |
| Best for | Large intakes, PVC cards, tight budgets | Small colleges, paper cards in holders, strict hall access |

**Worked example.** A four-year BSc admits the 2025–26 session. Classes start in January 2026, and eight semesters should end in December 2029. If you print "valid until Dec 2029", every student who repeats a course or whose exams are delayed needs a new card. Add a margin of one year: **"Valid until Dec 2030"**. For a two-year master's starting in July 2026, the same rule gives "Valid until Jun 2029".

If your programmes often run behind schedule, a long margin is more honest than a date that everyone knows is wrong. Combine it with a check at the library or exam office: the card shows the student, and the student's current enrolment is confirmed in the records.

> **Tip:** Whichever approach you choose, print the same date format everywhere (for example "DEC 2030", never "12/30"), so nobody wonders whether it is a month or a day.

## How should you number student IDs?

A good student ID is permanent, unique and short. It should never contain the semester, roll or anything else that changes.

A common pattern packs four parts into ten digits:

| Part | Digits | Example | Meaning |
|---|---|---|---|
| Admission year | 4 | 2026 | Year of entry |
| Intake | 1 | 1 | 1 = spring, 2 = summer, 3 = fall (or 1 for a single intake) |
| Department code | 2 | 50 | Your own department list |
| Serial | 3 | 017 | Running number within that intake and department |

Result: **2026150017**. Staff can read the year and department at a glance, and the number sorts correctly in a spreadsheet.

Keep it **digits only** if you will print a barcode. Code 128 packs pairs of digits into one symbol, so a 10-digit number needs only 5 data symbols. With a narrow bar of 0.254 mm (3 pixels at 300 DPI), that is 90 bar widths, about **23 mm**, or 28 mm with the quiet zones on each side. The mixed version `2026-1-50-017` (13 characters) needs 178 bar widths, about 45 mm, which barely fits on the back of a card. Our [QR code on ID card guide](/blog/qr-code-on-id-card/) has the full calculation and when to choose a QR code instead.

## Size, orientation and colour coding

Use the standard **CR80 size, 85.6 × 54 mm (3.370 × 2.125 in)**, defined as ID-1 in [ISO/IEC 7810](https://en.wikipedia.org/wiki/ISO/IEC_7810). It fits card holders, wallets and the readers many libraries use, and it prints 10 to an A4 sheet in landscape or 9 in portrait.

- **Landscape** is the usual choice for universities. Students carry the card in a wallet or phone cover, and the long side gives room for a long department name.
- **Portrait** works better if your campus requires cards to be worn on a lanyard, for example in hospitals attached to a medical college.

Colour-code the bottom band by **card type**, not by department. A guard needs to know "student or staff" and "undergraduate or postgraduate"; department colours become a rainbow nobody remembers. A simple set:

- Undergraduate: one colour
- Master's and PhD: a second colour
- Exchange or short course: a third colour, with an end date
- Faculty and staff: a fourth colour, with "STAFF" printed in the band

Always print the word as well as the colour, so colour-blind staff and new guards can read it.

## Smart cards and the Bangladesh context

Some universities move to smart cards with an NFC or RFID chip for gate and library access. In Bangladesh, Dhaka University [announced smart ID cards for all students](https://thefinancialexpress.com.bd/education/du-students-to-get-smart-id-cards-by-next-february-1641733180), and Jagannath University has [made ID cards mandatory for entry](https://www.dhakatribune.com/bangladesh/education/369337/id-cards-mandatory-for-entry-at-jagannath). A chip card is printed exactly like a plain PVC card; the design rules above still apply, and the printed student ID should match the number stored on the chip.

A few local points that generic templates miss:

- **Session, not just year.** Bangladeshi universities identify students by session ("2024–25"), and that is what teachers and hall offices ask for. Print it exactly as it appears on notices.
- **Halls.** Public university students are attached to a residential hall even when they live off campus. If halls check cards, put the hall name on the back.
- **Bangla and English.** Many universities print the name in English only; if yours prints both, give the Bangla name its own line rather than squeezing both onto one.
- **Affiliated colleges.** A college teaching a university's courses issues its own card. Put the college name and logo in the header, the programme on the front, and the affiliation in a small line under the college name if your college uses it on official documents.
- **Private universities** with spring, summer and fall intakes need the intake digit in the student ID, as in the table above.

## Production workflow for a new intake

Cards for a whole intake are usually needed within the first few weeks. This procedure keeps one batch from turning into three.

1. **Freeze the design** once: header, colour bands for each card type, and the back text. Get the registrar's signature as a clean image.
2. **Export the admitted-student list** from your admission system as a spreadsheet with these columns: Student ID, Full name, Department, Programme, Session, Card type, Valid until, Blood group, Emergency phone, Hall.
3. **Collect photos named by student ID** (for example `2026150017.jpg`), so each file matches its row without anyone checking names by hand.
4. **Import the list and photos** into your card software. Our guide to [making ID cards from an Excel list](/blog/make-id-cards-from-excel-list/) walks through the column mapping.
5. **Find the gaps**: students with no photo, missing blood group or a blank hall. Chase these before printing, not after.
6. **Print one test sheet** in duplex, cut it, and scan the barcode with the library scanner.
7. **Print the batch** by department, so each department office can collect and hand out its own stack.
8. **Record lost cards** and replacement fees in the same spreadsheet, and print replacements with the same student ID.

If you make the cards on an Android phone, CardCraft's Student ID type imports an Excel or CSV list, adds photos in bulk and shows on its dashboard which students still have no photo. It prints front and back on A4 sheets with cut marks at 300 DPI, so a college office or print shop can produce a batch without a computer.

## Pre-print checklist

Run through this list on the test sheet before you print a full intake.

- University name spelled exactly as on the certificate and seal
- Student ID matches the admission records and is the same on the front and in the barcode
- Session or batch written the same way as on notices
- "Valid until" date includes a margin for delayed sessions
- Card type readable from about a metre away
- No home address, national ID number or date of birth on the card
- All text inside the 3 mm safe margin
- Photo faces are similar in size across the sheet
- Barcode scans first time on the real library scanner
- Back side lines up with the front when printed duplex
- Registrar's or proctor's signature is crisp, with no white box around it

<!-- cta -->

## Frequently asked questions

### What should be on a university ID card?

On the front: university name and logo, photo, full name, permanent student ID, department and programme, session or batch, card type and a "valid until" date. On the back: blood group, an emergency contact, hall or residence, a library barcode, "property of the university" and return text, and an authorised signature.

### What is the size of a university ID card?

Most universities use the CR80 size, 85.6 × 54 mm (3.370 × 2.125 in), the same as a bank card. Landscape is the usual orientation because students keep the card in a wallet; portrait suits campuses where cards are worn on lanyards.

### How long is a university student ID card valid?

It depends on the university. Many issue one card for the whole programme and print a date shortly after the expected graduation, while others issue a new card or sticker each academic year. A one-year margin after the expected end avoids reprints when exams or sessions are delayed.

### What is the difference between a college ID card format and a university ID card?

The fields are almost the same: name, photo, ID number, programme and validity. A college card often shows the year or class (for example first year, HSC second year) instead of a session and department, and an affiliated college may add a small line naming the university it is affiliated with.

### Should a student ID card have a barcode or a QR code?

Use a barcode if your library or gate already has laser scanners, and a QR code if phones will do the scanning. In both cases encode only the student ID, not personal details. A digits-only student ID keeps a Code 128 barcode short enough for the back of the card.

### Can a student make their own university ID card?

No. A university ID card is issued by the university and is its property; making one yourself is not valid and can break university rules. Tools like this guide and CardCraft are for the university, college or a print shop working for them to produce official cards for their own students.
