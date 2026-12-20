// Deterministic demo data, generated relative to "now" so the demo always looks current.
import { DAY, STATUS_BY_ID, SOURCES, isoDate, addDays, startOfDay, startOfMonth } from './logic.js';

export const DEFAULT_STAGES = [
  { id: 'st_disc', name: 'Discovery', kind: 'open' },
  { id: 'st_prop', name: 'Proposal sent', kind: 'open' },
  { id: 'st_neg', name: 'Negotiation', kind: 'open' },
  { id: 'st_won', name: 'Won', kind: 'won' },
  { id: 'st_lost', name: 'Lost', kind: 'lost' },
];
export const OWNERS = ['Maya Okafor', 'Daniel Reyes', 'Priya Nair'];
export const ME = OWNERS[0];

const PEOPLE = [
  ['Amara Lindqvist', 'Juniper & Oak Dental', 'Practice Manager'],
  ['Tobias Renner', 'Renner Roofing Co.', 'Owner'],
  ['Keiko Tanabe', 'Lantern Yoga Studio', 'Founder'],
  ['Marcus Bellweather', 'Bellweather Law Group', 'Managing Partner'],
  ['Sofia Marchetti', 'Marchetti Catering', 'Director'],
  ['Devon Okoye', 'Harbor Street Physio', 'Clinic Lead'],
  ['Hannah Vasquez', 'Bluebird Daycare', 'Administrator'],
  ['Elias Thornton', 'Thornton HVAC', 'Operations Manager'],
  ['Nadia Rahman', 'Saffron Table', 'Co-owner'],
  ['Owen Gallagher', 'Gallagher Landscaping', 'Owner'],
  ['Priscilla Abara', 'Northgate Veterinary', 'Hospital Manager'],
  ['Jonas Feldt', 'Feldt Architects', 'Principal'],
  ['Camille Dubois', 'Atelier Dubois', 'Creative Director'],
  ['Rashid Karimi', 'Karimi Auto Care', 'General Manager'],
  ['Lucy Pemberton', 'Pemberton Florals', 'Owner'],
  ['Mateo Salazar', 'Salazar Electric', 'Owner'],
  ['Ingrid Holm', 'Holm Accounting', 'Partner'],
  ['Wesley Chambers', 'Ironside Fitness', 'Gym Manager'],
  ['Farah Siddiqui', 'Clearview Optometry', 'Office Manager'],
  ['Gideon Marsh', 'Marsh & Co. Realty', 'Broker'],
  ['Yara Haddad', 'Olive Branch Spa', 'Owner'],
  ['Caleb Whitlock', 'Whitlock Plumbing', 'Dispatcher'],
  ['Beatrix Nowak', 'Nowak Interiors', 'Lead Designer'],
  ['Santiago Paredes', 'Paredes Moving', 'Owner'],
  ['Thea Albright', 'Albright Tutoring', 'Director'],
  ['Kwame Mensah', 'Mensah Print Shop', 'Owner'],
  ['Rosalind Pike', 'Pike Street Bakery', 'Owner'],
  ['Arjun Malhotra', 'Malhotra Dental Lab', 'Operations Lead'],
  ['Freya Sorensen', 'Sorensen Pet Grooming', 'Owner'],
  ['Dominic Ashby', 'Ashby Security Systems', 'Sales Director'],
  ['Leila Farrow', 'Farrow Photography', 'Photographer'],
  ['Henrik Vance', 'Vance Cabinetry', 'Owner'],
  ['Odette Laurent', 'Laurent Bridal', 'Boutique Manager'],
  ['Silas Greer', 'Greer Pest Control', 'Owner'],
  ['Mirela Popescu', 'Popescu Cleaning Co.', 'Founder'],
  ['Declan Rooney', 'Rooney Brewing', 'Taproom Manager'],
  ['Anika Bose', 'Bose Family Clinic', 'Practice Manager'],
  ['Theo Castellan', 'Castellan Wealth', 'Advisor'],
  ['Juno Whitfield', 'Whitfield Events', 'Event Planner'],
  ['Rafael Quintero', 'Quintero Tile & Stone', 'Owner'],
  ['Elspeth Crane', 'Crane Chiropractic', 'Office Manager'],
  ['Bashir Noor', 'Noor Logistics', 'Operations Manager'],
];

const SERVICES = ['Website redesign', 'Monthly retainer', 'Brand refresh', 'Booking system setup', 'SEO package', 'Client portal build', 'Ad campaign management', 'Email automation setup'];
const TAGS = ['hot', 'retainer', 'local', 'budget-approved', 'needs-follow-up', 'multi-location', 'referral-partner', 'seasonal'];

const T_CONTACT = [
  ['email', 'Sent intro email with our services overview and two relevant case studies.'],
  ['call', 'Intro call, 12 min. Friendly, wants pricing ranges before going further.'],
  ['email', 'Replied to their inquiry and proposed three time slots for a call.'],
  ['call', 'Left a voicemail and followed up by text. Asked for a callback this week.'],
];
const T_QUALIFY = [
  ['call', 'Discovery call, 35 min. Main pain: losing inquiries after hours. Decision maker confirmed.'],
  ['note', 'Budget is roughly in range. They want to start within the next six weeks.'],
  ['call', 'Walked through their current process. Using spreadsheets and a shared inbox today.'],
  ['note', 'Good fit. Two locations, would like a phased rollout starting with the main one.'],
];
const T_PROPOSAL = [
  ['email', 'Sent proposal and timeline. Asked for feedback by end of next week.'],
  ['email', 'Proposal sent with two pricing options: one-off project or monthly plan.'],
  ['call', 'Reviewed the proposal together. They asked to trim scope on phase two.'],
];
const T_WON = ['Signed! Deposit invoice sent, kickoff scheduled.', 'Verbal yes on the call, contract signed the same afternoon.', 'Accepted the monthly plan. Onboarding starts next Monday.'];
const T_LOST = ['Went with a cheaper provider. Open to revisiting next year.', 'No response after three follow-ups. Closing out for now.', 'Project postponed indefinitely, budget was reallocated.', 'Decided to handle it in-house.'];

const TASKS = [
  ['Follow up on proposal', -6], ['Send revised quote', -3], ['Call back about timeline', -1],
  ['Schedule discovery call', 0], ['Send case studies', 0], ['Prepare contract draft', 1],
  ['Check in after demo', 2], ['Confirm kickoff date', 3], ['Share onboarding checklist', 5],
  ['Quarterly check-in call', 8], ['Send pricing comparison', 12], ['Ask for referral intro', 16],
];
const DONE_TASKS = [['Send welcome email', -9], ['Review requirements doc', -6], ['Book intro call', -4], ['Send invoice for deposit', -2], ['Update proposal scope', -1]];

function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function buildSeed(now = Date.now(), seed = 1295) {
  const rnd = mulberry32(seed);
  const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
  const weighted = (pairs) => {
    let r = rnd() * pairs.reduce((s, p) => s + p[1], 0);
    for (const [v, w] of pairs) if ((r -= w) <= 0) return v;
    return pairs[0][0];
  };
  let n = 0;
  const id = (p) => `${p}_${(++n).toString(36).padStart(4, '0')}`;

  const leads = [], deals = [], tasks = [], activities = [];
  const SRC_W = [['Website', 30], ['Referral', 24], ['Google Ads', 16], ['LinkedIn', 12], ['Cold outreach', 10], ['Event', 8]];

  PEOPLE.forEach(([name, company, title], i) => {
    const age = i < 4 ? Math.floor(rnd() * 9) : Math.floor(Math.pow(rnd(), 1.7) * 168) + 3;
    const createdAt = Math.min(now - 20 * 60e3, startOfDay(now - age * DAY) + (9 + rnd() * 8) * 3600e3);
    const status =
      age < 7 ? weighted([['new', 70], ['contacted', 30]])
      : age < 21 ? weighted([['new', 22], ['contacted', 36], ['qualified', 26], ['proposal', 10], ['lost', 6]])
      : age < 60 ? weighted([['contacted', 14], ['qualified', 20], ['proposal', 26], ['won', 22], ['lost', 18]])
      : weighted([['qualified', 6], ['proposal', 10], ['won', 44], ['lost', 40]]);
    const rank = status === 'lost' ? weighted([[1, 20], [2, 35], [3, 45]]) : STATUS_BY_ID[status].rank;
    const source = weighted(SRC_W);
    const owner = weighted([[OWNERS[0], 40], [OWNERS[1], 33], [OWNERS[2], 27]]);
    const slug = company.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '');
    const first = name.split(' ')[0].toLowerCase();
    const tags = [];
    if (rnd() < 0.55) tags.push(pick(TAGS));
    if (rnd() < 0.2) {
      const t = pick(TAGS);
      if (!tags.includes(t)) tags.push(t);
    }
    const lead = {
      id: id('ld'), name, company, title,
      email: `${first}@${slug}.example.com`,
      phone: `(${pick(['415', '312', '646', '503', '720'])}) 555-01${String(10 + Math.floor(rnd() * 89))}`,
      status, reached: rank, source, owner, tags,
      value: 0, createdAt, updatedAt: createdAt, lastActivityAt: createdAt,
    };
    leads.push(lead);

    const log = (type, text, at) => {
      at = Math.max(createdAt, Math.min(at, now - 60e3));
      activities.push({ id: id('ac'), leadId: lead.id, type, text, at, by: owner });
      if (at > lead.lastActivityAt) lead.lastActivityAt = lead.updatedAt = at;
    };
    log('created', `Lead created from ${source}.`, createdAt);

    // Closed leads wrap up within a few weeks of arriving; open ones are still in motion today.
    const closed = status === 'won' || status === 'lost';
    const span = Math.min(now - createdAt - 10 * 60e3, closed ? (10 + rnd() * 38) * DAY : Infinity);
    const steps = rank + (status === 'lost' ? 1 : 0);
    const at = (k) => createdAt + span * ((k - 1 + 0.25 + rnd() * 0.7) / Math.max(steps, 1));
    let last = createdAt;
    for (let k = 1; k <= rank; k++) {
      const t = (last = Math.max(last + 30 * 60e3, at(k)));
      if (k === 1) log(...pick(T_CONTACT), t);
      if (k === 2) {
        log(...T_QUALIFY[Math.floor(rnd() * 2) * 2], t);
        if (rnd() < 0.6) log(...T_QUALIFY[1 + Math.floor(rnd() * 2) * 2], (last = t + 40 * 60e3));
      }
      if (k === 3) log(...pick(T_PROPOSAL), t);
      if (k === 4) log('note', pick(T_WON), t);
      log('status', `Status changed to ${['', 'Contacted', 'Qualified', 'Proposal', 'Won'][k]}.`, (last = last + 60e3));
    }
    if (status === 'lost') {
      const t = Math.max(last + 3600e3, at(steps));
      log('note', pick(T_LOST), t);
      log('status', 'Status changed to Lost.', (last = t + 60e3));
    }
    last = Math.min(last, now - 5 * 60e3);
    if (closed) lead.closedAt = last;

    const value = (12 + Math.floor(Math.pow(rnd(), 1.6) * 170)) * 100;
    const hasDeal = rank >= 3 || (rank === 2 && (status === 'lost' || rnd() < 0.75));
    if (hasDeal) {
      lead.value = value;
      const stageId =
        status === 'won' ? 'st_won' : status === 'lost' ? 'st_lost'
        : status === 'qualified' ? 'st_disc' : rnd() < 0.6 ? 'st_prop' : 'st_neg';
      const dealCreated = Math.min(last, createdAt + (last - createdAt) * 0.45);
      deals.push({
        id: id('dl'), title: pick(SERVICES), leadId: lead.id, stageId, value, owner,
        createdAt: dealCreated, updatedAt: last, closedAt: closed ? last : null,
        expectedClose: closed ? '' : isoDate(addDays(now, 5 + Math.floor(rnd() * 40))),
      });
    } else if (rank >= 1 && rnd() < 0.5) lead.value = Math.round(value / 500) * 500;
  });

  // Make sure "won this month" is never empty, whatever day the demo is opened.
  const m0 = startOfMonth(now);
  const won = deals.filter((d) => d.stageId === 'st_won').sort((a, b) => b.closedAt - a.closedAt);
  won.slice(0, 3).forEach((d, i) => {
    if (d.closedAt >= m0) return;
    d.closedAt = d.updatedAt = Math.max(m0 + 60e3, Math.min(now - 60e3, now - (i * 26 + 3) * 3600e3));
    const l = leads.find((x) => x.id === d.leadId);
    if (l) l.closedAt = d.closedAt;
  });

  const open = leads.filter((l) => !['won', 'lost'].includes(l.status));
  TASKS.forEach(([title, off], i) => {
    const l = open[(i * 3 + 1) % open.length];
    tasks.push({ id: id('tk'), title, due: isoDate(addDays(now, off)), done: false, doneAt: null, leadId: l.id, owner: l.owner, createdAt: now - (8 - Math.min(off, 0)) * DAY });
  });
  DONE_TASKS.forEach(([title, off], i) => {
    const l = leads[(i * 7 + 3) % leads.length];
    tasks.push({ id: id('tk'), title, due: isoDate(addDays(now, off)), done: true, doneAt: now + off * DAY + 3600e3 * (i + 1), leadId: l.id, owner: l.owner, createdAt: now + (off - 5) * DAY });
  });

  return {
    version: 1,
    seededAt: now,
    settings: { stages: DEFAULT_STAGES.map((s) => ({ ...s })), owners: [...OWNERS], sources: [...SOURCES], me: ME },
    leads, deals, tasks, activities,
  };
}
