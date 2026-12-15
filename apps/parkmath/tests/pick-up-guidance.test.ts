import { describe, expect, it } from "vitest";
import { loadAirports, loadDropOffDataset, type DropOffRecord } from "@mathfamily/data";
import { quoteDropOff } from "@mathfamily/engine";
import { faqPageLd } from "@mathfamily/geo";
import { buildDropOffFaqs, dropOffAllowanceNote, dropOffComparisonLead, pickUpAnswer } from "../lib/content";
import { buildAvoidFaqs } from "../lib/avoid-content";
import { blueBadgeLeadFacts, blueBadgeStatusLabel, buildBlueBadgeFaqs } from "../lib/blue-badge-content";
import { buildOptionsFaqs } from "../lib/options-content";

// Regression guard for the Dec 2026 fix. Every charging airport's FAQ used to say "Pick-up uses the
// same forecourt as drop-off, so the same charge applies" and offered the free drop-off alternative
// for pick-up. At Manchester that sent drivers into the Drop Off Zone (£100 charge for collecting
// there) and to JetParks 1, which is drop-off only; it also showed JetParks 1 as free for 30 minutes
// when the airport's terms give 60 (the 30 is the separate no-re-entry period).

const records = loadDropOffDataset().records;
const airports = loadAirports();
const nameOf = (slug: string) => airports.find((a) => a.slug === slug)!.name;
const man = records.find((r) => r.airportSlug === "manchester")!;
const pickUpQ = (faqs: { question: string; answer: string }[]) => faqs.find((f) => f.question.startsWith("How much is pick-up at"));

const base: DropOffRecord = {
  airportSlug: "x",
  isFree: false,
  feeSummary: "£9 for up to 10 minutes",
  bands: [{ upToMinutes: 10, totalPence: 900 }],
  maxStayMinutes: 30,
  perMinuteAfterPence: null,
  maxChargePence: null,
  penaltyPence: null,
  penaltyNotes: null,
  paymentDeadline: null,
  blueBadgePolicy: "No specific concession is published",
  freeAlternative: { name: "Long Stay car park", minutesFree: 60, details: "Free shuttle to the terminal." },
  priorYearFeePence: null,
  sourceUrl: "https://example.com/drop-off",
  verifiedAt: "2026-12-12"
};
const pickUp = {
  sameZoneAsDropOff: false,
  summary: "Collecting costs £7 for up to 20 minutes in the Pick Up car park",
  where: "Follow the signs for Pick Up",
  notes: null,
  sourceUrl: "https://example.com/pick-up",
  verifiedAt: "2026-12-12"
};

describe("pick-up FAQ template", () => {
  it("links to the official page when the airport has no verified pick-up data (no price, no zone guessed)", () => {
    const faqs = buildDropOffFaqs(base, "X");
    const answer = pickUpQ(faqs)!.answer;
    expect(answer).toContain("ParkMath hasn't verified where to pick up at X");
    expect(answer).toContain("don't assume the drop-off zone or its charge applies");
    expect(answer).toContain("Official page: https://example.com/drop-off");
    expect(answer).not.toContain("£9");
    expect(answer).not.toContain("Long Stay");
    expect(faqs.some((f) => /same forecourt|for free pick-up/i.test(f.answer))).toBe(false);
  });
  it("answers from the pick-up block, never the drop-off tariff", () => {
    const answer = pickUpQ(buildDropOffFaqs({ ...base, pickUp }, "X"))!.answer;
    expect(answer).toContain("£7 for up to 20 minutes");
    expect(answer).not.toContain("£9");
    expect(answer).toContain("Verified 2026-12-12");
  });
  it("takes a free pick-up option only from the pick-up block, never from the drop-off alternative", () => {
    const none = pickUpAnswer({ ...base, pickUp }, "X")!;
    expect(none).not.toContain("Long Stay");
    expect(none).not.toMatch(/free/i);
    const withOption = pickUpAnswer(
      { ...base, pickUp: { ...pickUp, freeOption: { name: "Waiting car park", minutesFree: 45, details: "A bus runs to the terminal" } } },
      "X"
    )!;
    expect(withOption).toContain("Free option: the Waiting car park, free for the first 45 minutes. A bus runs to the terminal.");
    expect(withOption).not.toContain("Long Stay");
  });
});

describe("Manchester (real record)", () => {
  const faqs = buildDropOffFaqs(man, nameOf("manchester"));
  const pick = pickUpQ(faqs)!;

  it("keeps the paid drop-off limits: £5.50 / £6.50 / £25, 30-minute maximum, £100 penalty", () => {
    expect(man.bands).toEqual([
      { upToMinutes: 5, totalPence: 550 },
      { upToMinutes: 10, totalPence: 650 },
      { upToMinutes: 30, totalPence: 2500 }
    ]);
    expect(man.maxStayMinutes).toBe(30);
    expect(man.penaltyPence).toBe(10000);
  });
  it("shows JetParks 1 as 60 minutes free, drop-off only, with the 30-minute re-entry rule kept separate", () => {
    const alt = man.freeAlternative!;
    expect(alt.minutesFree).toBe(60);
    expect(alt.details).toMatch(/drop-off only/i);
    // The pick-up rule lives in the pick-up block, not as a flag on the drop-off alternative.
    expect(man.pickUp!.notes).toMatch(/JetParks 1, the free drop-off car park, is drop-off only/);
    expect(alt.details).toMatch(/re-entering within 30 minutes/i);
    expect(alt.details).toMatch(/£25 overstay charge/);
  });
  it("pick-up answer points to Express Pick Up at £6.60 for 15 minutes, per terminal", () => {
    expect(pick.answer).toContain("£6.60 for up to 15 minutes");
    expect(pick.answer).toContain("Terminal 2");
    expect(pick.answer).toContain("Terminal 3");
    expect(pick.answer).toContain("Express Pick Up");
  });
  it("pick-up answer never recommends JetParks 1 or the paid Drop Off Zone for collecting", () => {
    expect(pick.answer).not.toMatch(/same forecourt|same charge|for free pick-up/i);
    expect(pick.answer).not.toMatch(/JetParks 1[^.]*can also be used to pick up/);
    expect(pick.answer).toMatch(/JetParks 1, the free drop-off car park, is drop-off only: it can't be used to pick anyone up/);
    expect(pick.answer).toMatch(/not in the Drop Off Zone/);
    expect(pick.answer).toMatch(/£100 charge to anyone picking up passengers in the Drop Off Zone/);
    // The drop-off tariff must not be presented as the pick-up price.
    expect(pick.answer).not.toContain("£5.50");
    expect(pick.answer).not.toContain("£25 up to 30");
  });
  it("the FAQPage JSON-LD carries exactly the visible FAQ answers", () => {
    const ld = JSON.stringify(faqPageLd(faqs));
    expect(ld).toContain(JSON.stringify(pick.answer).slice(1, -1));
    expect(ld).not.toMatch(/same forecourt/);
  });
  it("the calculator's free-alternative note says 60 minutes", () => {
    const q = quoteDropOff(man, 5, new Date("2026-12-12T12:00:00Z"));
    const note = q.warnings.find((w) => w.code === "FREE_ALTERNATIVE_EXISTS")!;
    expect(note.message).toBe("JetParks 1 free drop-off is free for 60 minutes.");
    expect(q.costPence).toBe(550);
  });
  it("Blue Badge copy doesn't claim a registration step Manchester doesn't have", () => {
    expect(blueBadgeStatusLabel(man)).toBe("Exempt — conditions apply");
    expect(blueBadgeLeadFacts(man).some((f) => /register/i.test(f))).toBe(false);
    const bb = buildBlueBadgeFaqs(man, nameOf("manchester"))[0]!.answer;
    expect(bb).not.toMatch(/registered/);
    expect(bb).toMatch(/drop-off only/);
  });
});

describe("site-wide audit fixes (Dec 2026, checked against each airport's official page)", () => {
  const rec = (slug: string) => records.find((r) => r.airportSlug === slug)!;
  const pickFor = (slug: string) => pickUpQ(buildDropOffFaqs(rec(slug), nameOf(slug)))!.answer;

  it("airports whose pick-up is elsewhere say so and never price pick-up with the drop-off fee", () => {
    for (const slug of ["heathrow", "gatwick", "stansted", "east-midlands", "birmingham", "cardiff", "aberdeen"]) {
      const r = rec(slug);
      expect(r.pickUp?.sameZoneAsDropOff, slug).toBe(false);
      expect(pickFor(slug), slug).not.toContain(r.feeSummary);
    }
    expect(pickFor("heathrow")).toMatch(/not allowed in the terminal forecourt drop-off areas/);
    expect(pickFor("east-midlands")).toMatch(/Rapid Drop Off is for drop-off only/);
    expect(pickFor("birmingham")).toMatch(/Premium Set Down is only for dropping off/);
    expect(pickFor("cardiff")).toContain("£6.00 for 10–20 minutes");
  });
  it("a free pick-up option always carries its conditions (re-entry charges, no-return rules)", () => {
    for (const r of records) {
      if (!r.pickUp?.freeOption) continue;
      expect(pickFor(r.airportSlug), r.airportSlug).toContain(r.pickUp.freeOption.details.replace(/[.!?]$/, ""));
    }
    expect(pickFor("stansted")).toContain("£48");
    expect(pickFor("bristol")).toMatch(/returns within 30 minutes gets an automatic Parking Charge Notice/);
  });
  it("Heathrow's Park & Ride is free for 29 minutes, not 30 (both official pages charge from minute 30)", () => {
    const alt = rec("heathrow").freeAlternative!;
    expect(alt.minutesFree).toBe(29);
    expect(pickFor("heathrow")).not.toMatch(/30 minutes free|free for 30 minutes/);
    expect(quoteDropOff(rec("heathrow"), 1, new Date("2026-12-12T12:00:00Z")).warnings.find((w) => w.code === "FREE_ALTERNATIVE_EXISTS")!.message).toContain("29 minutes");
  });
  it("Newcastle's free alternative carries only what its official pages state (no unverified shuttle times)", () => {
    expect(pickFor("newcastle")).not.toMatch(/24\/7|every 30 minutes/);
  });
  it("Southampton's £80 is the stopping-outside-the-car-parks charge, not an unpaid-visit penalty", () => {
    const r = rec("southampton");
    expect(r.penaltyPence).toBeNull();
    expect(r.penaltyNotes).toMatch(/stop to drop off or pick up outside the Short Stay and Long Stay car parks/);
    expect(buildAvoidFaqs(r, nameOf("southampton")).some((f) => /£80 penalty|penalty is £80/.test(f.answer))).toBe(false);
  });
  it("Leeds Bradford prices stays past 10 minutes from its published bands", () => {
    expect(quoteDropOff(rec("leeds-bradford"), 25, new Date("2026-12-12T12:00:00Z")).costPence).toBe(1350);
    expect(quoteDropOff(rec("leeds-bradford"), 60, new Date("2026-12-12T12:00:00Z")).costPence).toBe(1650);
  });
  it("Bournemouth isn't described as ANPR pay-on-exit (drop-off drivers take a ticket at the barrier)", () => {
    expect(rec("bournemouth").paymentDeadline).toMatch(/take a ticket at the Car Park 1 barrier/i);
    expect(rec("bournemouth").paymentDeadline).not.toMatch(/ANPR/);
  });
  it("the Blue Badge 'free for everyone' answer keeps the alternative's terms (Teesside needs a £5 spend)", () => {
    const t = buildBlueBadgeFaqs(rec("teesside"), nameOf("teesside")).find((f) => /for everyone/.test(f.question))!.answer;
    expect(t).not.toMatch(/for any driver/);
    expect(t).toContain("minimum of £5");
  });
});

describe("Dec 2026 addendum: Heathrow, Gatwick, Stansted pick-up and Bristol's shared car park", () => {
  const rec = (slug: string) => records.find((r) => r.airportSlug === slug)!;
  const faqsFor = (slug: string) => buildDropOffFaqs(rec(slug), nameOf(slug));
  const pickFor = (slug: string) => pickUpQ(faqsFor(slug))!.answer;

  it("Heathrow, Gatwick and Stansted never say pick-up uses the drop-off forecourt or its charge", () => {
    for (const slug of ["heathrow", "gatwick", "stansted"]) {
      const answer = pickFor(slug);
      expect(answer, slug).not.toMatch(/same forecourt|same charge applies|for free pick-up/i);
      expect(answer, slug).not.toContain(rec(slug).feeSummary);
      // The visible FAQ and the FAQPage JSON-LD carry the same separately verified answer.
      expect(JSON.stringify(faqPageLd(faqsFor(slug))), slug).toContain(JSON.stringify(answer).slice(1, -1));
    }
  });
  it("Heathrow: no forecourt pick-ups; Terminal Parking, T4 Priority Pick-Up and T4 Zone A priced separately", () => {
    const a = pickFor("heathrow");
    expect(a).toMatch(/not allowed in the terminal forecourt drop-off areas/);
    expect(a).toContain("£8.50 for up to 29 minutes in the Terminal Parking car park");
    expect(a).toContain("£7 for up to 10 minutes in the Terminal 4 Priority Pick-Up Area");
    expect(a).toContain("Zone A of the Park & Ride car park, which is free for up to 2 hours");
  });
  it("Heathrow's £7 drop-off charge is per entry, never 'for up to 1 minute'", () => {
    const h = rec("heathrow");
    expect(dropOffAllowanceNote(h)).toBe("per entry");
    expect(dropOffComparisonLead(h, "Heathrow")).toBe("Heathrow Airport charges £7 each time a vehicle enters the drop-off zone.");
    expect(dropOffComparisonLead(h, "Heathrow")).not.toMatch(/1 minute/);
    expect(dropOffAllowanceNote(rec("gatwick"))).toBe("for up to 10 min");
    expect(dropOffComparisonLead(rec("gatwick"), "Gatwick")).toBe("Gatwick Airport charges £10 to drop off, for up to 10 minutes.");
  });
  it("Gatwick: Short Stay or Express Pick-Up bays at the Short Stay table price", () => {
    const a = pickFor("gatwick");
    expect(a).toContain("Short Stay roll-up rates");
    expect(a).toContain("Express Pick-Up");
    expect(a).toContain("£10 for up to 30 minutes, £14 for 31–60 minutes and £18 for 1–2 hours");
    expect(a).not.toContain("£8");
    expect(a).not.toContain("£1 per additional minute");
  });
  it("Stansted: recommends Green/Blue Short Stay or Mid Stay (60 minutes free); no Express Set Down advice either way", () => {
    const a = pickFor("stansted");
    expect(a).toContain("Green and Blue Short Stay car parks");
    expect(a).toContain("£13 for up to 30 minutes");
    expect(a).toContain("Free option: the Mid Stay car park, free for the first 60 minutes");
    expect(a).toContain("doesn't recommend the Express Set Down for collecting");
    expect(a).not.toMatch(/Express Set Down is for drop-off only|don't collect there|can(?:no|')t (?:collect|pick up)/i);
    expect(a).not.toContain("£10 for up to 15 minutes");
  });
  it("Bristol (regression): a genuinely shared Drop Off & Pick Up car park is still described as shared", () => {
    const b = rec("bristol");
    expect(b.pickUp!.sameZoneAsDropOff).toBe(true);
    const a = pickFor("bristol");
    expect(a).toContain("same Drop Off & Pick Up car park at the same tariff");
    expect(a).toContain("£8.50 for up to 10 minutes");
    expect(a).not.toMatch(/same forecourt/);
  });
});

describe("site-wide invariants (every airport in the dataset)", () => {
  for (const r of records) {
    const name = nameOf(r.airportSlug);
    it(`${r.airportSlug}: no FAQ assumes pick-up works like drop-off`, () => {
      const all = [
        ...buildDropOffFaqs(r, name),
        ...(r.freeAlternative && !r.isFree ? buildAvoidFaqs(r, name) : []),
        ...buildBlueBadgeFaqs(r, name)
      ];
      for (const f of all) {
        expect(f.answer).not.toMatch(/same forecourt as drop-off|for free pick-up/i);
      }
      const pick = pickUpQ(buildDropOffFaqs(r, name));
      expect(pick).toBeDefined();
      if (!r.pickUp) {
        // Unverified: a pointer to the official page, never a price or a zone.
        expect(pick!.answer).toContain(`Official page: ${r.sourceUrl}`);
        expect(pick!.answer).not.toMatch(/£\d/);
      }
      // Nothing in the pick-up answer comes from the drop-off alternative (Dec 2026, 14th).
      expect(pick!.answer).not.toMatch(/can also be used to pick up/);
      if (r.freeAlternative) expect(pick!.answer).not.toContain(r.freeAlternative.details.replace(/[.!?]$/, ""));
      // A separate pick-up zone must not be priced with the drop-off fee summary.
      if (pick && r.pickUp && !r.pickUp.sameZoneAsDropOff) {
        expect(pick.answer).not.toContain(r.feeSummary);
      }
    });
  }
  it("options-page FAQs never add a pick-up offer of their own (only the verified details may mention it)", () => {
    for (const r of records) {
      for (const f of buildOptionsFaqs(r, null, nameOf(r.airportSlug))) {
        const templateText = r.freeAlternative ? f.answer.split(r.freeAlternative.details).join("") : f.answer;
        expect(templateText).not.toMatch(/free pick-up|for pick-up|to pick up/i);
      }
    }
  });
});

describe("14 Dec 2026: free pick-up options restored from each airport's own pick-up guidance", () => {
  const rec = (slug: string) => records.find((r) => r.airportSlug === slug)!;
  const faqsFor = (slug: string) => buildDropOffFaqs(rec(slug), nameOf(slug));
  const pickFor = (slug: string) => pickUpQ(faqsFor(slug))!.answer;

  // Each row: the free minutes the airport publishes for picking up, and the condition that must
  // travel with the offer (read from the airport's page on 14 Dec 2026).
  const cases: [slug: string, minutes: number, condition: RegExp][] = [
    ["aberdeen", 60, /free shuttle bus to meet them at the terminal/],
    ["belfast-city", 10, /reinsert it at the exit barrier within 10 minutes.*£7 for up to one hour.*at least £8/],
    ["exeter", 30, /£2 for up to an hour/],
    ["gatwick", 120, /free shuttle bus to the terminal\. After 2 hours, the standard Long Stay roll-up rates apply/],
    ["heathrow", 29, /every terminal.*30 minutes to 1 hour 59 minutes costs £10/],
    ["inverness", 15, /can't return within one hour/],
    ["leeds-bradford", 60, /exit and re-enter within the hour/],
    ["liverpool", 20, /two hours: coming back in within that time is charged at least £9/],
    ["newcastle", 90, /wait before picking passengers up.*taxis, minibuses and public vehicles/]
  ];

  it.each(cases)("%s offers its free pick-up option with its conditions", (slug, minutes, condition) => {
    const free = rec(slug).pickUp!.freeOption!;
    expect(free.minutesFree).toBe(minutes);
    const answer = pickFor(slug);
    expect(answer).toContain(`free for the first ${minutes} minutes`);
    expect(answer).toMatch(condition);
    // The visible section and the FAQPage JSON-LD carry the same answer.
    expect(JSON.stringify(faqPageLd(faqsFor(slug)))).toContain(JSON.stringify(answer).slice(1, -1));
  });

  it("free options stated on a separate page link that page (Liverpool's Drop-off 2, Newcastle's Waiting Zone)", () => {
    expect(rec("liverpool").pickUp!.freeOption!.sourceUrl).toBe("https://www.liverpoolairport.com/parking/drop-off-2");
    expect(rec("newcastle").pickUp!.freeOption!.sourceUrl).toBe("https://www.newcastleairport.com/car-parking/airport-waiting-zone");
  });

  it("Heathrow's two free facilities stay apart: Park & Ride 29 minutes everywhere, Zone A 2 hours at Terminal 4 only", () => {
    const a = pickFor("heathrow");
    expect(a).toMatch(/at Terminal 4, free pick-ups are from Zone A of the Park & Ride car park, which is free for up to 2 hours/);
    expect(a).toContain("Free option: the Park & Ride car parks, free for the first 29 minutes.");
    expect(a).not.toMatch(/Park & Ride car parks, free for (up to )?(2 hours|120 minutes)/);
  });
});

describe("14 Dec 2026 follow-ups: Glasgow and Belfast International pick-up, Newcastle and Gatwick wording", () => {
  const rec = (slug: string) => records.find((r) => r.airportSlug === slug)!;
  const faqsFor = (slug: string) => buildDropOffFaqs(rec(slug), nameOf(slug));
  const pickFor = (slug: string) => pickUpQ(faqsFor(slug))!.answer;

  it("Glasgow's pick-up uses the same Express area and tariff, with the free Long Stay hour", () => {
    expect(rec("glasgow").pickUp!.sameZoneAsDropOff).toBe(true);
    const a = pickFor("glasgow");
    expect(a).toMatch(/^Pick-up at Glasgow uses the same Express Pick Up & Drop Off area at the same price: £7 for up to 15 minutes/);
    expect(a).toContain("Free option: the Long Stay car park, free for the first 60 minutes.");
    expect(a).toMatch(/free shuttle bus to meet them at the terminal/);
    expect(JSON.stringify(faqPageLd(faqsFor("glasgow")))).toContain(JSON.stringify(a).slice(1, -1));
  });

  it("Belfast International sends greeters to its car parks and never says the drop-off zone serves pick-up", () => {
    const r = rec("belfast-international");
    expect(r.pickUp!.sameZoneAsDropOff).toBe(false);
    const a = pickFor("belfast-international");
    expect(a).not.toContain(r.feeSummary);
    expect(a).toMatch(/doesn't say whether the drop-off zone opposite the terminal can be used for collecting/);
    expect(a).toMatch(/free for the first 15 minutes\. .*After 15 minutes, normal gate rates apply/);
  });

  it("Edinburgh's pick-up stays unverified and points to the official page", () => {
    expect(rec("edinburgh").pickUp).toBeUndefined();
    expect(pickFor("edinburgh")).toMatch(/^ParkMath hasn't verified where to pick up at Edinburgh/);
  });

  it("Newcastle's drop-off Waiting Zone carries the airport's own description and no 24/7 claim", () => {
    const r = rec("newcastle");
    expect(r.freeAlternative!.details).toContain("a safe area for vehicles to wait before picking passengers up");
    expect(r.freeAlternative!.details).toContain("for taxis, minibuses and public vehicles");
    expect(`${r.freeAlternative!.details} ${r.seoDescription ?? ""} ${r.blueBadgeSeoDescription ?? ""}`).not.toMatch(/24\/7|every 30 minutes/);
  });

  it("Gatwick's pick-up text keeps only what its pages state (no unconfirmed 'outside a designated area' charge)", () => {
    const a = pickFor("gatwick");
    expect(a).not.toMatch(/outside a designated area/);
    expect(a).toContain("Express Pick-Up bays must not be used for dropping off.");
    expect(a).toContain("£18 for 1–2 hours");
  });
});
