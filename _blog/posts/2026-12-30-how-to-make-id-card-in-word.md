---
title: How to Make an ID Card in Word: Exact Sizes, Merge and Print
description: How to make an ID card in Word step by step: a true 85.6 × 54 mm card, a 10-up A4 label layout, a locked photo box, mail merge from Excel with photos, and printing at 100%.
slug: how-to-make-id-card-in-word
date: 2026-12-30
category: Guides
keywords: how to make id card in word, make id card in ms word, id card word format, create id card template in word, word mail merge id card with photo, id card size in word
image_alt: A finished ID card springs out of an open key on a giant keyboard while an office worker jumps, beside the words Word to Card
---

<div class="keytakeaways" markdown="1">
<b>Key takeaways</b>

- Build the card as a **custom label**, not a loose text box: Mailings → Labels → Options → New Label with **label width 8.56 cm, height 5.4 cm, 2 across, 5 down**. That gives the standard CR80 size (85.6 × 54 mm) and 10 cards on one A4 sheet.
- For 3 mm cutting gaps on portrait A4, use **horizontal pitch 8.86 cm, vertical pitch 5.7 cm, side margin 1.79 cm, top margin 0.75 cm**.
- Lock the layout: set row height to **Exactly**, switch off **Automatically resize to fit contents**, and keep the photo **In Line with Text** inside its own table cell.
- Word can mail merge names from Excel easily, but **photos do not merge by themselves**. You need a nested `INCLUDEPICTURE` field with full file paths, then **Ctrl+A and F9** in the merged document.
- Always print at **100% / Actual size** and measure one test card before printing the batch.
</div>

Microsoft Word is on almost every office and school computer, so it is the first tool many people reach for when they need staff or student cards. The trouble is that a card drawn with free-floating text boxes shifts the moment you type a long name, and it rarely prints at the right size.

This guide shows you how to make an ID card in Word that stays at exactly 85.6 × 54 mm, fits ten to an A4 sheet, keeps the photo in place, and can be filled from an Excel list. The steps are written for Word for Windows (Microsoft 365, 2019 and 2021); Word for Mac and WPS Writer use very similar menus.

## What size is an ID card in Word?

A standard ID card is the CR80 size, also called ID-1 in [ISO/IEC 7810](https://en.wikipedia.org/wiki/ISO/IEC_7810): **85.6 × 54 mm (3.37 × 2.125 in)**. Word measures in centimetres or inches, so you will type **8.56 cm × 5.4 cm**. If Word shows inches, type the values with "cm" after them and Word converts them.

For a full explanation of the size, pixels and DPI, see our guide to [ID card size in mm, inches and pixels](/blog/id-card-size-cr80-mm-inches-pixels/).

| Setting | Value to type in Word | Why |
|---|---|---|
| Paper size | A4 (21 × 29.7 cm) | Most printers and print shops in Bangladesh use A4 |
| Label width | 8.56 cm | CR80 width (85.6 mm) |
| Label height | 5.4 cm | CR80 height (54 mm) |
| Number across / down | 2 / 5 | 10 landscape cards per sheet |
| Horizontal pitch | 8.86 cm | Card width + 3 mm gap |
| Vertical pitch | 5.7 cm | Card height + 3 mm gap |
| Side margin | 1.79 cm | (210 − 85.6 − 88.6) ÷ 2 = 17.9 mm, so the sheet is centred |
| Top margin | 0.75 cm | (297 − 54 − 4 × 57) ÷ 2 = 7.5 mm |
| Cell margins (padding) | 0.3 cm all sides | Keeps text 3 mm inside the cut line (the safe zone) |
| Print scale | 100% / Actual size | "Fit to page" shrinks every card |

The arithmetic matters. Two cards with one 3 mm gap take 174.2 mm of the 210 mm width. Five rows with four gaps take 282 mm of the 297 mm height, which leaves 7.5 mm at the top and bottom. Almost every office inkjet and laser printer can print inside that margin. If yours cannot, drop to 2 × 4 cards and increase the top margin.

<figure>
<svg viewBox="0 0 960 440" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Left: an A4 sheet drawn to scale with ten 85.6 by 54 millimetre cards in two columns and five rows, 3 millimetre gaps, a 17.9 millimetre side margin and a 7.5 millimetre top margin. Right: one card enlarged, showing a 3 millimetre safe zone, a header row for the logo and organisation name, a 22.5 by 30 millimetre photo cell on the left and text lines on the right.">
<rect width="960" height="440" fill="#0f0f12"/>
<g font-family="Inter,Arial,sans-serif">
<text x="480" y="28" fill="#a1a1aa" font-size="14" text-anchor="middle">Word label layout for CR80 cards on A4, drawn to scale</text>
<g transform="translate(60,48)">
<rect x="0" y="0" width="252.0" height="356.4" fill="#f4f4f5"/>
<g fill="#8b9cff" fill-opacity="0.25" stroke="#8b9cff" stroke-width="1">
<rect x="21.5" y="9.0" width="102.7" height="64.8"/><rect x="127.8" y="9.0" width="102.7" height="64.8"/>
<rect x="21.5" y="77.4" width="102.7" height="64.8"/><rect x="127.8" y="77.4" width="102.7" height="64.8"/>
<rect x="21.5" y="145.8" width="102.7" height="64.8"/><rect x="127.8" y="145.8" width="102.7" height="64.8"/>
<rect x="21.5" y="214.2" width="102.7" height="64.8"/><rect x="127.8" y="214.2" width="102.7" height="64.8"/>
<rect x="21.5" y="282.6" width="102.7" height="64.8"/><rect x="127.8" y="282.6" width="102.7" height="64.8"/>
</g>
<text x="126" y="380" fill="#e4e4e7" font-size="13" text-anchor="middle" font-weight="700">A4 210 × 297 mm · 10 cards</text>
<text x="126" y="398" fill="#a1a1aa" font-size="12" text-anchor="middle">side margin 17.9 mm · top 7.5 mm · gaps 3 mm</text>
<line x1="0" y1="44" x2="21.5" y2="44" stroke="#4fe3c1" stroke-width="2"/>
<text x="-6" y="40" fill="#4fe3c1" font-size="11" text-anchor="end">17.9</text>
<line x1="124.2" y1="190" x2="127.8" y2="190" stroke="#4fe3c1" stroke-width="3"/>
</g>
<g transform="translate(420,80)">
<rect x="0" y="0" width="470.8" height="297" rx="17" fill="#f4f4f5" stroke="#8b9cff" stroke-width="2"/>
<rect x="16.5" y="16.5" width="437.8" height="264" fill="none" stroke="#4fe3c1" stroke-width="1.5" stroke-dasharray="6 5"/>
<rect x="16.5" y="16.5" width="437.8" height="66" fill="#8b9cff" fill-opacity="0.35"/>
<rect x="28" y="27" width="44" height="44" rx="22" fill="#8b9cff"/>
<text x="86" y="56" fill="#27272a" font-size="18" font-weight="700">Organisation name</text>
<rect x="28" y="99" width="123.8" height="165" fill="#d4d4d8" stroke="#71717a"/>
<text x="90" y="178" fill="#3f3f46" font-size="13" text-anchor="middle">Photo cell</text>
<text x="90" y="196" fill="#52525b" font-size="12" text-anchor="middle">22.5 × 30 mm</text>
<text x="172" y="130" fill="#18181b" font-size="20" font-weight="700">Full Name</text>
<text x="172" y="158" fill="#3f3f46" font-size="15">Designation / Class</text>
<text x="172" y="190" fill="#52525b" font-size="13">ID: EMP-0142</text>
<text x="172" y="212" fill="#52525b" font-size="13">Blood group: B+</text>
<text x="172" y="234" fill="#52525b" font-size="13">Valid till: 12/2027</text>
<text x="235" y="-12" fill="#e4e4e7" font-size="14" text-anchor="middle" font-weight="700">One card: 85.6 × 54 mm (row height Exactly 5.4 cm)</text>
<text x="235" y="322" fill="#4fe3c1" font-size="12" text-anchor="middle">Dashed line = 3 mm safe zone (cell margins 0.3 cm)</text>
</g>
</g>
</svg>
<figcaption>Left: the 2 × 5 label grid on A4 at true proportions. Right: one card enlarged, split into a header row, a photo cell and a text cell.</figcaption>
</figure>

## Step 1: Set up the card sheet with Word's label tool

Word's label tool builds a table where every cell is exactly one card. That is the most reliable way to get a true card size, because a table cell cannot drift the way a text box can.

1. Open a blank document and go to **Mailings → Labels**. (If you will merge from Excel later, use **Mailings → Start Mail Merge → Labels** instead; the dialog is the same.)
2. Click **Options**, then **New Label**.
3. Type a label name such as "CR80 10-up A4" and enter the values from the table above: top margin 0.75 cm, side margin 1.79 cm, vertical pitch 5.7 cm, horizontal pitch 8.86 cm, label height 5.4 cm, label width 8.56 cm, number across 2, number down 5, page size A4.
4. Click **OK** twice, then **New Document**. Word creates a page with the grid and adds a thin spacer column for the gap between the two cards.
5. Click inside the table, go to **Table Layout → View Gridlines** so you can see the cells while you work.

> **Tip:** If Word shows a message that the margins, pitch or size are too large for the page, check that page size is A4 and not Letter. Letter paper is 279.4 mm tall, so five rows with gaps do not fit.

## Step 2: Lock the card so it never changes size

A label table looks fixed, but Word will still grow a row when the text inside is too tall. Lock it before you design anything.

1. Select the whole table (click the small cross at its top-left corner), right-click and choose **Table Properties**.
2. On the **Row** tab, tick **Specify height**, keep the height Word already set for the rows and change **Row height is** from **At least** to **Exactly**. The heights are right; only the rule needs changing.
3. On the **Table** tab, click **Options**. Set all default cell margins to **0.3 cm** and untick **Automatically resize to fit contents**.
4. On the **Column** tab, confirm the card columns are 8.56 cm wide and the spacer column is 0.3 cm. Then type a few lines in one card and check the row does not grow.

Now a long name will be cut off at the bottom of the cell instead of pushing every card below it out of line. That is what you want: you will see the problem on screen and fix the text, rather than discovering a shifted sheet after printing.

## Step 3: Design the first card with a nested table

Do not use floating text boxes for the photo and details. Put a small table inside the first card cell (**Insert → Table**, 2 columns × 2 rows) and use it as the card's skeleton:

- **Top row (merged across both columns), height about 1.2 cm Exactly:** logo and organisation name. Give it a fill colour from **Table Design → Shading**. Insert the logo, set it to **In Line with Text** and make it about 1 cm tall.
- **Left cell of the bottom row, width 2.5 cm:** the photo.
- **Right cell of the bottom row:** name, designation or class, ID number, blood group and validity date, one per line.

Turn off the nested table's borders (**Table Design → Borders → No Border**) so only your design shows. For readable text, use about **10–12 pt bold for the name, 8–9 pt for the designation and 7–8 pt for details**, never below 6 pt. Our [ID card font size guide](/blog/id-card-font-size-and-readability/) explains why. For Bangla names, use a Unicode Bangla font such as Nirmala UI (installed with Windows), Kalpurush or SolaimanLipi, and type in Unicode rather than an older ANSI keyboard layout.

### How to keep the photo box in place

Photos are the part that breaks most Word ID cards. These settings stop it:

1. Click in the photo cell and use **Insert → Pictures**.
2. Right-click the picture → **Wrap Text → In Line with Text**. An in-line picture moves with its cell and cannot float over the name.
3. With the picture selected, choose **Picture Format → Crop → Aspect Ratio → 3:4**, adjust, and press Enter.
4. In **Picture Format → Size**, keep **Lock aspect ratio** on and set the height to **3 cm**. The width becomes 2.25 cm, which fits the 2.5 cm cell with a little room.

## Step 4: Fill the other nine cards

For a sheet of fewer than ten people, copy the first card's nested table into the other nine cells, replace each photo (right-click → **Change Picture → From a File**) and type the details. Because the photos are in line and the rows are set to Exactly, nothing moves as long as every photo is already cropped to 3:4.

For a longer list, skip the copying: the mail merge in Step 5 fills every cell for you.

## Step 5: Mail merge names from Excel

For more than a handful of people, typing each card is slow and error-prone. Word's mail merge fills the cards from an Excel list.

1. Prepare the sheet: one header row (Name, Designation, ID, BloodGroup, Valid, Photo), one row per person, and ID numbers stored as text. Our guide on [making ID cards from an Excel list](/blog/make-id-cards-from-excel-list/) covers the column rules in detail.
2. In your label document, go to **Mailings → Select Recipients → Use an Existing List**, pick the Excel file and the sheet.
3. In the first card, delete the sample text and use **Insert Merge Field** to place «Name», «Designation», «ID» and the others.
4. Click **Update Labels**, then **Preview Results** to step through the records.
5. Click **Finish & Merge → Edit Individual Documents → All**. Word makes a new document with every card filled in, ten per page.

## How to add photos in a Word mail merge

Word does not read pictures from Excel. Excel holds only a file path, and Word needs a field that loads the image from that path for each record. Here is the method that works:

1. Put all photos in one folder, such as `C:\IDphotos`, crop them all to 3:4 at the same pixel size, and name each after the person's ID (for example `EMP-0142.jpg`).
2. In the Photo column of Excel, put the full path with the extension, for example `C:\\IDphotos\\EMP-0142.jpg`. Double backslashes avoid path errors inside field codes.
3. In the photo cell of the first card, press **Ctrl+F9** to insert field braces and type `INCLUDEPICTURE "" \d`. Put the cursor between the quotation marks, press **Ctrl+F9** again and type `MERGEFIELD Photo`. The result should look like `{ INCLUDEPICTURE "{ MERGEFIELD Photo }" \d }`. Typed curly brackets do not work; they must come from Ctrl+F9.
4. Press **Alt+F9** to switch from field codes back to results, then **Update Labels**.
5. After **Finish & Merge → Edit Individual Documents**, press **Ctrl+A** and then **F9** in the merged document. Without this refresh, Word often shows the first person's photo on every card.

Many users still report the same picture repeating or images not showing in preview, especially on Mac and older versions, so always check every card on screen before you print. Microsoft's Q&A forum has a [thread on mail merge with pictures](https://learn.microsoft.com/en-us/answers/questions/5786620/mail-merge-with-pictures) with variations of the field code if the basic version fails.

| Problem | Likely cause | Fix |
|---|---|---|
| Same photo on every card | Fields not refreshed after merge | In the merged document, Ctrl+A then F9 |
| Blank photo box or error text | Wrong path, missing extension, or typed braces | Check the path in Excel, add `.jpg`, re-insert braces with Ctrl+F9 |
| Photos at different sizes | Source photos differ in ratio or pixel size | Crop all photos to 3:4 at the same pixel size before merging |
| Cards shift down the page | Row height set to At least | Table Properties → Row → Row height is: Exactly |
| Long name wraps onto a third line | Text too large for the cell | Reduce to 10 pt, or allow two lines and shorten designation |
| Bangla letters broken in merge | List saved in a non-Unicode format | Save the Excel list as .xlsx or CSV UTF-8 |

## How to print ID cards from Word at the right size

Save a PDF first (**File → Save As → PDF**) and print from the PDF. It freezes the layout and fonts, which helps if you take the file to a print shop.

1. In the print dialog, choose **A4** and set scale to **100%**, **Actual size** or **None**. In Word's own print settings, make sure the last option says **1 Page Per Sheet** and that it is not set to "Scale to paper size" with Letter.
2. Print one test sheet on plain paper and measure a card with a ruler: it should be **85.6 mm wide**. A card of 82–83 mm means something is still shrinking the page.
3. For a back side, add a second page with the same label grid. With long-edge flipping on portrait A4, the back of the left-hand card prints on the right, so **swap the two columns** on the back page.
4. Print on 200–300 gsm card or glossy photo paper, then cut in the 3 mm gaps. Our guide on [how to print ID cards on A4 paper](/blog/how-to-print-id-cards-on-a4-paper/) covers paper choice and double-sided alignment.

### Pre-print checklist

- Page size A4, custom label 8.56 × 5.4 cm, 2 × 5
- Rows set to Exactly, auto-resize off
- All text at least 3 mm from the card edge
- Every photo in line, 3:4, same height
- Longest name tested and still fits
- Merged document refreshed with Ctrl+A and F9
- Every card checked on screen against the list
- Test sheet printed at 100% and measured at 85.6 mm
- Back page columns swapped for double-sided printing

## When Word stops being practical

Word is fine for a one-off sheet of ten cards or text-only badges merged from a list. It gets harder with:

- **More than about 50 people with photos**: the photo refresh, path errors and per-card checks take longer than the design.
- **Frequent new joiners**: every change means re-running and re-checking the merge.
- **Phone photos** in mixed sizes that each need cropping first, or **no computer at hand**, which is common in coaching centres, madrasas and small offices.

In those cases a dedicated ID card maker is usually faster. [CardCraft](/cardcraft/), for example, runs on an Android phone, imports an Excel or CSV list, adds photos in bulk or takes them with the in-app camera (crop, light and a plain background), and exports A4 sheets with cut marks as a 300 DPI PDF, so the size and photo problems above do not come up. Whichever tool you use, the card size, safe zone and 100% printing rules stay the same.

<!-- cta -->

## Frequently asked questions

### How do I make an ID card in Word step by step?

Create a custom label of 8.56 × 5.4 cm (Mailings → Labels → Options → New Label) with 2 across and 5 down on A4. Set the row height rule to Exactly, add a small table inside the first card for the logo, photo and text, then copy it to the other cards or mail merge from Excel. Save as PDF and print at 100%.

### What is the ID card size in MS Word?

Type 8.56 cm wide by 5.4 cm high, which is the standard CR80 card of 85.6 × 54 mm (3.37 × 2.125 in). For a portrait card, swap the values to 5.4 cm wide and 8.56 cm high and use 3 across and 3 down on A4.

### Can Word mail merge ID cards with photos?

Yes, but not directly. Store each photo's full file path in Excel, insert a nested field like `{ INCLUDEPICTURE "{ MERGEFIELD Photo }" \d }` with Ctrl+F9 braces, merge to a new document and press Ctrl+A then F9 to load each picture. Check every card, because the same photo repeating is a common fault.

### Is there an ID card template in Word?

Word's own template search and many template sites offer ID card designs in DOCX format. Check that the card measures 85.6 × 54 mm in Table Properties or the Size box, because many free templates use business card or random sizes, and that the photo is in line rather than floating.

### Why does my ID card print smaller than 85.6 mm from Word?

The print dialog is almost always scaling the page, either with "Fit to page" or by scaling A4 to Letter. Set the paper to A4 and the scale to 100% or Actual size, print from a PDF, and measure a test card before printing the whole batch.

### How many ID cards fit on one A4 page in Word?

Ten landscape CR80 cards fit on portrait A4 in a 2 × 5 grid with 3 mm gaps, using a 17.9 mm side margin and a 7.5 mm top margin. Portrait cards fit nine to a sheet in a 3 × 3 grid.
