---
title: Google Play Closed Testing 12 Testers: A 14-Day Plan That Works
description: Google Play closed testing with 12 testers for 14 days: who must do it, how to invite real testers, a day-by-day plan and what to write in the production form.
slug: google-play-12-testers-closed-testing
date: 2027-01-01
category: Apps
keywords: google play closed testing 12 testers, google play 12 testers 14 days, google play 12 testers requirement, google play closed testing vs internal testing, google play 20 testers, apply for production access google play
image_alt: Twelve tiny people in colourful jackets pull a giant phone up a grassy hill with ropes at sunrise, beside the words 12 Testers, 14 Days
---

<div class="keytakeaways" markdown="1">
<b>Key takeaways</b>

- The rule applies to **personal** Google Play developer accounts created **after 13 November 2023**. Organisation accounts are not covered by it.
- You need a **closed test** (not internal testing) with **at least 12 testers** who stay **opted in for 14 days in a row**. Before December 2024 the number was 20; it is now 12.
- Invite **15–20 real people** so that one or two dropping out does not reset your count. A tester who leaves and rejoins starts a new 14-day run.
- Days count from each tester's opt-in, and the opt-in link only works after Google has reviewed and published your closed-test release. Plan for **about 3–4 weeks** from first upload to production, not 14 days.
- The production access form asks about your testers, their feedback and what you changed. Keep a simple log from day one so you can answer it honestly.
</div>

If you opened a personal Google Play developer account recently, the "Production" button stays locked until you pass a closed test. This guide explains the Google Play closed testing 12 testers rule as it stands in January 2027, how to find and keep real testers without paying anyone, a day-by-day plan, and what to write in the production access form so you are not sent back for "more testing".

The rules come from Google's help pages as of January 2027; check the linked pages before you start, as they do change.

## Who has to do the 12-tester closed test?

Google's help page says the requirement is for **personal developer accounts created after 13 November 2023**. If that describes your account, every new app must pass a closed test before it can be released to production. It does not matter whether the app is free, paid, a game or a simple utility.

Two groups are not covered:

- **Personal accounts created on or before 13 November 2023.** They can publish to production directly.
- **Organisation accounts.** The help page only names personal accounts. An organisation account needs a registered business and a D-U-N-S number, so it is not a quick workaround, but if your company is already registered (for example as a trade-licensed firm in Bangladesh), it is worth knowing.

The requirement is per app, not once per account. Your second and third apps also need their own closed test.

Source: [App testing requirements for new personal developer accounts](https://support.google.com/googleplay/android-developer/answer/14151465) (Play Console Help).

## The rule in plain words: 12 testers, 14 continuous days

Google's wording is that you must run a closed test with **a minimum of 12 testers who have been opted in continuously for at least 14 days**, and at least 12 must still be opted in when you apply for production.

Three details trip people up:

1. **Opted in is not the same as invited.** Adding an email address to your list does nothing until that person taps the opt-in link and accepts. Day one for that tester is the day they opt in.
2. **Continuous means continuous.** If a tester opts out and opts back in, their 14 days start again from the new opt-in. Someone who tests for ten days and leaves does not count at all.
3. **Twelve is the floor, not the target.** If even one of your 12 leaves on day 13, you are at 11 and cannot apply. This is why you should recruit more.

Google also looks at **engagement**. The help page lists "insufficient tester engagement" as a reason you may be asked to keep testing. Testers who opt in but never open the app are the most common way to fail, even with the numbers right.

In December 2024 Google lowered the number from 20 to 12, as [Android Authority reported at the time](https://www.androidauthority.com/google-play-app-testing-requirement-3510580). Many older guides and videos still say 20. The 14-day rule did not change.

## Closed testing vs internal testing: which one counts?

Play Console has three test tracks. Only closed testing meets the requirement.

| | Internal testing | Closed testing | Open testing |
|---|---|---|---|
| Counts for the 12-tester rule | No | **Yes** | Not available until you have production access |
| Who can join | Up to 100 testers you add by email | Only people on your email lists or in your Google Group | Anyone who finds the listing |
| Google review before testers get it | May skip standard policy review | Yes, the release is reviewed | Yes |
| Shows in Play Store search | No | No, share the link | Yes |
| Typical use | Your own devices, quick checks | The required 14-day test with real users | Larger public beta after launch |
| How testers are added | Email list | Email lists (up to 2,000 addresses each) or a Google Group (no size limit) | Public opt-in |

Use internal testing for yourself first, to catch crashes before Google reviews your closed-test release. One thing to watch: Google's help page says a person who joins your **internal** test is no longer eligible to receive your open or closed test. Do not put the same friends on both tracks; keep internal testing for your own accounts.

Source: [Set up an open, closed or internal test](https://support.google.com/googleplay/android-developer/answer/9845334) (Play Console Help).

## The real timeline: why 14 days becomes about 4 weeks

The clock does not start when you upload. It starts for each tester only when they opt in, and they can only opt in once your closed-test release has been reviewed and published. After day 14 you still have to wait for Google to review your production application, which the help page says usually takes **seven days or less**.

<figure>
<svg viewBox="0 0 960 330" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Timeline from first upload to production on Google Play. Step one, set up the store listing and upload to the closed track, about day 0. Step two, Google reviews the closed-test release, a few hours to a few days. Step three, testers opt in and install, the 14-day clock starts for each tester. Step four, 14 continuous days of testing. Step five, apply for production access. Step six, Google reviews the application, usually seven days or less. Total about three to four weeks.">
<rect width="960" height="330" fill="#0f0f12"/>
<g font-family="Inter,sans-serif">
<text x="480" y="30" fill="#a1a1aa" font-size="13" text-anchor="middle">From first upload to production: a realistic timeline (bar lengths roughly to scale)</text>
<line x1="40" y1="150" x2="920" y2="150" stroke="#3f3f46" stroke-width="2"/>
<rect x="40" y="130" width="60" height="40" rx="6" fill="#26262e" stroke="#8b9cff" stroke-width="1.5"/>
<text x="70" y="155" fill="#f4f4f5" font-size="11" text-anchor="middle">Upload</text>
<rect x="104" y="130" width="96" height="40" rx="6" fill="#26262e" stroke="#8b9cff" stroke-width="1.5"/>
<text x="152" y="155" fill="#f4f4f5" font-size="11" text-anchor="middle">Review</text>
<rect x="204" y="130" width="470" height="40" rx="6" fill="#4fe3c1"/>
<text x="439" y="155" fill="#0f0f12" font-size="13" font-weight="700" text-anchor="middle">14 continuous days with 12+ opted-in testers</text>
<rect x="678" y="130" width="40" height="40" rx="6" fill="#8b9cff"/>
<text x="698" y="155" fill="#0f0f12" font-size="10" font-weight="700" text-anchor="middle">Apply</text>
<rect x="722" y="130" width="198" height="40" rx="6" fill="#26262e" stroke="#8b9cff" stroke-width="1.5"/>
<text x="821" y="155" fill="#f4f4f5" font-size="11" text-anchor="middle">Production review (≤ 7 days usually)</text>
<text x="70" y="200" fill="#a1a1aa" font-size="11" text-anchor="middle">Day 0</text>
<text x="152" y="200" fill="#a1a1aa" font-size="11" text-anchor="middle">Hours to days</text>
<text x="204" y="200" fill="#4fe3c1" font-size="11">Clock starts at each opt-in</text>
<text x="674" y="200" fill="#4fe3c1" font-size="11" text-anchor="end">Day 14 of the last tester</text>
<text x="821" y="200" fill="#a1a1aa" font-size="11" text-anchor="middle">Email when done</text>
<line x1="40" y1="240" x2="920" y2="240" stroke="#52525b" stroke-dasharray="4 4"/>
<text x="480" y="268" fill="#f4f4f5" font-size="14" font-weight="700" text-anchor="middle">Plan for about 3–4 weeks in total, not 14 days</text>
<text x="480" y="292" fill="#a1a1aa" font-size="12" text-anchor="middle">A tester who leaves and rejoins restarts their own 14 days, so recruit 15–20 people</text>
</g>
</svg>
<figcaption>The 14 days sit in the middle of the process. Reviews before and after them usually add one to two weeks.</figcaption>
</figure>

## How to find 12 real testers without paying anyone

Sites selling "12 testers" packages are best avoided: testers who tap around once and never return are exactly what Google's engagement check looks for. Good sources, in order of how likely they are to actually use the app:

- **People who will use the finished app.** For a school app: teachers and a few parents. For a shop app: staff and regular customers. For a game: friends who play similar games.
- **Family and close friends** with Android phones. iPhone users cannot help; the test needs an Android device and a Google account.
- **An existing audience**: your Facebook page, a WhatsApp group, a university club. Ask for people who would genuinely try it, not for "help with a Google requirement".

Aim for **15 to 20** opted-in testers. Over two weeks, someone nearly always changes phone, forgets, or leaves the test by accident.

### Email list or Google Group?

For a first closed test, an **email list** in Play Console is simplest: paste each tester's Gmail address (the one signed in to Play Store on their phone). A **Google Group** is better when testers come and go, because you manage members in the group rather than in Play Console, and the group has no size limit. With a group, testers must join the group first and then opt in to the test.

> **Tip:** Ask each tester which Google account is signed in to the Play Store on their phone. Many people have two Gmail addresses, and an invite to the wrong one is the most common reason someone "cannot find the app".

## Setting up the closed test, step by step

1. **Finish the basics in Play Console**: app content declarations (privacy policy, data safety, ads, target audience, content rating) and a store listing with icon, screenshots and a short description. The closed-test release is reviewed like any other.
2. **Go to Test and release → Testing → Closed testing** and open the default track (often called "Alpha"), or create a new one.
3. **Choose countries** where the test is available. Include every country your testers live in.
4. **Add testers**: create an email list, or add your Google Group address. Save.
5. **Set a feedback channel.** Google asks for one: an email address, a WhatsApp or Telegram group, or a simple form. Testers can also send private feedback through the Play Store.
6. **Create a release**, upload your signed app bundle (.aab), write short release notes, and send it for review.
7. **Wait for the release to be published.** The opt-in link only appears once the status is "Published", and Google says it can take several hours to start working after that.
8. **Send the opt-in link** (and the Play Store link) to every tester with clear instructions: open it on your Android phone, tap "Become a tester", then install from the Play Store. Ask them to reply when done.
9. **Note each tester's opt-in date** in a sheet. That is their day one.
10. **If the app needs a login**, create working test credentials and add them in the app access section, so Google's reviewers can get in.

## A day-by-day plan for the 14 days

The goal is not to keep people tapping for the sake of it. It is to collect real feedback and act on it, because that is what the production form asks about.

| Day | What you do | What testers do |
|---|---|---|
| 0 | Send opt-in link and a short message explaining what the app does | Opt in, install, reply "done" |
| 1 | Check the opt-in count; chase anyone who has not joined | Open the app and try the main feature |
| 2–3 | Ask one specific question (for example "Was sign-up clear?") | Use the app once a day, report anything odd |
| 4–5 | Fix the first bugs and upload an update to the closed track | Update from the Play Store, keep using it |
| 6–7 | Ask testers to try a second feature you name | Try it and reply in the group |
| 8–10 | Review crashes and the pre-launch report in Play Console | Normal use; a few short replies |
| 11–12 | Upload a second improved build if needed | Update, check that their issue is fixed |
| 13 | Confirm everyone is still opted in; remind them not to leave | Stay opted in |
| 14+ | Check every tester has 14 full days; then apply for production | Keep the app installed until you are approved |

Updating your closed-test release during the 14 days is normal and expected. Google's help page ties the count to testers staying opted in, not to a single build, and it even asks what you changed based on the test. What breaks the count is testers opting out, not you shipping fixes.

### Tester message you can copy

> Hi! I am testing my new Android app, *[app name]*, before it goes on Google Play. It [one line on what it does]. Could you help for two weeks?
> 1. Open this link on your Android phone: [opt-in link]
> 2. Tap "Become a tester", then install the app from the Play Store.
> 3. Use it for a minute or two most days and tell me anything confusing or broken in [group or email].
> Please do not leave the test until I tell you it is done. Thank you!

## What to write in the production access form

After 14 days, an **Apply for production** option appears on your Dashboard. The form has three parts, and Google says the answers about your app are not shown publicly.

| Part | What Google asks | What a good answer includes |
|---|---|---|
| About your closed test | How easy it was to recruit testers; how engaged they were and whether they used all features; whether their use matched what you expect from real users; a summary of feedback and how you collected it | Who your testers were (e.g. "8 teachers and 6 parents from our school"), how you collected feedback (WhatsApp group, email), 3–5 concrete issues they raised |
| About your app or game | Who the app is for, as specifically as possible; the value it gives (or what makes a game unique); expected installs in the first year | A real audience ("secondary-school teachers in Bangladesh who record attendance"), one clear benefit, an honest install range |
| About production readiness | What you changed because of the test; how you decided it is ready | The fixes you shipped, with build numbers if you have them; crash-free results; features testers confirmed work |

Write in plain, specific sentences. "Testers reported the photo upload failed on Android 10; fixed in version 1.0.3" is far stronger than "We fixed many bugs and improved the app". Vague answers and tester groups that clearly do not match the app are common reasons people are asked to test again.

### Checklist before you press Apply

- At least 12 testers show as opted in today (aim for 15+).
- Each of those testers opted in at least 14 full days ago and never left.
- Most testers actually opened the app several times, not just on day one.
- You have a written summary of feedback with real examples.
- You shipped at least one update based on that feedback.
- The pre-launch report shows no serious crashes.
- Test login details are in the app access section, if the app needs them.
- Your store listing, privacy policy and data safety answers match what the app really does.

## If Google says "more testing is needed"

This is not a ban. It means Google wants a longer or better test. The help page names fewer than 12 opted-in testers and weak engagement as typical reasons.

- **Do not delete the closed track or remove testers.** Keep the existing test running.
- **Find out which part was weak.** Usually it is engagement or vague answers, not the count.
- **Bring in a few more real users**, ideally people who match your target audience, and give everyone a specific task to try.
- **Ship another improvement** and reapply with a more specific answer.

If you are stuck on a Play Console step for a client or school project, we help small businesses and schools build and publish Android apps; you can [see what we do](/#services). We publish our own Android apps on Google Play too, such as [CardCraft – ID Card Maker](/cardcraft/).

<!-- cta -->

## Frequently asked questions

### Do I still need 20 testers on Google Play?

No. Google lowered the requirement from 20 to 12 testers in December 2024. The 14 continuous days did not change. Older videos and guides that say 20 are out of date.

### Does internal testing count towards the 12 testers?

No. Only a closed test counts. Internal testing is useful for checking your own builds first, but Google's help page says a person who joins your internal test is no longer eligible for your closed test, so keep your real testers off the internal track.

### Does uploading a new version reset the 14 days?

The 14 days are tied to each tester staying opted in, and Google expects you to improve the app during the test. Updating the closed-test release is normal. What restarts a tester's count is that tester opting out and opting back in.

### Do organisation developer accounts need 12 testers?

Google's requirement is written for personal accounts created after 13 November 2023, and it does not name organisation accounts. An organisation account needs a registered business and a D-U-N-S number, so it only makes sense if your business already has one.

### How long does production access review take?

Google says review usually takes seven days or less, but can take longer. You get an email when it is done. Counting the closed-test review, the 14 days and this review, plan for about three to four weeks from first upload.

### Is it safe to buy 12 testers?

We do not recommend it. Paid testers rarely use the app, which is the low engagement Google checks for, and you then have to describe feedback you never really got.
