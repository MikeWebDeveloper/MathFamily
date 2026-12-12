import { describe, expect, it } from "vitest";
import { loadAirports, loadDropOffDataset, type DropOffRecord } from "@mathfamily/data";
import { quoteDropOff } from "@mathfamily/engine";
import { faqPageLd } from "@mathfamily/geo";
import { buildDropOffFaqs, pickUpAnswer } from "../lib/content";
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
  it("is left out when the airport has no verified pick-up data (never assumes the drop-off zone)", () => {
    const faqs = buildDropOffFaqs(base, "X");
    expect(pickUpQ(faqs)).toBeUndefined();
    expect(faqs.some((f) => /same forecourt|for free pick-up/i.test(f.answer))).toBe(false);
  });
  it("answers from the pick-up block, never the drop-off tariff", () => {
    const answer = pickUpQ(buildDropOffFaqs({ ...base, pickUp }, "X"))!.answer;
    expect(answer).toContain("£7 for up to 20 minutes");
    expect(answer).not.toContain("£9");
    expect(answer).toContain("Verified 2026-12-12");
  });
  it("offers the free alternative for pick-up only when the airport allows it", () => {
    const unknown = pickUpAnswer({ ...base, pickUp }, "X")!;
    expect(unknown).not.toContain("Long Stay");
    const allowed = pickUpAnswer({ ...base, pickUp, freeAlternative: { ...base.freeAlternative!, pickUpAllowed: true } }, "X")!;
    expect(allowed).toContain("Long Stay car park can also be used to pick up");
    const dropOnly = pickUpAnswer({ ...base, pickUp, freeAlternative: { ...base.freeAlternative!, pickUpAllowed: false } }, "X")!;
    expect(dropOnly).toContain("Long Stay car park is for drop-off only");
    expect(dropOnly).not.toMatch(/can also be used to pick up/);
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
    expect(alt.pickUpAllowed).toBe(false);
    expect(alt.details).toMatch(/drop-off only/i);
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
    expect(pick.answer).toMatch(/JetParks 1 free drop-off is for drop-off only/);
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
    expect(pickFor("stansted")).toMatch(/Express Set Down is for drop-off only/);
    expect(pickFor("east-midlands")).toMatch(/Rapid Drop Off is for drop-off only/);
    expect(pickFor("birmingham")).toMatch(/Premium Set Down is only for dropping off/);
    expect(pickFor("cardiff")).toContain("£6.00 for 10–20 minutes");
  });
  it("a free alternative offered for pick-up always carries its conditions (re-entry charges, no-return rules)", () => {
    for (const r of records) {
      if (!r.pickUp || r.freeAlternative?.pickUpAllowed !== true) continue;
      expect(pickFor(r.airportSlug), r.airportSlug).toContain(r.freeAlternative.details.replace(/[.!?]$/, ""));
    }
    expect(pickFor("stansted")).toContain("£48");
    expect(pickFor("bristol")).toMatch(/returns within 30 minutes gets an automatic Parking Charge Notice/);
    expect(pickFor("liverpool")).toMatch(/re-entering within that time is charged at least £9/);
  });
  it("Heathrow's Park & Ride is free for 29 minutes, not 30 (both official pages charge from minute 30)", () => {
    const alt = rec("heathrow").freeAlternative!;
    expect(alt.minutesFree).toBe(29);
    expect(alt.pickUpAllowed).toBe(true);
    expect(pickFor("heathrow")).toContain("can also be used to pick up: free for 29 minutes");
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
      if (!r.pickUp) expect(pick).toBeUndefined();
      if (pick && r.freeAlternative && r.freeAlternative.pickUpAllowed !== true) {
        expect(pick.answer).not.toMatch(/can also be used to pick up/);
      }
      // A separate pick-up zone must not be priced with the drop-off fee summary.
      if (pick && r.pickUp && !r.pickUp.sameZoneAsDropOff) {
        expect(pick.answer).not.toContain(r.feeSummary);
      }
    });
    if (r.freeAlternative?.pickUpAllowed === false) {
      it(`${r.airportSlug}: a drop-off-only free alternative says so wherever its details render`, () => {
        expect(r.freeAlternative!.details).toMatch(/drop-off only/i);
      });
    }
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
