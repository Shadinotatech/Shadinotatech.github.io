---
title: QR Code on ID Card: What to Encode, Size and Placement
description: How to put a QR code on an ID card: what to encode (and never encode), exact size in mm and pixels at 300 DPI, QR vs barcode, verification and scan tests.
slug: qr-code-on-id-card
date: 2026-11-29
updated: 2026-12-17
category: Design
keywords: qr code on id card, id card with qr code, barcode on id card, id card verification, qr code size on id card, qr code for staff attendance
image_alt: Tiny builders with cranes and cubes work around the back of an ID card with a QR code, beside the words Scan Me Right
---

<div class="keytakeaways" markdown="1">
<b>Key takeaways</b>

- **Encode as little as possible.** The best QR code on an ID card holds only the card number (for attendance or library scanners) or a short link to a verification page you control. Never put a phone number, address, date of birth or a full record in it: any phone camera can read it.
- **Size it by module, not by guesswork.** Make each QR "square" (module) at least about 0.5 mm, which is 6 px at 300 DPI. A card number fits in a 21 × 21 code that is only 10.7 mm wide; a short link needs about 13–15 mm.
- **Keep a 4-module white margin** (about 2 mm) on every side, print black on white, and do not shrink the file after export.
- **QR or barcode?** Use a 1D barcode (Code 128) if you already have laser scanners at the gate or library; use a QR code if phones will do the scanning or you want a verification link.
- **A QR code does not stop fakes by itself.** It can be photocopied. It only helps when it opens a live page on your own domain that shows the holder's photo and whether the card is still valid.
</div>

A QR code on an ID card goes wrong in three usual ways: it is stuffed with personal details, printed too small for phones to read, or points to a free generator link that stops working next year.

This guide shows what to put in a QR code on an ID card, how big to print it in mm and pixels, when a plain barcode is the better choice, and how to set up verification and bulk printing for a whole school, office or factory.

## What should a QR code on an ID card contain?

A QR code is just text drawn as squares. Anyone who points a phone at it sees that text, and they can photograph the card and read it later. So the rule is simple: **put only what you would be happy to print in plain text on the back.**

These are the common choices, with the QR version (grid size) we got when encoding a realistic example at error-correction level M:

| What you encode | Example | QR version (grid) | Good for | Risk |
|---|---|---|---|---|
| Card or member number only | `EMP-2026-0147` | 1 (21 × 21) | Attendance, library, canteen, event check-in with your own app or scanner | Low: the number is usually printed on the card anyway |
| Short verification link | `https://x.example/v/7KQ2M9` | 2 (25 × 25) | Guards, clients or parents checking a card is genuine | Low, if the token is random and the page shows little |
| Longer link (about 40 characters) | `https://verify.example.org/s/2026-0147-K7` | 3 (29 × 29) | Same, when you cannot use a short domain | Low, but needs a bigger code |
| Contact card (vCard) with name, email, company, title | 6–7 lines of text | 7 (45 × 45) | Sales staff, conference speakers | Medium: personal data is readable by anyone |
| Full record (address, date of birth, guardian, blood group) | Many lines | Larger than 45 × 45 | Nothing. Do not do this | High: the card becomes a data leak |

A bigger grid means smaller squares at the same printed width, and small squares are what make codes fail. For most organisations the answer is one of the first two rows: the student or staff ID for attendance, or a verification link for staff who visit clients, [NGO field workers](/blog/ngo-id-card/) and security guards.

## How big should a QR code be on an ID card?

The reliable way to size a QR code is to decide how big each module (one small square) must be, then multiply by the number of modules in the grid.

On a card that is scanned with a phone at 10–20 cm, we work with **a minimum module size of about 0.5 mm**. That is our own working rule for home inkjet and print-shop laser output, where ink spreads a little and cheap phone cameras need clean edges; treat it as a safe floor, not a standard. A common guideline from QR generators is a scan distance of about 10 times the code's width, which gives the same answer: a 15 mm code reads comfortably at around 15 cm.

At 300 DPI one pixel is 0.0847 mm, so a 0.5 mm module is 5.9 px. Round it to **6 px (0.508 mm)** so every module is a whole number of pixels and the edges stay sharp. That gives this table:

| QR version | Grid | Typical content | Code width at 6 px/module | Width in mm | With 4-module quiet zone |
|---|---|---|---|---|---|
| 1 | 21 × 21 | Card number up to about 20 letters and digits | 126 px | 10.7 mm | 14.7 mm |
| 2 | 25 × 25 | Short link (up to about 26 characters) | 150 px | 12.7 mm | 16.8 mm |
| 3 | 29 × 29 | Link of about 40 characters | 174 px | 14.7 mm | 18.8 mm |
| 4 | 33 × 33 | Link of about 60 characters | 198 px | 16.8 mm | 20.8 mm |
| 7 | 45 × 45 | Small vCard | 270 px | 22.9 mm | 26.9 mm |

Widths are modules × 6 px ÷ 300 × 25.4; versions are what an encoder chose for our examples at level M, so your data may land one version up or down. Two things follow:

- **The "15 mm" rule you see in many guides works only for short content.** A card number or short link fits in 15 mm with room to spare. A vCard does not: at 15 mm its modules would be 0.33 mm, which is where scanning starts to fail on worn cards.
- **On a CR80 card (85.6 × 54 mm) the realistic range is 12–18 mm** for the code itself. Above about 20 mm it starts to crowd out the return text and signature on the back. See our [ID card size guide](/blog/id-card-size-cr80-mm-inches-pixels/) for the full card dimensions and safe zone.

<figure>
<svg viewBox="0 0 800 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Two CR80 card backs drawn to scale at 4 pixels per millimetre, each with a 16 millimetre QR code. On the left the code holds only a card number, a 21 by 21 grid with large 0.76 millimetre squares. On the right the code holds a full contact card, a 45 by 45 grid with tiny 0.36 millimetre squares that are much harder to scan.">
<rect width="800" height="330" fill="#0f0f12"/>
<g font-family="sans-serif">
<g transform="translate(30,40)">
<rect width="342" height="216" rx="13" fill="#ffffff"/>
<rect x="12" y="12" width="318" height="192" rx="4" fill="none" stroke="#4fe3c1" stroke-dasharray="4 4"/>
<rect x="24" y="26" width="190" height="9" rx="2" fill="#3f3f46"/>
<rect x="24" y="46" width="160" height="7" rx="2" fill="#a1a1aa"/>
<rect x="24" y="60" width="175" height="7" rx="2" fill="#a1a1aa"/>
<rect x="24" y="74" width="120" height="7" rx="2" fill="#a1a1aa"/>
<rect x="24" y="150" width="120" height="1" fill="#3f3f46"/>
<text x="84" y="164" font-size="9" fill="#27272a" text-anchor="middle">Authorised signature</text>
<rect x="246" y="102" width="80" height="80" fill="none" stroke="#8b9cff" stroke-dasharray="3 3"/>
<g transform="translate(254,110)" fill="#000000"><path d="M0.00 0.00h21.33v3.05h-21.33zM24.38 0.00h3.05v3.05h-3.05zM33.52 0.00h3.05v3.05h-3.05zM42.67 0.00h21.33v3.05h-21.33zM0.00 3.05h3.05v3.05h-3.05zM18.29 3.05h3.05v3.05h-3.05zM24.38 3.05h12.19v3.05h-12.19zM42.67 3.05h3.05v3.05h-3.05zM60.95 3.05h3.05v3.05h-3.05zM0.00 6.10h3.05v3.05h-3.05zM6.10 6.10h9.14v3.05h-9.14zM18.29 6.10h3.05v3.05h-3.05zM24.38 6.10h3.05v3.05h-3.05zM30.48 6.10h9.14v3.05h-9.14zM42.67 6.10h3.05v3.05h-3.05zM48.76 6.10h9.14v3.05h-9.14zM60.95 6.10h3.05v3.05h-3.05zM0.00 9.14h3.05v3.05h-3.05zM6.10 9.14h9.14v3.05h-9.14zM18.29 9.14h3.05v3.05h-3.05zM27.43 9.14h9.14v3.05h-9.14zM42.67 9.14h3.05v3.05h-3.05zM48.76 9.14h9.14v3.05h-9.14zM60.95 9.14h3.05v3.05h-3.05zM0.00 12.19h3.05v3.05h-3.05zM6.10 12.19h9.14v3.05h-9.14zM18.29 12.19h3.05v3.05h-3.05zM24.38 12.19h3.05v3.05h-3.05zM30.48 12.19h3.05v3.05h-3.05zM36.57 12.19h3.05v3.05h-3.05zM42.67 12.19h3.05v3.05h-3.05zM48.76 12.19h9.14v3.05h-9.14zM60.95 12.19h3.05v3.05h-3.05zM0.00 15.24h3.05v3.05h-3.05zM18.29 15.24h3.05v3.05h-3.05zM33.52 15.24h6.10v3.05h-6.10zM42.67 15.24h3.05v3.05h-3.05zM60.95 15.24h3.05v3.05h-3.05zM0.00 18.29h21.33v3.05h-21.33zM24.38 18.29h3.05v3.05h-3.05zM30.48 18.29h3.05v3.05h-3.05zM36.57 18.29h3.05v3.05h-3.05zM42.67 18.29h21.33v3.05h-21.33zM33.52 21.33h6.10v3.05h-6.10zM0.00 24.38h3.05v3.05h-3.05zM9.14 24.38h24.38v3.05h-24.38zM36.57 24.38h6.10v3.05h-6.10zM48.76 24.38h3.05v3.05h-3.05zM54.86 24.38h9.14v3.05h-9.14zM3.05 27.43h3.05v3.05h-3.05zM15.24 27.43h3.05v3.05h-3.05zM24.38 27.43h3.05v3.05h-3.05zM30.48 27.43h3.05v3.05h-3.05zM36.57 27.43h9.14v3.05h-9.14zM48.76 27.43h3.05v3.05h-3.05zM60.95 27.43h3.05v3.05h-3.05zM0.00 30.48h6.10v3.05h-6.10zM9.14 30.48h6.10v3.05h-6.10zM18.29 30.48h3.05v3.05h-3.05zM27.43 30.48h3.05v3.05h-3.05zM45.71 30.48h3.05v3.05h-3.05zM54.86 30.48h6.10v3.05h-6.10zM6.10 33.52h9.14v3.05h-9.14zM27.43 33.52h9.14v3.05h-9.14zM45.71 33.52h12.19v3.05h-12.19zM6.10 36.57h9.14v3.05h-9.14zM18.29 36.57h3.05v3.05h-3.05zM24.38 36.57h3.05v3.05h-3.05zM39.62 36.57h3.05v3.05h-3.05zM48.76 36.57h3.05v3.05h-3.05zM54.86 36.57h6.10v3.05h-6.10zM24.38 39.62h30.48v3.05h-30.48zM57.90 39.62h3.05v3.05h-3.05zM0.00 42.67h21.33v3.05h-21.33zM24.38 42.67h6.10v3.05h-6.10zM36.57 42.67h3.05v3.05h-3.05zM42.67 42.67h9.14v3.05h-9.14zM54.86 42.67h9.14v3.05h-9.14zM0.00 45.71h3.05v3.05h-3.05zM18.29 45.71h3.05v3.05h-3.05zM24.38 45.71h15.24v3.05h-15.24zM45.71 45.71h3.05v3.05h-3.05zM54.86 45.71h3.05v3.05h-3.05zM0.00 48.76h3.05v3.05h-3.05zM6.10 48.76h9.14v3.05h-9.14zM18.29 48.76h3.05v3.05h-3.05zM24.38 48.76h15.24v3.05h-15.24zM42.67 48.76h3.05v3.05h-3.05zM54.86 48.76h9.14v3.05h-9.14zM0.00 51.81h3.05v3.05h-3.05zM6.10 51.81h9.14v3.05h-9.14zM18.29 51.81h3.05v3.05h-3.05zM24.38 51.81h6.10v3.05h-6.10zM33.52 51.81h6.10v3.05h-6.10zM48.76 51.81h3.05v3.05h-3.05zM54.86 51.81h3.05v3.05h-3.05zM0.00 54.86h3.05v3.05h-3.05zM6.10 54.86h9.14v3.05h-9.14zM18.29 54.86h3.05v3.05h-3.05zM39.62 54.86h15.24v3.05h-15.24zM57.90 54.86h6.10v3.05h-6.10zM0.00 57.90h3.05v3.05h-3.05zM18.29 57.90h3.05v3.05h-3.05zM27.43 57.90h6.10v3.05h-6.10zM39.62 57.90h12.19v3.05h-12.19zM57.90 57.90h3.05v3.05h-3.05zM0.00 60.95h21.33v3.05h-21.33zM24.38 60.95h3.05v3.05h-3.05zM30.48 60.95h6.10v3.05h-6.10zM39.62 60.95h3.05v3.05h-3.05zM45.71 60.95h6.10v3.05h-6.10zM54.86 60.95h6.10v3.05h-6.10z"/></g>
<text x="286" y="196" font-size="9" fill="#4f5bd5" text-anchor="middle">16 mm + quiet zone</text>
</g>
<text x="201" y="284" font-size="13" fill="#e4e4e7" text-anchor="middle">Card number only: 21 × 21 grid</text>
<text x="201" y="302" font-size="11" fill="#a1a1aa" text-anchor="middle">Squares 0.76 mm wide: scans fast, survives scratches</text>
<g transform="translate(428,40)">
<rect width="342" height="216" rx="13" fill="#ffffff"/>
<rect x="12" y="12" width="318" height="192" rx="4" fill="none" stroke="#4fe3c1" stroke-dasharray="4 4"/>
<rect x="24" y="26" width="190" height="9" rx="2" fill="#3f3f46"/>
<rect x="24" y="46" width="160" height="7" rx="2" fill="#a1a1aa"/>
<rect x="24" y="60" width="175" height="7" rx="2" fill="#a1a1aa"/>
<rect x="24" y="74" width="120" height="7" rx="2" fill="#a1a1aa"/>
<rect x="24" y="150" width="120" height="1" fill="#3f3f46"/>
<text x="84" y="164" font-size="9" fill="#27272a" text-anchor="middle">Authorised signature</text>
<rect x="246" y="102" width="80" height="80" fill="none" stroke="#8b9cff" stroke-dasharray="3 3"/>
<g transform="translate(254,110)" fill="#000000"><path d="M0.00 0.00h9.96v1.42h-9.96zM11.38 0.00h1.42v1.42h-1.42zM14.22 0.00h1.42v1.42h-1.42zM22.76 0.00h1.42v1.42h-1.42zM25.60 0.00h2.84v1.42h-2.84zM34.13 0.00h1.42v1.42h-1.42zM41.24 0.00h4.27v1.42h-4.27zM46.93 0.00h1.42v1.42h-1.42zM51.20 0.00h1.42v1.42h-1.42zM54.04 0.00h9.96v1.42h-9.96zM0.00 1.42h1.42v1.42h-1.42zM8.53 1.42h1.42v1.42h-1.42zM11.38 1.42h1.42v1.42h-1.42zM14.22 1.42h2.84v1.42h-2.84zM19.91 1.42h2.84v1.42h-2.84zM25.60 1.42h5.69v1.42h-5.69zM36.98 1.42h4.27v1.42h-4.27zM44.09 1.42h2.84v1.42h-2.84zM49.78 1.42h1.42v1.42h-1.42zM54.04 1.42h1.42v1.42h-1.42zM62.58 1.42h1.42v1.42h-1.42zM0.00 2.84h1.42v1.42h-1.42zM2.84 2.84h4.27v1.42h-4.27zM8.53 2.84h1.42v1.42h-1.42zM12.80 2.84h2.84v1.42h-2.84zM19.91 2.84h1.42v1.42h-1.42zM22.76 2.84h2.84v1.42h-2.84zM28.44 2.84h4.27v1.42h-4.27zM34.13 2.84h1.42v1.42h-1.42zM41.24 2.84h1.42v1.42h-1.42zM44.09 2.84h1.42v1.42h-1.42zM49.78 2.84h1.42v1.42h-1.42zM54.04 2.84h1.42v1.42h-1.42zM56.89 2.84h4.27v1.42h-4.27zM62.58 2.84h1.42v1.42h-1.42zM0.00 4.27h1.42v1.42h-1.42zM2.84 4.27h4.27v1.42h-4.27zM8.53 4.27h1.42v1.42h-1.42zM11.38 4.27h1.42v1.42h-1.42zM14.22 4.27h1.42v1.42h-1.42zM24.18 4.27h2.84v1.42h-2.84zM28.44 4.27h1.42v1.42h-1.42zM31.29 4.27h1.42v1.42h-1.42zM36.98 4.27h1.42v1.42h-1.42zM41.24 4.27h2.84v1.42h-2.84zM49.78 4.27h2.84v1.42h-2.84zM54.04 4.27h1.42v1.42h-1.42zM56.89 4.27h4.27v1.42h-4.27zM62.58 4.27h1.42v1.42h-1.42zM0.00 5.69h1.42v1.42h-1.42zM2.84 5.69h4.27v1.42h-4.27zM8.53 5.69h1.42v1.42h-1.42zM15.64 5.69h2.84v1.42h-2.84zM19.91 5.69h1.42v1.42h-1.42zM22.76 5.69h1.42v1.42h-1.42zM25.60 5.69h17.07v1.42h-17.07zM45.51 5.69h7.11v1.42h-7.11zM54.04 5.69h1.42v1.42h-1.42zM56.89 5.69h4.27v1.42h-4.27zM62.58 5.69h1.42v1.42h-1.42zM0.00 7.11h1.42v1.42h-1.42zM8.53 7.11h1.42v1.42h-1.42zM12.80 7.11h2.84v1.42h-2.84zM18.49 7.11h4.27v1.42h-4.27zM27.02 7.11h2.84v1.42h-2.84zM34.13 7.11h2.84v1.42h-2.84zM38.40 7.11h1.42v1.42h-1.42zM41.24 7.11h2.84v1.42h-2.84zM46.93 7.11h1.42v1.42h-1.42zM54.04 7.11h1.42v1.42h-1.42zM62.58 7.11h1.42v1.42h-1.42zM0.00 8.53h9.96v1.42h-9.96zM11.38 8.53h1.42v1.42h-1.42zM14.22 8.53h1.42v1.42h-1.42zM17.07 8.53h1.42v1.42h-1.42zM19.91 8.53h1.42v1.42h-1.42zM22.76 8.53h1.42v1.42h-1.42zM25.60 8.53h1.42v1.42h-1.42zM28.44 8.53h1.42v1.42h-1.42zM31.29 8.53h1.42v1.42h-1.42zM34.13 8.53h1.42v1.42h-1.42zM36.98 8.53h1.42v1.42h-1.42zM39.82 8.53h1.42v1.42h-1.42zM42.67 8.53h1.42v1.42h-1.42zM45.51 8.53h1.42v1.42h-1.42zM48.36 8.53h1.42v1.42h-1.42zM51.20 8.53h1.42v1.42h-1.42zM54.04 8.53h9.96v1.42h-9.96zM11.38 9.96h2.84v1.42h-2.84zM15.64 9.96h1.42v1.42h-1.42zM19.91 9.96h2.84v1.42h-2.84zM27.02 9.96h2.84v1.42h-2.84zM34.13 9.96h1.42v1.42h-1.42zM38.40 9.96h2.84v1.42h-2.84zM42.67 9.96h1.42v1.42h-1.42zM0.00 11.38h1.42v1.42h-1.42zM2.84 11.38h2.84v1.42h-2.84zM7.11 11.38h4.27v1.42h-4.27zM12.80 11.38h1.42v1.42h-1.42zM15.64 11.38h2.84v1.42h-2.84zM21.33 11.38h2.84v1.42h-2.84zM27.02 11.38h11.38v1.42h-11.38zM39.82 11.38h1.42v1.42h-1.42zM46.93 11.38h2.84v1.42h-2.84zM51.20 11.38h1.42v1.42h-1.42zM54.04 11.38h1.42v1.42h-1.42zM58.31 11.38h1.42v1.42h-1.42zM61.16 11.38h2.84v1.42h-2.84zM0.00 12.80h5.69v1.42h-5.69zM11.38 12.80h1.42v1.42h-1.42zM14.22 12.80h1.42v1.42h-1.42zM17.07 12.80h1.42v1.42h-1.42zM19.91 12.80h1.42v1.42h-1.42zM24.18 12.80h2.84v1.42h-2.84zM29.87 12.80h2.84v1.42h-2.84zM34.13 12.80h1.42v1.42h-1.42zM38.40 12.80h5.69v1.42h-5.69zM49.78 12.80h2.84v1.42h-2.84zM55.47 12.80h4.27v1.42h-4.27zM5.69 14.22h1.42v1.42h-1.42zM8.53 14.22h1.42v1.42h-1.42zM11.38 14.22h1.42v1.42h-1.42zM15.64 14.22h2.84v1.42h-2.84zM22.76 14.22h4.27v1.42h-4.27zM28.44 14.22h1.42v1.42h-1.42zM31.29 14.22h2.84v1.42h-2.84zM35.56 14.22h1.42v1.42h-1.42zM38.40 14.22h5.69v1.42h-5.69zM45.51 14.22h2.84v1.42h-2.84zM49.78 14.22h1.42v1.42h-1.42zM52.62 14.22h1.42v1.42h-1.42zM55.47 14.22h8.53v1.42h-8.53zM0.00 15.64h1.42v1.42h-1.42zM4.27 15.64h1.42v1.42h-1.42zM9.96 15.64h1.42v1.42h-1.42zM14.22 15.64h1.42v1.42h-1.42zM17.07 15.64h5.69v1.42h-5.69zM28.44 15.64h4.27v1.42h-4.27zM38.40 15.64h2.84v1.42h-2.84zM42.67 15.64h2.84v1.42h-2.84zM61.16 15.64h2.84v1.42h-2.84zM1.42 17.07h1.42v1.42h-1.42zM4.27 17.07h1.42v1.42h-1.42zM7.11 17.07h2.84v1.42h-2.84zM11.38 17.07h1.42v1.42h-1.42zM18.49 17.07h1.42v1.42h-1.42zM21.33 17.07h5.69v1.42h-5.69zM28.44 17.07h2.84v1.42h-2.84zM32.71 17.07h2.84v1.42h-2.84zM36.98 17.07h1.42v1.42h-1.42zM44.09 17.07h1.42v1.42h-1.42zM46.93 17.07h2.84v1.42h-2.84zM51.20 17.07h2.84v1.42h-2.84zM58.31 17.07h1.42v1.42h-1.42zM1.42 18.49h1.42v1.42h-1.42zM4.27 18.49h2.84v1.42h-2.84zM9.96 18.49h1.42v1.42h-1.42zM14.22 18.49h1.42v1.42h-1.42zM18.49 18.49h9.96v1.42h-9.96zM34.13 18.49h4.27v1.42h-4.27zM39.82 18.49h1.42v1.42h-1.42zM45.51 18.49h2.84v1.42h-2.84zM49.78 18.49h1.42v1.42h-1.42zM52.62 18.49h2.84v1.42h-2.84zM56.89 18.49h4.27v1.42h-4.27zM0.00 19.91h1.42v1.42h-1.42zM2.84 19.91h7.11v1.42h-7.11zM12.80 19.91h2.84v1.42h-2.84zM19.91 19.91h4.27v1.42h-4.27zM27.02 19.91h2.84v1.42h-2.84zM31.29 19.91h1.42v1.42h-1.42zM35.56 19.91h2.84v1.42h-2.84zM45.51 19.91h5.69v1.42h-5.69zM54.04 19.91h1.42v1.42h-1.42zM56.89 19.91h1.42v1.42h-1.42zM59.73 19.91h2.84v1.42h-2.84zM1.42 21.33h1.42v1.42h-1.42zM7.11 21.33h1.42v1.42h-1.42zM9.96 21.33h1.42v1.42h-1.42zM14.22 21.33h1.42v1.42h-1.42zM19.91 21.33h1.42v1.42h-1.42zM22.76 21.33h5.69v1.42h-5.69zM29.87 21.33h1.42v1.42h-1.42zM32.71 21.33h1.42v1.42h-1.42zM36.98 21.33h4.27v1.42h-4.27zM42.67 21.33h1.42v1.42h-1.42zM51.20 21.33h1.42v1.42h-1.42zM56.89 21.33h5.69v1.42h-5.69zM0.00 22.76h17.07v1.42h-17.07zM18.49 22.76h2.84v1.42h-2.84zM27.02 22.76h2.84v1.42h-2.84zM38.40 22.76h1.42v1.42h-1.42zM41.24 22.76h7.11v1.42h-7.11zM49.78 22.76h1.42v1.42h-1.42zM52.62 22.76h1.42v1.42h-1.42zM55.47 22.76h1.42v1.42h-1.42zM58.31 22.76h5.69v1.42h-5.69zM1.42 24.18h2.84v1.42h-2.84zM7.11 24.18h1.42v1.42h-1.42zM9.96 24.18h4.27v1.42h-4.27zM17.07 24.18h7.11v1.42h-7.11zM27.02 24.18h1.42v1.42h-1.42zM29.87 24.18h1.42v1.42h-1.42zM34.13 24.18h1.42v1.42h-1.42zM38.40 24.18h1.42v1.42h-1.42zM41.24 24.18h1.42v1.42h-1.42zM44.09 24.18h7.11v1.42h-7.11zM55.47 24.18h2.84v1.42h-2.84zM62.58 24.18h1.42v1.42h-1.42zM0.00 25.60h1.42v1.42h-1.42zM2.84 25.60h1.42v1.42h-1.42zM5.69 25.60h12.80v1.42h-12.80zM19.91 25.60h2.84v1.42h-2.84zM25.60 25.60h1.42v1.42h-1.42zM29.87 25.60h5.69v1.42h-5.69zM39.82 25.60h5.69v1.42h-5.69zM48.36 25.60h2.84v1.42h-2.84zM54.04 25.60h1.42v1.42h-1.42zM59.73 25.60h1.42v1.42h-1.42zM2.84 27.02h2.84v1.42h-2.84zM7.11 27.02h1.42v1.42h-1.42zM11.38 27.02h2.84v1.42h-2.84zM18.49 27.02h1.42v1.42h-1.42zM24.18 27.02h1.42v1.42h-1.42zM27.02 27.02h2.84v1.42h-2.84zM34.13 27.02h1.42v1.42h-1.42zM36.98 27.02h1.42v1.42h-1.42zM41.24 27.02h2.84v1.42h-2.84zM49.78 27.02h1.42v1.42h-1.42zM52.62 27.02h1.42v1.42h-1.42zM56.89 27.02h1.42v1.42h-1.42zM62.58 27.02h1.42v1.42h-1.42zM2.84 28.44h1.42v1.42h-1.42zM5.69 28.44h7.11v1.42h-7.11zM14.22 28.44h1.42v1.42h-1.42zM17.07 28.44h1.42v1.42h-1.42zM21.33 28.44h4.27v1.42h-4.27zM28.44 28.44h7.11v1.42h-7.11zM36.98 28.44h4.27v1.42h-4.27zM42.67 28.44h1.42v1.42h-1.42zM46.93 28.44h1.42v1.42h-1.42zM49.78 28.44h8.53v1.42h-8.53zM62.58 28.44h1.42v1.42h-1.42zM0.00 29.87h2.84v1.42h-2.84zM4.27 29.87h2.84v1.42h-2.84zM11.38 29.87h1.42v1.42h-1.42zM14.22 29.87h4.27v1.42h-4.27zM19.91 29.87h2.84v1.42h-2.84zM28.44 29.87h1.42v1.42h-1.42zM34.13 29.87h2.84v1.42h-2.84zM38.40 29.87h1.42v1.42h-1.42zM41.24 29.87h2.84v1.42h-2.84zM46.93 29.87h1.42v1.42h-1.42zM49.78 29.87h2.84v1.42h-2.84zM56.89 29.87h4.27v1.42h-4.27zM62.58 29.87h1.42v1.42h-1.42zM0.00 31.29h2.84v1.42h-2.84zM4.27 31.29h2.84v1.42h-2.84zM8.53 31.29h1.42v1.42h-1.42zM11.38 31.29h5.69v1.42h-5.69zM19.91 31.29h4.27v1.42h-4.27zM25.60 31.29h4.27v1.42h-4.27zM31.29 31.29h1.42v1.42h-1.42zM34.13 31.29h1.42v1.42h-1.42zM36.98 31.29h1.42v1.42h-1.42zM41.24 31.29h1.42v1.42h-1.42zM44.09 31.29h2.84v1.42h-2.84zM48.36 31.29h1.42v1.42h-1.42zM51.20 31.29h1.42v1.42h-1.42zM54.04 31.29h1.42v1.42h-1.42zM56.89 31.29h1.42v1.42h-1.42zM61.16 31.29h2.84v1.42h-2.84zM1.42 32.71h5.69v1.42h-5.69zM11.38 32.71h2.84v1.42h-2.84zM15.64 32.71h2.84v1.42h-2.84zM19.91 32.71h1.42v1.42h-1.42zM22.76 32.71h1.42v1.42h-1.42zM25.60 32.71h4.27v1.42h-4.27zM34.13 32.71h2.84v1.42h-2.84zM39.82 32.71h2.84v1.42h-2.84zM45.51 32.71h1.42v1.42h-1.42zM48.36 32.71h1.42v1.42h-1.42zM51.20 32.71h1.42v1.42h-1.42zM56.89 32.71h2.84v1.42h-2.84zM1.42 34.13h1.42v1.42h-1.42zM4.27 34.13h8.53v1.42h-8.53zM14.22 34.13h4.27v1.42h-4.27zM19.91 34.13h5.69v1.42h-5.69zM28.44 34.13h9.96v1.42h-9.96zM41.24 34.13h4.27v1.42h-4.27zM46.93 34.13h2.84v1.42h-2.84zM51.20 34.13h7.11v1.42h-7.11zM59.73 34.13h1.42v1.42h-1.42zM0.00 35.56h1.42v1.42h-1.42zM9.96 35.56h2.84v1.42h-2.84zM14.22 35.56h1.42v1.42h-1.42zM18.49 35.56h4.27v1.42h-4.27zM24.18 35.56h1.42v1.42h-1.42zM27.02 35.56h1.42v1.42h-1.42zM29.87 35.56h4.27v1.42h-4.27zM36.98 35.56h5.69v1.42h-5.69zM44.09 35.56h4.27v1.42h-4.27zM51.20 35.56h5.69v1.42h-5.69zM58.31 35.56h2.84v1.42h-2.84zM62.58 35.56h1.42v1.42h-1.42zM1.42 36.98h1.42v1.42h-1.42zM4.27 36.98h1.42v1.42h-1.42zM8.53 36.98h2.84v1.42h-2.84zM12.80 36.98h2.84v1.42h-2.84zM17.07 36.98h2.84v1.42h-2.84zM21.33 36.98h4.27v1.42h-4.27zM27.02 36.98h1.42v1.42h-1.42zM31.29 36.98h1.42v1.42h-1.42zM35.56 36.98h4.27v1.42h-4.27zM42.67 36.98h1.42v1.42h-1.42zM45.51 36.98h1.42v1.42h-1.42zM48.36 36.98h2.84v1.42h-2.84zM55.47 36.98h5.69v1.42h-5.69zM0.00 38.40h1.42v1.42h-1.42zM4.27 38.40h1.42v1.42h-1.42zM7.11 38.40h1.42v1.42h-1.42zM9.96 38.40h1.42v1.42h-1.42zM15.64 38.40h1.42v1.42h-1.42zM24.18 38.40h1.42v1.42h-1.42zM27.02 38.40h1.42v1.42h-1.42zM29.87 38.40h2.84v1.42h-2.84zM34.13 38.40h2.84v1.42h-2.84zM39.82 38.40h4.27v1.42h-4.27zM54.04 38.40h7.11v1.42h-7.11zM1.42 39.82h1.42v1.42h-1.42zM5.69 39.82h4.27v1.42h-4.27zM12.80 39.82h2.84v1.42h-2.84zM17.07 39.82h4.27v1.42h-4.27zM22.76 39.82h1.42v1.42h-1.42zM32.71 39.82h1.42v1.42h-1.42zM44.09 39.82h2.84v1.42h-2.84zM49.78 39.82h2.84v1.42h-2.84zM58.31 39.82h1.42v1.42h-1.42zM61.16 39.82h2.84v1.42h-2.84zM0.00 41.24h1.42v1.42h-1.42zM9.96 41.24h1.42v1.42h-1.42zM12.80 41.24h2.84v1.42h-2.84zM17.07 41.24h1.42v1.42h-1.42zM19.91 41.24h1.42v1.42h-1.42zM25.60 41.24h2.84v1.42h-2.84zM31.29 41.24h1.42v1.42h-1.42zM39.82 41.24h2.84v1.42h-2.84zM44.09 41.24h1.42v1.42h-1.42zM46.93 41.24h2.84v1.42h-2.84zM52.62 41.24h5.69v1.42h-5.69zM61.16 41.24h2.84v1.42h-2.84zM1.42 42.67h4.27v1.42h-4.27zM8.53 42.67h1.42v1.42h-1.42zM11.38 42.67h4.27v1.42h-4.27zM17.07 42.67h1.42v1.42h-1.42zM19.91 42.67h2.84v1.42h-2.84zM25.60 42.67h1.42v1.42h-1.42zM28.44 42.67h1.42v1.42h-1.42zM34.13 42.67h1.42v1.42h-1.42zM36.98 42.67h1.42v1.42h-1.42zM42.67 42.67h2.84v1.42h-2.84zM46.93 42.67h1.42v1.42h-1.42zM51.20 42.67h2.84v1.42h-2.84zM58.31 42.67h4.27v1.42h-4.27zM0.00 44.09h5.69v1.42h-5.69zM12.80 44.09h1.42v1.42h-1.42zM17.07 44.09h4.27v1.42h-4.27zM22.76 44.09h1.42v1.42h-1.42zM25.60 44.09h1.42v1.42h-1.42zM28.44 44.09h2.84v1.42h-2.84zM35.56 44.09h1.42v1.42h-1.42zM39.82 44.09h2.84v1.42h-2.84zM44.09 44.09h2.84v1.42h-2.84zM48.36 44.09h1.42v1.42h-1.42zM51.20 44.09h4.27v1.42h-4.27zM56.89 44.09h1.42v1.42h-1.42zM62.58 44.09h1.42v1.42h-1.42zM5.69 45.51h5.69v1.42h-5.69zM12.80 45.51h2.84v1.42h-2.84zM17.07 45.51h2.84v1.42h-2.84zM21.33 45.51h4.27v1.42h-4.27zM27.02 45.51h1.42v1.42h-1.42zM29.87 45.51h2.84v1.42h-2.84zM34.13 45.51h1.42v1.42h-1.42zM36.98 45.51h7.11v1.42h-7.11zM48.36 45.51h1.42v1.42h-1.42zM52.62 45.51h1.42v1.42h-1.42zM55.47 45.51h1.42v1.42h-1.42zM58.31 45.51h2.84v1.42h-2.84zM62.58 45.51h1.42v1.42h-1.42zM0.00 46.93h1.42v1.42h-1.42zM9.96 46.93h1.42v1.42h-1.42zM12.80 46.93h2.84v1.42h-2.84zM17.07 46.93h1.42v1.42h-1.42zM19.91 46.93h1.42v1.42h-1.42zM24.18 46.93h1.42v1.42h-1.42zM27.02 46.93h2.84v1.42h-2.84zM31.29 46.93h1.42v1.42h-1.42zM34.13 46.93h2.84v1.42h-2.84zM39.82 46.93h4.27v1.42h-4.27zM45.51 46.93h1.42v1.42h-1.42zM51.20 46.93h4.27v1.42h-4.27zM58.31 46.93h2.84v1.42h-2.84zM5.69 48.36h1.42v1.42h-1.42zM8.53 48.36h1.42v1.42h-1.42zM12.80 48.36h2.84v1.42h-2.84zM17.07 48.36h2.84v1.42h-2.84zM21.33 48.36h1.42v1.42h-1.42zM28.44 48.36h5.69v1.42h-5.69zM35.56 48.36h2.84v1.42h-2.84zM41.24 48.36h1.42v1.42h-1.42zM48.36 48.36h1.42v1.42h-1.42zM52.62 48.36h4.27v1.42h-4.27zM59.73 48.36h4.27v1.42h-4.27zM1.42 49.78h5.69v1.42h-5.69zM15.64 49.78h1.42v1.42h-1.42zM19.91 49.78h1.42v1.42h-1.42zM22.76 49.78h1.42v1.42h-1.42zM25.60 49.78h2.84v1.42h-2.84zM32.71 49.78h1.42v1.42h-1.42zM35.56 49.78h1.42v1.42h-1.42zM42.67 49.78h1.42v1.42h-1.42zM45.51 49.78h1.42v1.42h-1.42zM48.36 49.78h1.42v1.42h-1.42zM51.20 49.78h4.27v1.42h-4.27zM56.89 49.78h2.84v1.42h-2.84zM0.00 51.20h1.42v1.42h-1.42zM4.27 51.20h2.84v1.42h-2.84zM8.53 51.20h1.42v1.42h-1.42zM11.38 51.20h7.11v1.42h-7.11zM21.33 51.20h1.42v1.42h-1.42zM25.60 51.20h11.38v1.42h-11.38zM38.40 51.20h1.42v1.42h-1.42zM42.67 51.20h2.84v1.42h-2.84zM46.93 51.20h1.42v1.42h-1.42zM51.20 51.20h7.11v1.42h-7.11zM62.58 51.20h1.42v1.42h-1.42zM11.38 52.62h12.80v1.42h-12.80zM28.44 52.62h1.42v1.42h-1.42zM34.13 52.62h4.27v1.42h-4.27zM39.82 52.62h1.42v1.42h-1.42zM45.51 52.62h2.84v1.42h-2.84zM49.78 52.62h2.84v1.42h-2.84zM56.89 52.62h1.42v1.42h-1.42zM0.00 54.04h9.96v1.42h-9.96zM11.38 54.04h2.84v1.42h-2.84zM19.91 54.04h4.27v1.42h-4.27zM25.60 54.04h4.27v1.42h-4.27zM31.29 54.04h1.42v1.42h-1.42zM34.13 54.04h1.42v1.42h-1.42zM39.82 54.04h2.84v1.42h-2.84zM45.51 54.04h1.42v1.42h-1.42zM48.36 54.04h4.27v1.42h-4.27zM54.04 54.04h1.42v1.42h-1.42zM56.89 54.04h4.27v1.42h-4.27zM0.00 55.47h1.42v1.42h-1.42zM8.53 55.47h1.42v1.42h-1.42zM11.38 55.47h5.69v1.42h-5.69zM19.91 55.47h1.42v1.42h-1.42zM24.18 55.47h5.69v1.42h-5.69zM34.13 55.47h5.69v1.42h-5.69zM41.24 55.47h1.42v1.42h-1.42zM45.51 55.47h1.42v1.42h-1.42zM49.78 55.47h2.84v1.42h-2.84zM56.89 55.47h5.69v1.42h-5.69zM0.00 56.89h1.42v1.42h-1.42zM2.84 56.89h4.27v1.42h-4.27zM8.53 56.89h1.42v1.42h-1.42zM12.80 56.89h1.42v1.42h-1.42zM17.07 56.89h1.42v1.42h-1.42zM19.91 56.89h1.42v1.42h-1.42zM22.76 56.89h1.42v1.42h-1.42zM25.60 56.89h1.42v1.42h-1.42zM28.44 56.89h7.11v1.42h-7.11zM38.40 56.89h1.42v1.42h-1.42zM41.24 56.89h5.69v1.42h-5.69zM49.78 56.89h9.96v1.42h-9.96zM61.16 56.89h1.42v1.42h-1.42zM0.00 58.31h1.42v1.42h-1.42zM2.84 58.31h4.27v1.42h-4.27zM8.53 58.31h1.42v1.42h-1.42zM11.38 58.31h1.42v1.42h-1.42zM17.07 58.31h2.84v1.42h-2.84zM21.33 58.31h2.84v1.42h-2.84zM27.02 58.31h4.27v1.42h-4.27zM34.13 58.31h2.84v1.42h-2.84zM38.40 58.31h4.27v1.42h-4.27zM48.36 58.31h1.42v1.42h-1.42zM51.20 58.31h4.27v1.42h-4.27zM62.58 58.31h1.42v1.42h-1.42zM0.00 59.73h1.42v1.42h-1.42zM2.84 59.73h4.27v1.42h-4.27zM8.53 59.73h1.42v1.42h-1.42zM11.38 59.73h2.84v1.42h-2.84zM17.07 59.73h1.42v1.42h-1.42zM21.33 59.73h1.42v1.42h-1.42zM28.44 59.73h2.84v1.42h-2.84zM34.13 59.73h7.11v1.42h-7.11zM46.93 59.73h1.42v1.42h-1.42zM49.78 59.73h2.84v1.42h-2.84zM58.31 59.73h4.27v1.42h-4.27zM0.00 61.16h1.42v1.42h-1.42zM8.53 61.16h1.42v1.42h-1.42zM12.80 61.16h2.84v1.42h-2.84zM17.07 61.16h1.42v1.42h-1.42zM25.60 61.16h4.27v1.42h-4.27zM31.29 61.16h4.27v1.42h-4.27zM42.67 61.16h4.27v1.42h-4.27zM48.36 61.16h1.42v1.42h-1.42zM52.62 61.16h4.27v1.42h-4.27zM62.58 61.16h1.42v1.42h-1.42zM0.00 62.58h9.96v1.42h-9.96zM11.38 62.58h1.42v1.42h-1.42zM19.91 62.58h1.42v1.42h-1.42zM22.76 62.58h1.42v1.42h-1.42zM25.60 62.58h1.42v1.42h-1.42zM32.71 62.58h1.42v1.42h-1.42zM38.40 62.58h2.84v1.42h-2.84zM42.67 62.58h1.42v1.42h-1.42zM46.93 62.58h4.27v1.42h-4.27zM52.62 62.58h2.84v1.42h-2.84zM58.31 62.58h2.84v1.42h-2.84z"/></g>
<text x="286" y="196" font-size="9" fill="#4f5bd5" text-anchor="middle">16 mm + quiet zone</text>
</g>
<text x="599" y="284" font-size="13" fill="#e4e4e7" text-anchor="middle">Full contact card: 45 × 45 grid</text>
<text x="599" y="302" font-size="11" fill="#a1a1aa" text-anchor="middle">Squares 0.36 mm wide: fails on worn or blurry prints</text>
</g>
</svg>
<figcaption>Same card, same 16 mm code, drawn to scale. The less you encode, the bigger each square and the more reliable the scan. Dashed teal line = 3 mm safe zone; dashed blue box = 2 mm quiet zone.</figcaption>
</figure>

### Error correction: which level?

A QR code can rebuild itself when part of it is damaged: level L recovers about 7%, M about 15%, Q about 25% and H about 30%. Higher levels need a bigger grid for the same content.

- **M** is the right default for cards in a holder or sleeve.
- **Q** is worth it for cards that live in pockets, get scratched or are printed on laminated paper that may crease. A card number still fits in version 1 at Q.
- **H** is only needed for a logo in the middle, which we do not recommend at ID card sizes.

## QR code or barcode: which is better for an ID card?

Both work. Choose by what will do the scanning.

| | QR code | 1D barcode (Code 128) |
|---|---|---|
| Shape on the card | Square, 12–18 mm | Strip, about 25–50 mm wide and 8–10 mm tall |
| Scanned by | Any smartphone camera, 2D scanners | Laser or 1D/2D USB scanners; phones need an app |
| Holds | Number, text or a link | A number or short code only |
| Verification link | Yes | No |
| Damage tolerance | Built-in error correction | Low: a scratch across the bars can block a read |
| Best for | Phone-based attendance, verification, events | Existing library, canteen or gate systems with laser scanners |

For ID numbers the usual barcode is **Code 128**, which handles letters, digits and dashes. It needs 11 bar widths per character plus start, check and stop characters, and a quiet zone of 10 bar widths at each end.

Worked example, with a narrow bar of 0.254 mm (3 px at 300 DPI):

- `EMP-2026-0147` (13 characters, mixed) = 178 bar widths = **45 mm**, about 50 mm with quiet zones.
- `2026010147` (10 digits) can use Code 128's compact numeric mode, which packs two digits per character = 90 bar widths = **23 mm**, about 28 mm with quiet zones.

So if a barcode is likely, **use all-digit ID numbers with an even number of digits.** The barcode becomes half the length. Test the bar width with your own scanner; some older laser scanners prefer a wider bar.

## Where should the QR code go on the card?

On staff and student cards the front belongs to the photo, name and ID number, so the code usually goes on the back. Our guide on [what to put on the back of an ID card](/blog/what-to-put-on-the-back-of-an-id-card/) shows where it fits among the return text, validity and signature.

- **Landscape back:** right-hand side, level with or just above the signature. Text then runs down the left.
- **Portrait back:** centred, above the signature block.
- **Event badges and visitor passes:** front, bottom corner, because the scanner at the door sees the front. Our [event badge guide](/blog/event-badge-design-and-sizes/) covers check-in badges in detail.
- **Keep it at least 3 mm inside the card edge** and away from the slot punch. A hole through the quiet zone ruins the code.
- **Never place it over a pattern, photo or tinted band.** Put a plain white square behind it if the card has a background design.

## How do you verify an ID card with a QR code?

A QR code that only contains a name proves nothing, because anyone can make one. Verification works only when the code opens a page that **you** host and keep up to date:

1. **Give each card a random token**, for example `7KQ2M9`, stored next to the person in your list. Do not use the plain ID number in the link: if `/v/0147` works, someone can try `/v/0148` and browse your whole staff list.
2. **Host the page on your own domain**, such as `verify.yourschool.edu.bd/v/7KQ2M9`. Links from free "dynamic QR" services can stop working when a trial or subscription ends, and every card you printed stops with them. A static code that contains your own link never expires.
3. **Show only what a checker needs:** photo, name, role or class, organisation, and a large status: Valid, Expired or Cancelled. No phone numbers, no address.
4. **Cancel lost cards on the page**, not by reprinting everyone. When a card is reported lost, mark its token as cancelled and issue a new card with a new token.
5. **Tell guards how to check:** the photo on the screen must match the face in front of them and the card in their hand. A photocopied card still scans, so the photo match is the real test.

A printed card with a QR status page is also the simplest way to get the benefits of a digital ID without an app; our comparison of [digital vs physical ID cards](/blog/digital-vs-printed-id-cards/) explains when that hybrid is enough.

A QR check works best as one layer among several. Our guide to [low-cost ID card security features](/blog/id-card-security-features-small-organizations/) shows how to combine it with holograms, a signature across the photo and a 10-second check at the gate.

## How to add QR codes to a whole batch of cards

For a whole school or factory, keep everything tied to one list:

1. **Start from a clean people list** with one row per person and a unique ID column. Our guide to [making ID cards from an Excel list](/blog/make-id-cards-from-excel-list/) explains how to set up the columns.
2. **Add a QR column.** Fill it with exactly what will be encoded: the ID number, or your verification link with a random token per person.
3. **Generate the codes in bulk** with a bulk QR generator or a spreadsheet add-on that reads the column. Export PNG files at 6 px per module (or SVG), black on white, with the quiet zone included, and name each file after the ID number (`EMP-2026-0147.png`).
4. **Place the codes** on the card design at a fixed size and position, so every card is identical. If your card tool cannot place a QR image, print the codes on a sheet of small labels and stick one on the back of each card before laminating.
5. **Export at 300 DPI and print at 100% scale.** "Fit to page" quietly shrinks every code. Our [A4 printing guide](/blog/how-to-print-id-cards-on-a4-paper/) covers scale and cut marks.
6. **Scan a sample** from the first printed sheet before printing the rest.

If you build the cards in [CardCraft](/cardcraft/), you can keep the people list in the app and export it to Excel or CSV, which is a handy starting point for the QR column, then import the updated list back when names or classes change.

## QR code print and scan checklist

Run through this before you print a full batch:

- The code contains only a card number or your own verification link.
- No phone number, address, date of birth, guardian details or national ID number is encoded.
- Verification links use a random token, not a plain serial number.
- Each module is at least 0.5 mm (6 px at 300 DPI) and the code is 12–18 mm wide on a CR80 card.
- A white quiet zone of 4 modules (about 2 mm) surrounds the code on all sides.
- Black on white, no logo in the middle, no gradient or pattern behind it.
- The code sits at least 3 mm inside the edge and clear of the slot punch.
- Printed at 100% scale, not "fit to page".
- Three printed samples scan on an older Android phone at 15 cm, in normal room light, through the card holder.
- The verification page loads on mobile data and shows Valid, Expired or Cancelled clearly.

<!-- cta -->

## Frequently asked questions

### What information should be in a QR code on an ID card?

Only the card or member number, or a short link to a verification page you control. Anyone with a phone can read a QR code, so treat its content as public. Keep personal details such as phone numbers, addresses and dates of birth out of it.

### What is the minimum QR code size for an ID card?

Size it so each module is at least about 0.5 mm. For a card number that means a code of about 11 mm; for a short link about 13–15 mm, plus a 2 mm white margin. Longer content needs a bigger code, so shorten what you encode rather than shrinking the squares.

### Can a QR code stop fake ID cards?

Not on its own, because a QR code can be copied with the card. It helps only when it opens a live verification page on your own domain showing the holder's photo and current status, so a checker can compare the face and see whether the card has been cancelled.

### Should I use a QR code or a barcode on a student ID card?

Use a QR code if teachers or staff will scan with phones, or if you want parents or guards to verify cards. Use a Code 128 barcode if your library or gate already has laser scanners. In both cases, encode only the student ID number.

### Do QR codes on ID cards expire?

A static QR code never expires: the text or link is stored in the pattern itself. What can stop working is the link inside it. Codes made with free dynamic QR services may break when the account ends, so point verification codes at a page on your own website.
