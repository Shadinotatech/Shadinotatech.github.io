---
title: ID Card Validity Date: How Long to Set It and How to Renew
description: How to set an ID card validity date: recommended periods by card type, how to write the date, Excel formulas to track expiry and a simple renewal-day workflow.
slug: id-card-expiry-and-renewal
date: 2026-12-12
updated: 2026-12-16
category: Workflows
keywords: id card validity date, id card expiry date, id card expiration date, id card renewal process, how long are employee id cards valid, valid until date on id card
image_alt: An ID card stands in desert sand beside a giant hourglass while the wind blows sand away and a tiny worker carries a brass gear
---

<div class="keytakeaways" markdown="1">
<b>Key takeaways</b>

- Every organisation card should carry a validity date. Without one, a card from a person who left three years ago looks exactly like a current one.
- Tie the date to something real: **the end of the academic session for students, the contract end for temporary staff, 1–3 years for permanent staff, the event's last day for passes**, and the same day for visitors.
- Print it in one unambiguous form, such as **"Valid until: 31 Dec 2027"**. Avoid `12/11/27`, which reads as two different dates depending on the country.
- Track expiry in your people list with one column and one formula, start renewals **30–60 days early**, and allow a short grace period only if new cards are late.
- Renew in batches on a fixed "renewal day": check details, retake old photos, print, swap old card for new, and destroy the old one.
</div>

A card without an expiry date never stops working. Former staff walk past the gate, last year's students still get the student discount, and nobody can tell an old card from a new one. Setting an ID card validity date fixes that, but only if the date is sensible and someone actually acts on it.

This guide gives you recommended periods for each card type, the clearest way to print the date, Excel formulas to calculate and track it, and a renewal workflow you can run in a single afternoon.

## Why should an ID card have a validity date?

A validity date turns a card from "proof that someone once belonged here" into "proof that they belong here now". It does four jobs:

1. **Access control.** A guard can refuse an expired card at a glance, without calling HR.
2. **Fresh photos.** Faces change. A card renewed every year or two keeps the photo recognisable, which matters most for children and teenagers.
3. **Correct details.** Renewal is the natural moment to fix a changed designation, class, phone number or blood group.
4. **Design updates.** If you change your logo or add a QR code, old cards drop out on their own as they expire.

There is no law that says your organisation's cards must expire. The choice is yours. But almost every institution that issues cards at scale uses a date. The University of Cambridge, for example, [calculates each card's expiry from the holder's student or staff record](https://help.uis.cam.ac.uk/service/accounts-passwords/university-cards/information-card-reps/university-card-expiry-dates), and caps visitor-type cards at three years.

## How long should an ID card be valid?

Match the period to how long the person's status is guaranteed, not to how long the plastic lasts. A laminated paper or PVC card can easily survive three years; the question is whether the holder's role will.

| Card type | Recommended validity | Date to print | Why |
|---|---|---|---|
| School student (Bangladesh, Jan–Dec year) | One academic year | 31 Dec of the current year | Class, section and roll change every January |
| College or university student | The session or the expected course end | Session end, e.g. "Session 2025–26" plus a date | Students stay for several years; the session tells staff which batch |
| Permanent employee | 1–3 years | A fixed date, e.g. 31 Dec, two years ahead | Long enough to avoid waste, short enough to refresh photos |
| Contract or temporary staff | Contract end, maximum 6–12 months | The contract end date | The card should die when the contract does |
| Factory worker | 1 year | 31 Dec, or the end of your audit cycle | High turnover; buyers' audits check that cards match the current roll |
| Hospital staff and interns | 1 year; interns to rotation end | Rotation or contract end | Restricted areas need tight control |
| Members (club, association, gym) | Membership period | The day the fee runs out | The card is proof of a paid membership |
| Event pass | The event | The event's last day | Nothing should outlive the event |
| Visitor pass | Same day | Today's date | Visitors are checked in and out daily |

Real policies fall in the same ranges. Saskatchewan's public service says its staff [photo ID cards can be valid for up to five years](https://taskroom.saskatchewan.ca/en/Manager-Resources/Managing-Employees/make-arrangements-for-a-new-employee-to-start/Photo-ID), while Yale caps [casual and temporary employee cards at six months](https://idcenter.yale.edu/id-cards/casualtemporary-employees). Cambridge gives permanent staff a ten-year card because it can switch access off electronically. If your cards are printed and checked by eye, shorter is safer.

> **Tip:** For a small office, one rule is easier to run than nine. "All staff cards expire on 31 December of the year after issue" means everyone renews on the same day, and nobody has to remember individual dates.

### Fixed date or rolling date?

You have two ways to set the date:

- **Fixed (common) date.** Everyone's card expires on the same day, such as 31 December. One renewal day, one print run, one design change. Best for schools, factories and most offices.
- **Rolling date.** Each card expires a set time after issue, such as two years from joining. Renewals spread through the year, so the workload stays small but never stops. Best for large organisations with continuous hiring, clubs with members joining every month, and anyone whose cards depend on contracts.

A practical middle path: issue new joiners a card that runs to the next common date, even if that is only a few months away, so everyone falls into the same cycle.

## How to write the validity date on the card

The format matters more than people think. `05/06/2027` means 5 June in Bangladesh and the UK but May 6 in the United States. A guard checking 300 cards at a gate will not stop to work it out.

| Format | Example | Verdict |
|---|---|---|
| Day, short month, year | Valid until: 31 Dec 2027 | Best for printed cards: unambiguous and short |
| ISO 8601 | Valid until: 2027-12-31 | Unambiguous; good for cards that are also read by machines |
| Session | Session: 2026–27 | Fine for students, but add a date if guards check it |
| Month and year | Valid until: Dec 2027 | Acceptable; means the last day of that month |
| All numbers | Valid until: 31/12/27 | Avoid: reads differently by country, and the two-digit year is easy to misread |

Use one wording on every card type. "Valid until" is the clearest English label; "Expiry" and "Expires" also work. For Bangla cards, "মেয়াদ: ৩১ ডিসেম্বর ২০২৭ পর্যন্ত" reads naturally; our guide to [bilingual Bangla and English ID cards](/blog/bilingual-id-card-bangla-english/) covers fonts and numerals.

Where to put it:

- **Front**, near the ID number, if guards check the date at a gate. Bold the label, not the date.
- **Back**, in the validity line under the contact block, if the date is only checked occasionally. Our guide to [what to put on the back of an ID card](/blog/what-to-put-on-the-back-of-an-id-card/) shows the full layout.
- **Colour band**, if you want the year visible from a distance. Change the band colour each year (for example blue for 2026, green for 2027) so an old card stands out across a room.

## Calculate and track expiry dates in Excel

Keep the validity date as a column in the same list you use to make the cards. One column, two formulas, and you always know what is coming up.

Suppose column C holds the issue date and column D the validity date.

| You want | Formula in D2 | Result for issue date 15 Mar 2026 |
|---|---|---|
| Exactly two years after issue | `=EDATE(C2,24)` | 15 Mar 2028 |
| End of the month, one year later | `=EOMONTH(C2,12)` | 31 Mar 2027 |
| 31 December of next year | `=DATE(YEAR(C2)+1,12,31)` | 31 Dec 2027 |
| Contract end (from column F) | `=F2` | Whatever the contract says |

Then add a status column E:

```
=IF(D2<TODAY(),"Expired",IF(D2-TODAY()<=30,"Renew now",IF(D2-TODAY()<=60,"Renew soon","OK")))
```

Filter column E on "Renew now" and "Renew soon" and you have your renewal list. Add conditional formatting (red for "Expired", amber for "Renew now") so the list reads at a glance. Format column D as a date, not text, or the formulas will fail; our guide to [making ID cards from an Excel list](/blog/make-id-cards-from-excel-list/) explains how to keep dates and ID numbers from being mangled on import.

## When should renewal start?

Start early enough that new cards are in hands before the old ones expire. For a printed card made in-house, 30 days is usually enough. If cards go to an outside print shop, or you need to collect new photos from hundreds of students, start at 60 days.

<figure>
<svg viewBox="0 0 920 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline of an ID card renewal: list cards 60 days before expiry, collect photos and send notices at 30 days, hold renewal day about 14 days before expiry, the expiry date, and the end of a 14-day grace period">
<rect width="920" height="300" rx="18" fill="#0f0f12"/>
<text x="40" y="44" fill="#f4f4f5" font-size="18" font-weight="600" font-family="sans-serif">Renewal timeline for one batch of cards</text>
<line x1="60" y1="150" x2="860" y2="150" stroke="#3a3a44" stroke-width="4"/>
<rect x="560" y="140" width="160" height="20" fill="#8b9cff" opacity="0.25"/>
<g font-family="sans-serif">
<circle cx="80" cy="150" r="10" fill="#8b9cff"/>
<text x="80" y="118" fill="#8b9cff" font-size="15" text-anchor="middle" font-weight="600">−60 days</text>
<text x="80" y="188" fill="#d4d4d8" font-size="13" text-anchor="middle">Pull the</text>
<text x="80" y="205" fill="#d4d4d8" font-size="13" text-anchor="middle">renewal list</text>
<circle cx="320" cy="150" r="10" fill="#8b9cff"/>
<text x="320" y="118" fill="#8b9cff" font-size="15" text-anchor="middle" font-weight="600">−30 days</text>
<text x="320" y="188" fill="#d4d4d8" font-size="13" text-anchor="middle">Notify holders,</text>
<text x="320" y="205" fill="#d4d4d8" font-size="13" text-anchor="middle">collect new photos</text>
<circle cx="448" cy="150" r="12" fill="#4fe3c1"/>
<text x="448" y="118" fill="#4fe3c1" font-size="15" text-anchor="middle" font-weight="600">−14 days</text>
<text x="448" y="188" fill="#d4d4d8" font-size="13" text-anchor="middle">Renewal day:</text>
<text x="448" y="205" fill="#d4d4d8" font-size="13" text-anchor="middle">print and swap</text>
<circle cx="560" cy="150" r="10" fill="#f4f4f5"/>
<text x="560" y="118" fill="#f4f4f5" font-size="15" text-anchor="middle" font-weight="600">Expiry</text>
<text x="560" y="188" fill="#d4d4d8" font-size="13" text-anchor="middle">Old cards</text>
<text x="560" y="205" fill="#d4d4d8" font-size="13" text-anchor="middle">stop working</text>
<circle cx="672" cy="150" r="10" fill="#8b9cff"/>
<text x="672" y="118" fill="#8b9cff" font-size="15" text-anchor="middle" font-weight="600">+14 days</text>
<text x="672" y="188" fill="#d4d4d8" font-size="13" text-anchor="middle">Grace period ends</text>
<text x="672" y="205" fill="#d4d4d8" font-size="13" text-anchor="middle">(if cards are late)</text>
<text x="40" y="262" fill="#a1a1aa" font-size="13">Spacing is proportional to days. Shorten the whole timeline to 30 days for small in-house print runs.</text>
</g>
</svg>
<figcaption>A 60-day renewal timeline. The shaded stretch after expiry is an optional grace period, not a default.</figcaption>
</figure>

### Should there be a grace period?

Only as an exception. If the new cards are delayed, announce a short grace period (one or two weeks) in writing, with an end date, and tell the gate staff. Do not make it a standing rule, or the printed date stops meaning anything. A better fix is to start renewal earlier next time.

## The renewal-day workflow

Renewing cards one by one, whenever someone remembers, wastes time and leaves gaps. Run renewal as a batch instead. This is the procedure we suggest for a school, office or factory:

1. **Pull the list.** Filter your people list for cards expiring in the next 60 days. Remove people who have left; they get no new card.
2. **Check details.** Send each department or class teacher their part of the list to confirm name spelling, designation or class, phone number and blood group. Give a two-day deadline.
3. **Retake old photos.** Replace any photo older than the card period, and every student photo each year. A plain wall and window light are enough; see our guide to [taking ID card photos with a phone](/blog/how-to-take-id-card-photo-with-phone/).
4. **Update the design once.** Change the validity date, the year colour band and any new signature or logo in the template, not card by card.
5. **Print a proof.** Print one A4 sheet, check the date on three random cards, and only then print the batch.
6. **Swap, do not add.** Hand out each new card only in exchange for the old one. Tick names off the list as you go.
7. **Destroy old cards.** Cut them through the photo and the ID number before binning. A whole expired card in a dustbin is a ready-made fake.
8. **Follow up absentees.** Keep a short "not collected" list and close it within a week.

> **Tip:** Schedule renewal day when people are actually present: the first week of the school year, the week after a factory's annual leave, or the day of a staff meeting.

## Renewal checklist

Use this before you print a renewal batch:

- Every card in the batch has the **same validity date** (or the correct contract date).
- The date is written as **"Valid until: DD Mon YYYY"**, not all numbers.
- Leavers have been **removed** from the list and their old cards collected.
- **Photos** older than the card period have been replaced.
- Names, designations, classes and phone numbers have been **confirmed** by a department head or teacher.
- The **year colour band** (if used) has changed.
- The **authorised signature** belongs to someone still in that post.
- One **proof sheet** has been printed and checked.
- Gate or reception staff know the **new date** and any grace period.
- Old cards will be **collected and destroyed**, not left with the holder.

## What about lost and replacement cards?

A replacement card for a lost one should carry **the same validity date as the card it replaces**, not a fresh two-year period. Otherwise someone who "loses" a card gets a longer validity than everyone else, and your common renewal date breaks.

Record the loss in your list (a "Replaced on" column is enough) and, if guards keep a printed list of valid ID numbers, mark the old card as cancelled. If your cards carry a QR code that opens a verification page, the old code should show as invalid; our article on [QR codes on ID cards](/blog/qr-code-on-id-card/) explains how that works.

Most organisations charge a small replacement fee for lost cards, mainly to encourage care; our [lost ID card replacement policy](/blog/lost-id-card-replacement-policy/) guide has a fee table and a copy-ready template. Expiry renewals are normally free, because the organisation chose the date.

## Doing it in CardCraft

If you keep your people in [CardCraft](/cardcraft/), each card carries its validity date, and the dashboard shows which cards are expiring in the next 30 days, so the renewal list is already made. You can export the list to Excel, update photos (one by one or in bulk), change the date and template once, and print the new batch on A4 sheets with cut marks.

<!-- cta -->

## Frequently asked questions

### How long is an employee ID card valid?

There is no fixed rule for an organisation's own cards; you choose. One to three years is the most common range for permanent staff, and temporary or contract staff should get a card that ends with their contract. Shorter periods keep photos and details current; longer ones save printing.

### Do ID cards need an expiry date?

It is not legally required for an organisation's own staff, student or member cards, but it is strongly recommended. Without a date, an old card from someone who has left looks identical to a valid one, and you have no regular moment to update photos and details.

### What date should be printed on a student ID card?

For schools that run a January to December academic year, print 31 December of the current year. For colleges and universities, print the session (for example 2025–26) and the session's end date, or the expected course end if you issue one card for the whole programme.

### What happens when an ID card expires?

The card should no longer be accepted for entry, discounts or services. The holder returns it and receives a renewed card if they are still a member of the organisation. If new cards are delayed, announce a short, dated grace period rather than ignoring the expiry.

### Should a replacement card get a new validity date?

No. A replacement for a lost or damaged card should keep the original validity date, so everyone stays on the same renewal cycle. Only a full renewal sets a new date.

### Can I extend an ID card's validity with a sticker?

You can, and some schools use a dated year sticker on the back, but stickers are easy to copy or move between cards. If you do it, use a sticker that is hard to remove cleanly, sign it, and plan a full reprint within the next cycle.
