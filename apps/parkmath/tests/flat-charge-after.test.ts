import { describe, expect, it } from "vitest";
import { loadAirports, loadDropOffDataset, type DropOffRecord } from "@mathfamily/data";
import { quoteDropOff } from "@mathfamily/engine";
import {
  buildDropOffFaqs,
  buildPriceIndex,
  dearestWorstCase,
  dropOffHowToPay,
  dropOffNonPaymentAnswer,
  dropOffTableCells,
  dropOffTimeLimitNote,
  dropOffWorstCasePence
} from "../lib/content";
import { avoidLeadFacts, buildAvoidFaqs } from "../lib/avoid-content";
import { blueBadgeLeadFacts, buildBlueBadgeFaqs } from "../lib/blue-badge-content";
import { payInstructionWithPenalty } from "../lib/payment";
import { penaltyChip, penaltyFact } from "../lib/penalty";
import { dropOffMeta } from "../lib/seo-meta";
import { GET as dropOffCsv } from "../app/data/drop-off-charges.csv/route";

// 14 Dec 2026, read on each airport's own page:
//  - Glasgow: "Pick up & Drop Off - 15 minutes £7.00 / Per minute thereafter £1.00 / After 30 mins £50.00",
//    "they will pay a premium charge on exit", paid "at the forecourt exit barrier".
//  - Aberdeen: "Drop Off - 15 minutes £7.00 / Per minute thereafter £1.00 / Flat charge after 30 mins £50.00".
// Neither publishes a maximum stay, and the £50 is a charge paid on exit, not a penalty. Until now
// ParkMath stored a 30-minute maximum and a £50 "penalty for overstaying".
// Prestwick's 1,440 minutes was the end of its price table (12–24 hours £33), not a published maximum;
// the only "maximum stay" on its parking page belongs to the minibus and coach area. Southampton's page
// says the £7 is "for stays of 20 minutes or less" and recommends Short Stay for longer, but publishes no
// maximum stay, so ParkMath no longer states one.
const records = loadDropOffDataset().records;
const airports = loadAirports();
const rec = (slug: string) => records.find((r) => r.airportSlug === slug)! as DropOffRecord;
const nameOf = (slug: string) => airports.find((a) => a.slug === slug)!.name;
const NOW = new Date("2026-12-14T12:00:00Z");

function allText(slug: string): string {
  const r = rec(slug);
  const name = nameOf(slug);
  const pay = dropOffHowToPay(r, name);
  return [
    r.feeSummary,
    dropOffTimeLimitNote(r) ?? "",
    dropOffNonPaymentAnswer(r, name),
    ...buildDropOffFaqs(r, name).map((f) => `${f.question} ${f.answer}`),
    ...(pay?.points ?? []),
    ...avoidLeadFacts(r),
    ...buildAvoidFaqs(r, name).map((f) => `${f.question} ${f.answer}`),
    ...blueBadgeLeadFacts(r),
    ...buildBlueBadgeFaqs(r, name).map((f) => `${f.question} ${f.answer}`),
    payInstructionWithPenalty(r, name) ?? "",
    r.penaltyNotes ?? "",
    penaltyChip(r) ?? "",
    penaltyFact(r) ?? "",
    Object.values(dropOffTableCells(r)).join(" | ")
  ].join("\n");
}

describe.each(["glasgow", "aberdeen"])("%s: £50 after 30 minutes is a charge, not a penalty", (slug) => {
  const r = rec(slug);

  it("stores the flat charge and no maximum stay or penalty", () => {
    expect(r.flatChargeAfter).toEqual({ afterMinutes: 30, totalPence: 5000 });
    expect(r.maxStayMinutes).toBeNull();
    expect(r.penaltyPence).toBeNull();
    expect(r.penaltyTriggers).toBeUndefined();
    expect(r.bands).toEqual([{ upToMinutes: 15, totalPence: 700 }]);
    expect(r.perMinuteAfterPence).toBe(100);
  });

  it("quotes £7, then £1 a minute to 30 minutes, then £50", () => {
    const cost = (m: number) => quoteDropOff(r, m, NOW).costPence;
    expect([cost(10), cost(15), cost(16), cost(30), cost(31), cost(90)]).toEqual([700, 700, 800, 2200, 5000, 5000]);
  });

  it("says £50 after 30 minutes and never calls it a penalty, an overstay or a maximum", () => {
    const text = allText(slug);
    expect(dropOffTimeLimitNote(r)).toMatch(/£50 after 30 minutes/);
    expect(r.feeSummary).toMatch(/£50 after 30 minutes/);
    expect(text).not.toMatch(/£50 penalty|penalty for overstaying|overstay/i);
    expect(text).not.toMatch(/max(imum)? stay|30-minute maximum|minute limit/i);
  });

  it("shows £50 as the worst case, not £7 + £1/min", () => {
    expect(dropOffWorstCasePence(r)).toBe(5000);
    const row = buildPriceIndex(records, nameOf, (s) => airports.find((a) => a.slug === s)!.iata).find((x) => x.airportSlug === slug)!;
    expect(row.worstCaseLabel).toBe("£50");
    expect(row.hasOverstayStep).toBe(true);
    expect(row.maxStayLabel).toBe("—");
    expect(row.penaltyLabel).toBe("—");
  });
});

it("Aberdeen's page still says payment is taken on exit", () => {
  // The "What happens if you don't pay" FAQ only renders with a penalty or penalty notes, so with the
  // £50 no longer a penalty it drops out for Glasgow and Aberdeen. The how-to-pay section still says it.
  expect(dropOffHowToPay(rec("aberdeen"), nameOf("aberdeen"))!.points[0]).toBe("You pay as you leave the drop-off zone, not afterwards.");
  expect(buildDropOffFaqs(rec("aberdeen"), nameOf("aberdeen")).some((f) => /penalty/i.test(f.answer))).toBe(false);
});

describe("Prestwick and Southampton: no published maximum stay", () => {
  it("Prestwick stores none, and no page text mentions 1,440 minutes or a limit", () => {
    expect(rec("prestwick").maxStayMinutes).toBeNull();
    const text = allText("prestwick");
    expect(text).not.toMatch(/1440|1,440/);
    expect(text).not.toMatch(/minute limit|max(imum)? stay is|maximum stay \d/i);
    expect(text).toMatch(/keep the stop within the 60 minutes the £4\.50 covers/);
  });

  it("Southampton stores none, and no page calls 20 minutes a limit or maximum", () => {
    const r = rec("southampton");
    expect(r.maxStayMinutes).toBeNull();
    const text = allText("southampton");
    expect(text).not.toMatch(/minute limit|also the maximum stay|20-minute max/i);
    expect(text).toMatch(/keep the stop within the 20 minutes the £7 covers/);
    // Calculator unchanged: £7 to 20 minutes, beyond the published tariff after that.
    expect(quoteDropOff(r, 20, NOW).costPence).toBe(700);
    expect(quoteDropOff(r, 21, NOW).costPence).toBeNull();
  });
});

describe("knock-on checks", () => {
  it("no airport without a published maximum stay is given a minute limit", () => {
    // Cardiff, Bournemouth and Norwich said "keep the stop under the 10-minute limit" (and so on): the
    // first band, not a limit their airports publish.
    for (const r of records.filter((x) => x.maxStayMinutes === null)) {
      const text = buildDropOffFaqs(r, nameOf(r.airportSlug)).map((f) => f.answer).join(" ");
      expect(text, r.airportSlug).not.toMatch(/minute limit/);
    }
  });

  it("Aberdeen's search description carries the £50, not a generic fallback", () => {
    expect(dropOffMeta(nameOf("aberdeen"), rec("aberdeen")).description).toMatch(/flat £50 after 30 minutes/);
  });

  it("Bristol's £60 is still the dearest worst case", () => {
    expect(dearestWorstCase(records)).toEqual({ airportSlug: "bristol", pence: 6000 });
  });

  it("the CSV shows no maximum stay or penalty for Glasgow, Aberdeen and Prestwick", async () => {
    const lines = (await dropOffCsv().text()).trim().split(/\r?\n/);
    for (const name of ["Glasgow", "Aberdeen", "Prestwick"]) {
      const line = lines.find((l) => l.includes(name))!;
      expect(line).toBeTruthy();
      expect(line).not.toMatch(/,30,50\.00,|,1440,/);
    }
  });

  it("airports that publish a maximum stay keep it", () => {
    const kept = Object.fromEntries(
      ["gatwick", "manchester", "stansted", "luton", "bristol", "london-city", "east-midlands", "southend"].map((s) => [s, rec(s).maxStayMinutes])
    );
    expect(kept).toEqual({
      gatwick: 30, manchester: 30, stansted: 30, luton: 30, bristol: 120, "london-city": 10, "east-midlands": 30, southend: 10
    });
  });
});
