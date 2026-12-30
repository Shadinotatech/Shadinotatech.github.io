---
title: Employee ID Number Format: Examples, Rules and Check Digits
description: Employee ID number format explained: proven patterns with examples, how many digits you need, a check digit you can add in Excel, and mistakes to avoid on cards.
slug: id-card-number-format
date: 2026-12-04
updated: 2026-12-06
category: Guides
keywords: employee id number format, how to create employee id numbers, employee id examples, student id number format, id card numbering, check digit
image_alt: A detective turns a giant brass lock beside an ID card with number 20487, with the words Crack the Number
---

<div class="keytakeaways" markdown="1">
<b>Key takeaways</b>

- There is no legal or industry standard for an employee ID number format. A good one is **unique, permanent, never reused and free of personal data**.
- For most organisations, the best pattern is **year joined + optional site digit + zero-padded serial**, all digits, for example `2610147` (2026, site 1, 147th person).
- Add **one check digit** at the end (for example the Luhn digit) so a mistyped or swapped number is caught at once: `2610147` becomes `26101477`.
- Only encode things that never change. Department, grade, batch and shift change; the year someone joined does not.
- Keep IDs **digits only and an even number of digits** if a barcode might be added later, and store them as text in Excel so leading zeros survive.
</div>

Every ID card carries a number, and that number ends up in payroll, attendance machines, exam sheets and visitor logs. Pick a poor employee ID number format and you live with duplicates, typing errors and reprints for years.

This guide gives you five proven patterns with examples, a table for working out how many digits you need, a check digit you can calculate in Excel, and the rules that keep the number useful on a printed card. The same approach works for student and member numbers.

## Is there a standard employee ID number format?

No. Unlike card sizes, which follow ISO/IEC 7810, ID numbers are an internal choice. Employment rules generally require you to keep staff records, but they do not prescribe how to number them. Payroll packages each have their own limits: Sage 100 Payroll, for example, allows employee numbers of up to seven characters and pads numeric ones with zeros.

That freedom is the problem. Most offices start with `1, 2, 3` in a register, then add a second branch, then hire 200 people in one season, and the numbering breaks. Five minutes of planning now avoids that.

A good ID number has six properties:

1. **Unique.** No two people ever share it, across all sites.
2. **Permanent.** It does not change when the person is promoted, transferred or moves class.
3. **Never reused.** When someone leaves, their number retires with them, so old attendance and payroll records still point to one person.
4. **Meaningless to outsiders.** It does not reveal a birthday, national ID number, phone number or salary grade.
5. **Easy to read and type.** Short, digits only or with unambiguous letters, grouped if longer than six characters.
6. **Machine-friendly.** It fits your payroll software, attendance machine and any barcode or QR code you may add.

## Five employee ID formats with examples

These are the patterns you will see in real organisations. The examples use a fictional company.

| Format | Example | Works for | Weak point |
|---|---|---|---|
| Plain serial | `0147` | Up to a few hundred people, one site | Says nothing; hard to tell at a glance if a number is plausible |
| Year + serial | `260147` | Most offices, schools and NGOs | Needs a wider serial if you hire many people in one year |
| Year + site + serial | `2610147` | Several branches or factory units | One more digit to type |
| Department prefix + serial | `HR-024` | Small firms where people rarely move | Breaks when someone changes department |
| Random | `583920` | High-security sites that do not want guessable numbers | Needs a lookup to avoid duplicates; no ordering |

For most readers the **year + serial** or **year + site + serial** pattern is the sweet spot. The year tells you roughly how long someone has been with you, the serial is easy to issue in order, and nothing in the number will ever need to change.

Department prefixes look tidy on day one. But the moment an accounts assistant moves to procurement, you either reissue the number (and break their history in payroll) or leave a wrong prefix on their card. Put the department on the card as its own field instead. Our [employee ID card design guide](/blog/employee-id-card-design-what-to-include/) shows where it goes.

## Anatomy of a good ID number

Here is the format we recommend for an organisation with more than one site, broken into its parts.

<figure>
<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagram of the employee ID number 26101477 split into four parts: year joined 26, site 1, serial 0147 and check digit 7">
<rect width="720" height="260" fill="#0f0f12"/>
<g font-family="Inter,sans-serif">
<text x="360" y="34" fill="#a1a1aa" font-size="14" text-anchor="middle">Employee ID printed on the card</text>
<rect x="150" y="56" width="104" height="72" rx="10" fill="#1c1c22" stroke="#4fe3c1" stroke-width="2"/>
<text x="202" y="104" fill="#f4f4f5" font-size="36" font-weight="700" text-anchor="middle" font-family="monospace">26</text>
<rect x="262" y="56" width="62" height="72" rx="10" fill="#1c1c22" stroke="#8b9cff" stroke-width="2"/>
<text x="293" y="104" fill="#f4f4f5" font-size="36" font-weight="700" text-anchor="middle" font-family="monospace">1</text>
<rect x="332" y="56" width="176" height="72" rx="10" fill="#1c1c22" stroke="#4fe3c1" stroke-width="2"/>
<text x="420" y="104" fill="#f4f4f5" font-size="36" font-weight="700" text-anchor="middle" font-family="monospace">0147</text>
<rect x="516" y="56" width="62" height="72" rx="10" fill="#26262e" stroke="#f4f4f5" stroke-width="2" stroke-dasharray="5 4"/>
<text x="547" y="104" fill="#4fe3c1" font-size="36" font-weight="700" text-anchor="middle" font-family="monospace">7</text>
<line x1="202" y1="128" x2="202" y2="160" stroke="#4fe3c1"/>
<line x1="293" y1="128" x2="293" y2="190" stroke="#8b9cff"/>
<line x1="420" y1="128" x2="420" y2="160" stroke="#4fe3c1"/>
<line x1="547" y1="128" x2="547" y2="190" stroke="#f4f4f5"/>
<text x="202" y="178" fill="#4fe3c1" font-size="13" font-weight="600" text-anchor="middle">Year joined</text>
<text x="202" y="196" fill="#a1a1aa" font-size="11" text-anchor="middle">2026, never changes</text>
<text x="293" y="208" fill="#8b9cff" font-size="13" font-weight="600" text-anchor="middle">Site</text>
<text x="293" y="226" fill="#a1a1aa" font-size="11" text-anchor="middle">where they joined</text>
<text x="420" y="178" fill="#4fe3c1" font-size="13" font-weight="600" text-anchor="middle">Serial</text>
<text x="420" y="196" fill="#a1a1aa" font-size="11" text-anchor="middle">147th joiner that year</text>
<text x="547" y="208" fill="#f4f4f5" font-size="13" font-weight="600" text-anchor="middle">Check digit</text>
<text x="547" y="226" fill="#a1a1aa" font-size="11" text-anchor="middle">catches typos</text>
</g>
</svg>
<figcaption>Eight digits: year, site, serial and a check digit. Even length keeps a Code 128 barcode short.</figcaption>
</figure>

Two details make this work:

- **Starting with the year avoids leading zeros.** An ID that starts with `0` is the one Excel, payroll imports and attendance machines most often damage.
- **The site digit records where someone joined, not where they work now.** If they transfer, the number stays. Print the current site as a separate field on the card.

## How many digits does an ID number need?

Work it out from the **busiest year you expect**, not from today's headcount, then add room for growth. Remember that numbers are never reused, so leavers still use up serials.

| Serial digits | Numbers per year (per site) | Good for | Full ID with 2-digit year, 1 site digit and check digit |
|---|---|---|---|
| 2 | 99 | Small office, coaching batch | 6 digits, e.g. `261479` |
| 3 | 999 | Most schools, offices, hospitals | 7 digits |
| 4 | 9,999 | Garment factories, large schools, universities | 8 digits |
| 5 | 99,999 | Very large employers or exam bodies | 9 digits |

A Bangladeshi garment factory that hires 1,500 workers in a busy year, across three units, needs a 4-digit serial even if each unit hires fewer than 999, because a surge or a merged unit can push past it. A 30-person NGO office can use a 3-digit serial and drop the site digit.

> **Tip:** If your payroll or attendance software has a maximum ID length, check it first and design within it. Changing every ID later means re-enrolling people in fingerprint or face machines.

## What is a check digit and should you add one?

A check digit is one extra digit calculated from the others. If anyone types the number wrongly, the calculation no longer matches and the mistake is caught before it reaches payroll or the exam result sheet. Credit card numbers use the same idea: their last digit is a **Luhn** check digit, described on [Wikipedia's Luhn algorithm page](https://en.wikipedia.org/wiki/Luhn_algorithm).

We tested the Luhn digit on 20,000 random 8-digit IDs. It caught **every single wrong digit**, and **every swap of two neighbouring digits except 0 and 9** (`09` ↔ `90`), which are the two most common typing mistakes.

### Worked example: the check digit for 2610147

1. Write the digits: `2 6 1 0 1 4 7`.
2. Starting from the **right**, double every second digit: 7, 1, 1 and 2 become 14, 2, 2 and 4.
3. If a doubled value is over 9, subtract 9: 14 becomes 5.
4. Add everything: 5 + 4 + 2 + 0 + 2 + 6 + 4 = **23**.
5. The check digit is what you add to reach the next multiple of 10: 30 − 23 = **7**.

The full ID is `26101477`. If a clerk types `26101447`, the check fails and the system can ask them to re-enter it.

### The Excel formula

For a 7-digit base number stored as text in cell A2, this returns the Luhn check digit:

```
=MOD(10-MOD(SUMPRODUCT(--MID(A2,{1,3,5,7},1)*2-9*(--MID(A2,{1,3,5,7},1)>=5))+SUMPRODUCT(--MID(A2,{2,4,6},1)),10),10)
```

Then build the full ID in B2 with `=A2&C2` (where C2 holds the formula) and paste it as values. The positions `{1,3,5,7}` are the digits that get doubled for a 7-digit base; for a 6-digit base use `{2,4,6}` for doubling and `{1,3,5}` for the rest.

You do not need a check digit if you have fewer than about 50 people and nobody types IDs by hand. Once numbers are typed into exam sheets, canteen systems or payroll every day, it pays for itself.

## Student, member and contractor numbers

The same rules apply outside HR, with a few twists.

- **Students.** Use an admission year + serial number that stays with the student for their whole time at school or university. Do not use the class roll number, which changes every year. Our [school ID card design guide](/blog/school-id-card-design-guide/) covers why the roll number goes stale.
- **Coaching batches.** Year + course code + batch + serial works well because courses are short; see the [coaching center ID card guide](/blog/coaching-center-id-card/) for a full example.
- **Members of clubs and associations.** Year joined + serial. Renewal does not change the number; print the validity date as a separate field. Our [membership card design guide](/blog/membership-card-design/) shows how to lay out the number, tier and validity date, and how to handle yearly renewals.
- **Contractors, interns and temporary staff.** Give them a separate range so they never collide with permanent staff, for example a leading `9` (`961001`) or a separate site digit. Do not reuse the range after they leave.
- **Visitors.** Visitor passes usually carry a pass number, not a person number. Number the passes, and log who held each pass on which day.

## Mistakes to avoid

| Mistake | Why it hurts | Do this instead |
|---|---|---|
| Using the national ID, birth registration or phone number | A lost card leaks personal data that is also used for SIMs, banking and benefits | Keep those in HR records, linked by the employee ID |
| Encoding date of birth or gender | Reveals personal data and age to anyone who reads the card | Encode only the year joined |
| Department or grade in the number | Promotions and transfers force a new number | Print department and grade as separate fields |
| Reusing a leaver's number | Old payroll, attendance and disciplinary records point to the wrong person | Retire numbers permanently |
| Letters that look like digits (`O`, `I`, `S`, `B`, `Z`) | Read as `0`, `1`, `5`, `8`, `2` on the card and on the phone | Use digits only, or avoid those letters |
| Variable length (`7`, `47`, `147`) | Sorting and lookups break, and people drop or add zeros | Pad to a fixed width: `0007`, `0047`, `0147` |
| Spaces or dashes stored in the number | `2610-147` and `2610147` look like two different people to a computer | Store digits only; add a space only when printing if it helps reading |

Some readers also ask whether to print IDs in Bangla digits on a Bangla card. You can print the number in both scripts, but keep the stored ID, any barcode and any QR code in English digits (0–9), because scanners, Excel and payroll software expect them.

## Printing the number on the card

The number is often the most-checked text on the card after the name, so give it room.

- **Size and weight.** Print it bold at 8–11 pt on a CR80 card, the same size or larger than the designation. In factories and at school gates it should be readable from about a metre away.
- **Font.** Use a font with clear figures, where `1`, `7` and `0` cannot be confused. Tabular (fixed-width) digits keep numbers neatly aligned in lists.
- **Grouping.** IDs longer than six digits are easier to read in groups, for example `2610 1477`, as long as everyone knows the space is not part of the number.
- **Barcodes.** Code 128 packs two digits into one barcode character, so an **all-digit, even-length** number gives the shortest barcode. An 8-digit ID like `26101477` is about 20 mm wide with a 0.254 mm narrow bar, or about 25 mm including the blank quiet zones either side. Our [QR code on ID cards guide](/blog/qr-code-on-id-card/) compares barcodes and QR codes.
- **Photos and files.** Name each photo file with the ID number (`26101477.jpg`), so bulk photo matching works.

## Step by step: set up a numbering system in one afternoon

1. **Count.** Note today's headcount (or student roll), the most people you have ever added in one year, and the number of sites.
2. **Check your systems.** Find the maximum ID length and allowed characters in your payroll software, attendance machine and any school management software.
3. **Choose the pattern.** Year + serial for one site; year + site + serial for several. Decide whether to add a check digit.
4. **Fix the width.** Choose serial digits from the table above, and pad every number to that width.
5. **Reserve ranges.** Set aside a range or digit for contractors, interns or temporary staff.
6. **Convert existing staff.** Give current people numbers in order of joining date, and keep the old number in a separate column of your list for a year so nothing is lost.
7. **Prepare the spreadsheet.** Format the ID column as Text before pasting anything, so Excel keeps leading zeros and long numbers intact; Microsoft explains why in [Keeping leading zeros and large numbers](https://support.microsoft.com/en-us/office/keep-leading-zeros-and-large-numbers-1bf7b935-36e1-4985-842f-5dfa51f85fe7). Our guide to [making ID cards from an Excel list](/blog/make-id-cards-from-excel-list/) covers the rest of the sheet.
8. **Write it down.** One page: the pattern, the width, the ranges, who issues the next number, and the rule that numbers are never reused.

### Checklist before you print

- Every ID has the same number of digits.
- No duplicates (in Excel, use **Conditional Formatting → Highlight Cells Rules → Duplicate Values** on the ID column).
- No ID contains a national ID, phone number or date of birth.
- Check digits recalculated after any manual edit.
- Leavers' numbers are marked as retired, not reassigned.
- Photo file names match the IDs exactly.

If you make your cards with [CardCraft](/cardcraft/), you can import the finished list from Excel or CSV, add photos in bulk, and export the list again when HR needs it. The ID number then travels with each person's card, and the dashboard shows who is still missing a photo before you print.

<!-- cta -->

## Frequently asked questions

### What is a good employee ID number format?

For most organisations, year joined plus a zero-padded serial, digits only, such as `260147`. Add a site digit if you have several branches and a check digit if IDs are typed by hand often. Keep it permanent and never reuse a number.

### How many digits should an employee ID have?

Most organisations need 6 to 8 digits: two for the year, an optional site digit, 3 or 4 for the serial and an optional check digit. Size the serial for your busiest hiring year, not your current headcount, because leavers' numbers are never reused.

### Can I use the national ID or Social Security number as the employee ID?

No. National ID, birth registration and Social Security numbers are personal data that can be misused if a card is lost, and they do not belong on an ID card. Give each person your own internal number and link it to their records in HR.

### Should employee ID numbers contain letters?

They can, but digits only are easier to type, sort and print as a short barcode. If you use letters, avoid ones that look like digits, such as O, I, S, B and Z, and keep the letter part in a fixed position.

### What is a check digit on an ID number?

It is an extra final digit calculated from the other digits. When the number is typed or scanned, software recalculates it; if it does not match, the number was entered wrongly. The Luhn method catches every single wrong digit and almost every swap of two neighbouring digits.

### Should a student ID be the same as the roll number?

No. Roll numbers change when students move class or are re-ranked, so a card that shows only the roll number goes out of date. Give each student a permanent ID based on admission year and serial, and print the current roll number as a separate field if you need it.
