import { describe, expect, it } from "vitest";
import { DropOffRecordSchema, loadAirports, loadDropOffDataset, type DropOffRecord } from "@mathfamily/data";
import { faqPageLd } from "@mathfamily/geo";
import {
  buildDropOffFaqs,
  buildPriceIndex,
  dearestDropOff,
  dropOffHowToPay,
  dropOffHubAnswer,
  dropOffIndexSummary,
  dropOffStepUpNote,
  dropOffTableCells,
  dropOffTimeLimitNote,
  buildDropOffLeague,
  pickUpAnswer
} from "../lib/content";
import { DROP_OFF_TABLE_COLUMNS } from "../lib/drop-off-table";
import { avoidLeadFacts, buildAvoidFaqs } from "../lib/avoid-content";
import { blueBadgeLeadFacts, buildBlueBadgeFaqs } from "../lib/blue-badge-content";
import { payInstructionWithPenalty } from "../lib/payment";
import { penaltyCell, penaltyChip, penaltyFact, penaltyIsForNonPayment } from "../lib/penalty";
import { GET as dropOffCsv } from "../app/data/drop-off-charges.csv/route";

// 14 Dec 2026 round, from a check of the live site against official pages:
//  - pick-up is stored apart from drop-off, and no pick-up text is built from a drop-off field;
//  - the first tariff band, the maximum stay, the payment method and what triggers a penalty are kept
//    apart (Bristol's £100 is for stopping on red routes; its car park takes payment at the barrier);
//  - the comparison pages name every airport tied on the top fee, and Stansted's £28 is a price band,
//    not "the charge to drop off".
// East Midlands and London City test separate pick-up facilities; Bristol and Luton genuinely shared
// ones; Stansted the difference between a price band and a maximum stay.

const records = loadDropOffDataset().records;
const airports = loadAirports();
const nameOf = (slug: string) => airports.find((a) => a.slug === slug)!.name;
const rec = (slug: string) => records.find((r) => r.airportSlug === slug)!;
const faqsFor = (slug: string) => buildDropOffFaqs(rec(slug), nameOf(slug));
const faq = (slug: string, start: string) => faqsFor(slug).find((f) => f.question.startsWith(start))!.answer;
const pickFor = (slug: string) => faq(slug, "How much is pick-up at");

describe("separate pick-up facilities: East Midlands and London City", () => {
  it("East Midlands: pick-up is Short Stay 1 at £12 for 30 minutes; Rapid Drop Off appears only as drop-off only", () => {
    const r = rec("east-midlands");
    expect(r.pickUp!.sameZoneAsDropOff).toBe(false);
    const a = pickFor("east-midlands");
    expect(a).toContain("£12 for up to 30 minutes in the Short Stay 1 car park");
    expect(a).toContain("Rapid Drop Off is for drop-off only");
    expect(a.replace("Rapid Drop Off is for drop-off only", "")).not.toMatch(/Rapid Drop/i);
    expect(a).not.toContain("£8");
    expect(a).not.toContain(r.feeSummary);
    expect(a).toContain("Free option: the Long Stay 2 car park, free for the first 60 minutes");
    expect(a).toContain("shuttle bus is currently unavailable");
    expect(r.pickUp!.sourceUrl).toBe("https://www.eastmidlandsairport.com/getting-to-and-from/pick-up-and-drop-off/");
  });

  it("London City: the Pick-Up area at £10 for 20 minutes, Main Stay for longer, and no DLR or £8 drop-off tariff", () => {
    const r = rec("london-city");
    expect(r.pickUp).toBeDefined();
    expect(r.pickUp!.sameZoneAsDropOff).toBe(false);
    expect(r.pickUp!.sourceUrl).toBe("https://www.londoncityairport.com/parking/pick-up");
    const a = pickFor("london-city");
    expect(a).toContain("£10 for up to 20 minutes in the Pick-Up area");
    expect(a).toContain("Follow the 'Pick-Up' signs");
    expect(a).toContain("Main Stay car park");
    expect(a).not.toMatch(/DLR|Docklands/);
    expect(a).not.toContain("£8");
    expect(a).not.toMatch(/hasn't verified/);
  });

  it("London City's non-payment answer keeps the airport's PCN warning; its £100 is the overstay charge", () => {
    const r = rec("london-city");
    expect(r.penaltyTriggers).toEqual(["overstay"]);
    const a = faq("london-city", "What happens if you don't pay");
    expect(a).toMatch(/^ParkMath hasn't recorded a penalty amount for not paying the London City drop-off charge/);
    expect(a).toContain("London City's £100 penalty is for staying past the 10-minute maximum.");
    expect(a).toContain("If you don't pay and don't have a Blue Badge exemption, London City issues a Parking Charge Notice; its page doesn't give the amount.");
    expect(a).not.toMatch(/The penalty is £100/);
  });

  it("London City's DLR stays a public-transport drop-off alternative, never a free car pick-up", () => {
    const r = rec("london-city");
    expect(r.freeAlternative!.kind).toBe("public-transport");
    expect(r.pickUp!.freeOption).toBeUndefined();
    expect(faq("london-city", "How do I avoid")).toMatch(/^Arrive by the Docklands Light Railway \(DLR\) instead of using the forecourt/);
    expect(dropOffTableCells(r).freeAlt).toBe("Docklands Light Railway (DLR) (public transport)");
  });
});

describe("shared pick-up facilities: Bristol and Luton", () => {
  it("Bristol and Luton say pick-up uses the same facility at the same tariff", () => {
    for (const slug of ["bristol", "luton"]) {
      expect(rec(slug).pickUp!.sameZoneAsDropOff, slug).toBe(true);
      expect(pickFor(slug), slug).toMatch(/uses the same .* at the same tariff/);
      expect(pickFor(slug), slug).not.toMatch(/free pick-up|free terminal|can also be used to pick up/i);
    }
  });

  it("Bristol's Waiting Zone is a free place to wait, not free collection at the terminal", () => {
    const a = pickFor("bristol");
    expect(a).toContain("Free option: the Waiting Zone, free for the first 60 minutes");
    expect(a).toContain("a place to wait before collecting from the Drop Off & Pick Up car park, where charges apply");
    expect(a).toContain("It isn't at the terminal");
    expect(a).toContain("From 19 October to 18 December 2026 it's at a temporary site");
    expect(a).toContain("Payment is taken at the exit barrier");
  });

  it("Luton's free option is the Long Stay car park by shuttle bus, after the shared zone's 30-minute maximum", () => {
    const a = pickFor("luton");
    expect(a).toContain("£9 for up to 12 minutes, then £1 per minute, maximum stay 30 minutes");
    expect(a).toContain("Free option: the Long Stay car park, free for the first 120 minutes");
    expect(a).toContain("Bus Bay B");
    expect(a).toContain("online only, by midnight the following day");
  });
});

describe("Bristol's £100 is a red-route charge; its car park is paid at the exit barrier", () => {
  const b = rec("bristol");
  const name = nameOf("bristol");

  it("records the trigger and the payment method", () => {
    expect(b.penaltyPence).toBe(10000);
    expect(b.penaltyTriggers).toEqual(["red-route"]);
    expect(penaltyIsForNonPayment(b)).toBe(false);
    expect(b.paymentDeadline).toMatch(/payment is taken at the exit barrier with contactless or Chip & PIN/);
  });

  it("the non-payment FAQ says you pay on exit and what the £100 is actually for", () => {
    const a = faq("bristol", "What happens if you don't pay");
    expect(a).toMatch(/^You pay as you leave the drop-off zone, so there's no payment deadline to miss\./);
    expect(a).toContain("Bristol's £100 penalty is for stopping on the airport's red routes.");
    expect(a).not.toMatch(/The penalty is £100/);
    expect(faq("bristol", "Can I pay the Bristol drop-off charge after I leave")).toMatch(/^No — you pay as you leave/);
  });

  it("no chip, fact, callout or FAQ calls it a penalty for not paying", () => {
    expect(penaltyChip(b)).toBe("£100 penalty for stopping on red routes");
    expect(penaltyFact(b)).toBe("Penalty for stopping on red routes: £100");
    expect(penaltyCell(b)).toBe("£100 (red route)");
    expect(payInstructionWithPenalty(b, name)).toBe(
      "Bristol takes payment as you leave the drop-off zone, not afterwards — a £100 penalty applies for stopping on the airport's red routes."
    );
    const text = [
      ...faqsFor("bristol").map((f) => f.answer),
      ...dropOffHowToPay(b, name)!.points,
      ...avoidLeadFacts(b),
      ...buildAvoidFaqs(b, name).map((f) => f.answer),
      ...blueBadgeLeadFacts(b),
      ...buildBlueBadgeFaqs(b, name).map((f) => f.answer)
    ].join("\n");
    expect(text).not.toMatch(/if unpaid|unpaid visit|don't pay or overstay|penalty is £100|missing it risks|risk a £100/i);
  });
});

describe("Stansted: a price band is not a maximum stay", () => {
  const s = rec("stansted");

  it("keeps £10 for up to 15 minutes, £28 over 15 minutes and the 30-minute maximum apart", () => {
    expect(s.bands).toEqual([
      { upToMinutes: 15, totalPence: 1000 },
      { upToMinutes: 30, totalPence: 2800 }
    ]);
    expect(s.maxStayMinutes).toBe(30);
    const cells = dropOffTableCells(s);
    expect(cells.fee).toBe("£10");
    expect(cells.timeIncluded).toBe("15 min");
    expect(cells.maxStay).toBe("30 min");
    expect(cells.penalty).toBe("£100 (unpaid)");
    expect(dropOffTimeLimitNote(s)).toBe("The headline £10 covers up to 15 minutes; stay longer and it steps up to £28 (max stay 30 minutes).");
  });

  it("the comparison pages' banner never says Stansted charges £28 to drop off", () => {
    const note = dropOffStepUpNote(s, nameOf("stansted"))!;
    expect(note.lead).toBe("London Stansted charges £10 for up to 15 minutes and £28 for longer, up to the 30-minute maximum stay.");
    expect(note.detail).toBe("The 15-minute band sets the price, not the time limit.");
    expect(`${note.lead} ${note.detail}`).not.toMatch(/now charges|£28 to drop off|old figure/);
    expect(dropOffStepUpNote(rec("heathrow"), "London Heathrow")).toBeNull();
  });
});

describe("comparison table, rankings and structured data agree", () => {
  it("the table has a column for each cell, with Time included and Max stay apart and no 'Time limit'", () => {
    expect([...DROP_OFF_TABLE_COLUMNS]).toEqual(["Airport", "Fee", "£/min", "Time included", "Max stay", "Penalty", "Free alternative", "Verified"]);
    for (const r of records) {
      expect(Object.keys(dropOffTableCells(r)), r.airportSlug).toHaveLength(DROP_OFF_TABLE_COLUMNS.length - 2);
    }
  });

  it("the price index keeps time included, max stay and top charge in separate columns", () => {
    const rows = buildPriceIndex(records, nameOf, (slug) => airports.find((a) => a.slug === slug)!.iata);
    const stn = rows.find((r) => r.airportSlug === "stansted")!;
    expect([stn.fee, stn.timeLabel, stn.maxStayLabel, stn.worstCaseLabel, stn.penaltyLabel]).toEqual(["£10", "15 min", "30 min", "£28", "£100 (unpaid)"]);
    // Per-minute overage with no published cap: no single top figure exists, so none is invented.
    const ltn = rows.find((r) => r.airportSlug === "luton")!;
    expect([ltn.timeLabel, ltn.maxStayLabel, ltn.worstCaseLabel]).toEqual(["12 min", "30 min", "£9 + £1/min"]);
    expect(rows.find((r) => r.airportSlug === "gatwick")!.worstCaseLabel).toBe("£30");
    const brs = rows.find((r) => r.airportSlug === "bristol")!;
    expect([brs.timeLabel, brs.maxStayLabel, brs.penaltyLabel]).toEqual(["10 min", "2 hours", "£100 (red route)"]);
  });

  it("London Gatwick and London Stansted are named together as the most expensive £10 headline fee", () => {
    const rows = records.map((r) => ({ name: nameOf(r.airportSlug), isFree: r.isFree, feePence: r.bands[0]?.totalPence ?? 0 }));
    expect(dropOffIndexSummary(rows)).toContain("the most expensive are London Gatwick and London Stansted at £10 each");
    const league = buildDropOffLeague(records, nameOf);
    expect(dropOffHubAnswer(league, "2026-12-14")).toContain("The most expensive headline fee is £10, shared by London Gatwick and London Stansted");
    const d = dearestDropOff(records)!;
    expect(d.pence).toBe(1000);
    expect(d.airports.map((a) => a.airportSlug).sort()).toEqual(["gatwick", "stansted"]);
  });

  it("the open-data CSV says what each penalty is for", async () => {
    const lines = (await dropOffCsv().text()).trim().split(/\r?\n/);
    expect(lines[0]).toBe("airport,iata,fee,max_stay_minutes,penalty_gbp,penalty_trigger,free_alternative,verified_at,source_url");
    const row = (name: string) => lines.find((l) => l.startsWith(`${name},`))!;
    expect(row("Bristol")).toContain(",120,100.00,red-route,Waiting Zone,");
    expect(row("Manchester")).toContain(",30,100.00,non-payment; overstay,");
    expect(row("London City")).toContain(",10,100.00,overstay,");
  });

  it("every airport's FAQPage JSON-LD carries exactly its visible FAQ answers", () => {
    for (const r of records) {
      const faqs = buildDropOffFaqs(r, nameOf(r.airportSlug));
      const ld = faqPageLd(faqs) as { mainEntity: { name: string; acceptedAnswer: { text: string } }[] };
      expect(ld.mainEntity.map((q) => [q.name, q.acceptedAnswer.text]), r.airportSlug).toEqual(faqs.map((f) => [f.question, f.answer]));
    }
  });
});

describe("site-wide invariants for penalties and pick-up (every airport)", () => {
  for (const r of records) {
    const name = nameOf(r.airportSlug);
    it(`${r.airportSlug}: a penalty is only worded as non-payment when the airport issues it for that`, () => {
      if (penaltyIsForNonPayment(r)) return;
      const text = [
        ...buildDropOffFaqs(r, name).map((f) => f.answer),
        ...(dropOffHowToPay(r, name)?.points ?? []),
        ...(r.freeAlternative && !r.isFree ? [...avoidLeadFacts(r), ...buildAvoidFaqs(r, name).map((f) => f.answer)] : []),
        ...blueBadgeLeadFacts(r),
        ...buildBlueBadgeFaqs(r, name).map((f) => f.answer),
        penaltyChip(r) ?? "",
        penaltyCell(r)
      ].join("\n");
      expect(text).not.toMatch(/if unpaid|\(unpaid|unpaid visit|don't pay or overstay|The penalty is £|missing it risks/);
    });
    it(`${r.airportSlug}: no pick-up text promises free pick-up at the terminal or borrows the drop-off alternative`, () => {
      const a = pickUpAnswer(r, name);
      if (!a) return;
      expect(a).not.toMatch(/free pick-up at the terminal|free terminal pick-up|can also be used to pick up|same forecourt/i);
    });
  }

  it("the no-free-alternative answer only ties a penalty to red routes when that is its trigger", () => {
    const stn = rec("stansted");
    const noAlt = (triggers: DropOffRecord["penaltyTriggers"]) =>
      buildDropOffFaqs({ ...stn, freeAlternative: null, penaltyTriggers: triggers }, "X").find((f) => f.question.startsWith("How do I avoid"))!.answer;
    expect(noAlt(["non-payment"])).not.toMatch(/red routes — that risks/);
    expect(noAlt(["red-route"])).toContain("Don't stop on the surrounding red routes — that risks a £100 penalty.");
  });

  it("the schema requires a trigger with every penalty amount, and none without one", () => {
    const base = rec("stansted");
    const noTrigger: DropOffRecord = { ...base, penaltyTriggers: undefined };
    expect(DropOffRecordSchema.safeParse(noTrigger).success).toBe(false);
    const strayTrigger: DropOffRecord = { ...base, penaltyPence: null, penaltyTriggers: ["overstay"] };
    expect(DropOffRecordSchema.safeParse(strayTrigger).success).toBe(false);
    expect(DropOffRecordSchema.safeParse({ ...base, freeAlternative: { ...base.freeAlternative!, pickUpAllowed: true } }).success).toBe(false);
  });
});
