import { formatPence, loungeBreakEven, nearestAirports } from "@mathfamily/engine";
import { dropOffPaymentMode, payByPhrase } from "./payment";
import { penaltyCell, penaltyIsForNonPayment, penaltySentence, penaltyTriggerSentence } from "./penalty";
import { formatMaxStay } from "./drop-off-table";
export { dropOffPaymentMode, payByPhrase, paymentDeadlineChip, type DropOffPaymentMode } from "./payment";
import { isPublicTransportAlt, type Airport, type DropOffRecord, type LoungeRecord, type PriorityPassTier } from "@mathfamily/data";

/**
 * The token people actually search. The dataset stores official names ("London Stansted",
 * "London Heathrow"), but GSC queries are "stansted drop off charges", "heathrow drop off fee" —
 * the leading "London " buries the discriminating token and dilutes the title/H1 match. Drop it
 * for the headline label, EXCEPT where "London" is the whole brand ("London City"). The official
 * name is still used everywhere in the body and structured data.
 */
export function searchName(airportName: string): string {
  // "London City" is its own brand — never reduce it to "City".
  if (airportName === "London City") return airportName;
  const stripped = airportName.replace(/^London\s+/, "");
  return stripped.length > 0 ? stripped : airportName;
}

/**
 * One unique, indexable sentence about the time limit / tier structure of THIS airport's charge —
 * the bit that differs most between pages (Stansted's £28-over-15-min step, Bristol's escalating
 * bands, Southend's flat 10-min express). Null for free airports and flat per-entry tariffs (where
 * "time limit" is meaningless). Pure; data-driven only.
 */
export function dropOffTimeLimitNote(record: DropOffRecord): string | null {
  if (record.isFree || isPerEntryTariff(record)) return null;
  const first = record.bands[0];
  if (!first) return null;
  const maxStay = record.maxStayMinutes !== null ? ` (max stay ${record.maxStayMinutes} minutes)` : "";
  const overage = record.perMinuteAfterPence !== null ? `${formatPence(record.perMinuteAfterPence)} per minute` : null;
  // Glasgow and Aberdeen: "£50 after 30 minutes" is the price past that point, not a maximum or a penalty.
  const flat = record.flatChargeAfter
    ? `${formatPence(record.flatChargeAfter.totalPence)} after ${record.flatChargeAfter.afterMinutes} minutes`
    : null;
  if (record.bands.length >= 2) {
    const next = record.bands[1]!;
    const tail = overage ? ` After the last band it's ${overage}${flat ? `, and ${flat}` : ""}.` : flat ? ` It's ${flat}.` : "";
    return `The headline ${formatPence(first.totalPence)} covers up to ${first.upToMinutes} minutes; stay longer and it steps up to ${formatPence(next.totalPence)}${maxStay}.${tail}`;
  }
  // A published per-minute overage means the single band is NOT the whole story (East Midlands:
  // £8 for 10 min, then £1/min, max stay 30) — never claim a 2-minute stop costs the full allowance.
  if (overage) {
    return `The headline ${formatPence(first.totalPence)} covers up to ${first.upToMinutes} minutes; after that it's ${overage}${flat ? `, and ${flat}` : ""}${maxStay}.`;
  }
  // The first band is a price, not a time limit (Dec 2026): only call it the whole allowance when the
  // airport's maximum stay is the same length. Prestwick's £4.50 covers 60 minutes of a 24-hour
  // maximum stay; Newcastle publishes no maximum stay at all.
  const fee = formatPence(first.totalPence);
  if (record.maxStayMinutes === first.upToMinutes) {
    return `You get up to ${first.upToMinutes} minutes for the ${fee} charge, which is also the maximum stay — there is no cheaper shorter band, so a 2-minute stop costs the same as the full ${first.upToMinutes} minutes.`;
  }
  const limit =
    record.maxStayMinutes !== null
      ? `The maximum stay is ${record.maxStayMinutes} minutes.`
      : "ParkMath hasn't recorded a maximum stay, so check the official page before staying longer.";
  return `The ${fee} charge covers up to ${first.upToMinutes} minutes — there is no cheaper shorter band, so a 2-minute stop costs the same. ${limit}`;
}

function asSentence(text: string): string {
  const t = text.trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

/**
 * What a driver collecting someone needs, read only from the record's separately verified `pickUp`
 * block: the pick-up tariff and limit, where to go, pick-up-specific charges, and any free option
 * the airport's pick-up guidance gives. Null when pick-up isn't verified for the airport, so no page
 * ever falls back to the drop-off zone or its tariff. Nothing here is built from a drop-off field:
 * until Dec 2026 the drop-off `freeAlternative` was offered as "can also be used to pick up: free
 * for N minutes", which promised Bristol drivers free pick-up at a Waiting Zone the airport describes
 * as a place to wait before collecting from its paid car park. Shared by the visible section and the
 * FAQ/JSON-LD.
 */
export function pickUpAnswer(record: DropOffRecord, airportName: string): string | null {
  const p = record.pickUp;
  if (!p) return null;
  // The details carry the conditions (distance, bus, charges after the free period, re-entry rules),
  // so they always travel with the offer.
  const free = p.freeOption
    ? ` Free option: the ${p.freeOption.name}, free for the first ${p.freeOption.minutesFree} minutes. ${asSentence(p.freeOption.details)}`
    : "";
  return `${asSentence(p.summary)} ${asSentence(p.where)}${p.notes ? ` ${asSentence(p.notes)}` : ""}${free} Verified ${p.verifiedAt} against the official ${airportName} page.`;
}

/**
 * The pick-up answer for an airport whose pick-up arrangements haven't been verified: no price, no
 * zone and no assumption that collecting works like dropping off, only a pointer to the airport's
 * own official page (`sourceUrl`, the page the rest of the record is read from).
 */
export function pickUpUnverifiedAnswer(record: DropOffRecord, airportName: string): { text: string; url: string } {
  return {
    text: `ParkMath hasn't verified where to pick up at ${airportName} or what it costs. Collecting can use a different area, price and time limit from dropping off, so don't assume the drop-off zone or its charge applies: check the official ${airportName} page before you go.`,
    url: record.sourceUrl
  };
}

/**
 * What the headline drop-off fee buys: "per entry" for a flat per-entry tariff (Heathrow's £7 is
 * charged each time a vehicle enters a drop-off zone, so "for up to 1 min" misstates it), otherwise
 * "for up to N min". Null when the record is free or has no band.
 */
export function dropOffAllowanceNote(record: DropOffRecord): string | null {
  const first = record.bands[0];
  if (record.isFree || !first) return null;
  return isPerEntryTariff(record) ? "per entry" : `for up to ${first.upToMinutes} min`;
}

/** Lead sentence of the "How does <airport> compare …?" passage on the drop-off page. */
export function dropOffComparisonLead(record: DropOffRecord, sn: string): string {
  if (record.isFree) return `${sn} Airport lets you drop off free.`;
  const fee = formatPence(record.bands[0]?.totalPence ?? 0);
  if (isPerEntryTariff(record)) return `${sn} Airport charges ${fee} each time a vehicle enters the drop-off zone.`;
  return `${sn} Airport charges ${fee} to drop off, for up to ${record.bands[0]?.upToMinutes ?? 0} minutes.`;
}

/**
 * The answer to "What happens if you don't pay the <airport> drop-off fee?". States a penalty for not
 * paying only when the airport issues the recorded penalty for that; otherwise says how payment works
 * (at a barrier there's no deadline to miss) or that ParkMath hasn't recorded a non-payment penalty,
 * then what the recorded penalty is actually for. Pure.
 */
export function dropOffNonPaymentAnswer(record: DropOffRecord, airportName: string): string {
  if (penaltyIsForNonPayment(record)) {
    return `The penalty is ${formatPence(record.penaltyPence!)}. ${record.penaltyNotes ?? ""}`.trim();
  }
  // Free airports: only the airport's own notes (no charge to pay).
  if (record.isFree) return record.penaltyNotes ?? "";
  const search = searchName(airportName);
  const how =
    dropOffPaymentMode(record) === "pay-on-exit"
      ? "You pay as you leave the drop-off zone, so there's no payment deadline to miss."
      : `ParkMath hasn't recorded a penalty amount for not paying the ${search} drop-off charge: check the official ${airportName} page.`;
  const why =
    record.penaltyPence !== null ? ` ${airportName}'s ${formatPence(record.penaltyPence)} penalty is ${penaltyTriggerSentence(record)}.` : "";
  const notes = record.penaltyNotes ? ` ${record.penaltyPence !== null ? "" : "Also note: "}${asSentence(record.penaltyNotes)}` : "";
  return `${how}${why}${notes}`;
}

export function buildDropOffFaqs(record: DropOffRecord, airportName: string): { question: string; answer: string }[] {
  const search = searchName(airportName);
  // Number-first headline used by the conversational/AEO Q (matches "how much does it cost to drop
  // off at <airport>" pos 9, the exact phrasing answer engines extract — intel §1).
  const headline = record.isFree
    ? `Dropping off at ${search} Airport is free in the designated drop-off area`
    : `It costs ${formatPence(record.bands[0]?.totalPence ?? 0)} to drop off at ${search} Airport — ${record.feeSummary.charAt(0).toLowerCase()}${record.feeSummary.slice(1)}`;
  const faqs: { question: string; answer: string }[] = [
    // Q1 matches the dominant query phrasing ("how much is it to drop off at <airport>") and uses the
    // searched token, not the "London …" prefix.
    { question: `How much is the drop-off charge at ${search} Airport?`, answer: `${record.feeSummary} (verified ${record.verifiedAt}, per the official ${airportName} page).` },
    // Q2 matches the conversational phrasing verbatim ("how much does it cost to drop off at <airport>")
    // with a number-first answer for answer-engine extraction.
    { question: `How much does it cost to drop off at ${search}?`, answer: `${headline} (verified ${record.verifiedAt}, per the official ${airportName} page).` }
  ];

  const timeLimit = dropOffTimeLimitNote(record);
  if (timeLimit) {
    faqs.push({
      question: `Is there a time limit on the ${search} drop-off zone?`,
      answer: timeLimit
    });
  }

  if (record.paymentDeadline && !record.isFree) {
    // "How do I pay …" is the dominant query on the paid pages (GSC, Nov 2026: "pay stansted drop
    // off", "stansted drop off payment", "how to pay for stansted drop off"). The answer is the
    // How-to-pay guide's own lines, so the FAQ and the on-page section can't disagree.
    const guide = dropOffHowToPay(record, airportName);
    if (guide) faqs.push({ question: `How do I pay the ${search} drop-off charge?`, answer: guide.points.join(" ") });
  }

  const mode = dropOffPaymentMode(record);
  const payBy = payByPhrase(record);
  if (mode === "pay-later" && payBy) {
    faqs.push({
      question: `Can I pay the ${search} drop-off charge after I leave?`,
      answer: `Yes — pay by ${payBy}. ${record.penaltyNotes ?? ""}`.trim()
    });
    // When the airport's wording says payment is online, add the exact "pay … online" Q-match
    // (GSC: "southend airport drop off payment online" pos 11.6, real payment-intent demand).
    if (/online/i.test(record.paymentDeadline ?? "")) {
      faqs.push({
        question: `Can I pay the ${search} drop-off charge online?`,
        answer: `Yes — ${search} Airport's drop-off charge is paid online, not at a barrier, by ${payBy}. ${record.penaltyNotes ?? ""}`.trim()
      });
    }
  } else if (mode === "pay-on-exit") {
    // Until Nov 2026 this said "Yes — pay by Ticketless ANPR … paid on exit" for every barrier
    // airport (Newcastle, Liverpool, Leeds Bradford, …): a wrong "yes" in the FAQ JSON-LD.
    faqs.push({
      question: `Can I pay the ${search} drop-off charge after I leave?`,
      answer: `No — you pay as you leave the drop-off zone. The airport's wording: ${record.paymentDeadline!.replace(/\.$/, "")}.`
    });
  }

  // Penalty / PCN question — a high-intent query. The answer states a penalty for not paying only when
  // the airport issues it for that (`penaltyTriggers`). Until Dec 2026 it answered "The penalty is
  // £100" for Bristol, whose £100 is for stopping on red routes while its car park takes payment at
  // the exit barrier; overstay-only charges (Luton, London City) were presented the same way.
  if (record.penaltyPence !== null || record.penaltyNotes) {
    faqs.push({
      question: `What happens if you don't pay the ${search} drop-off fee?`,
      answer: dropOffNonPaymentAnswer(record, airportName)
    });
  }

  faqs.push({
    question: `Are Blue Badge holders exempt from the ${search} drop-off fee?`,
    answer: record.blueBadgePolicy
  });

  // Pick-up Q-match. GSC shows real pick-up demand on these pages ("free pick up <airport>", "how
  // much is pick up at <airport>"). Until Dec 2026 this answered "pick-up uses the same forecourt as
  // drop-off" for EVERY charging airport and offered the free drop-off alternative for pick-up, which
  // sent Manchester drivers to the Drop Off Zone (£100 charge for collecting there) and to the
  // drop-off-only JetParks 1. The answer is now built only from the record's separately verified
  // `pickUp` block. With no verified pick-up data it points to the airport's official page instead
  // of guessing (no price, no zone, no "same as drop-off").
  const unverified = pickUpUnverifiedAnswer(record, airportName);
  faqs.push({
    question: `How much is pick-up at ${search} Airport?`,
    answer: pickUpAnswer(record, airportName) ?? `${unverified.text} Official page: ${unverified.url}`
  });

  if (record.freeAlternative) {
    const alt = record.freeAlternative;
    faqs.push({
      question: `How do I avoid the ${search} drop-off fee?`,
      answer: isPublicTransportAlt(alt)
        ? `Arrive by the ${alt.name} instead of using the forecourt. ${alt.details}`
        : `Use the ${alt.name} — free for ${alt.minutesFree} minutes. ${alt.details}`
    });
  } else if (!record.isFree) {
    // No free forecourt alternative is published — answer honestly rather than imply one exists.
    // Covers the "how to avoid the <airport> drop-off charge" query the title targets (e.g. Southend).
    faqs.push({
      question: `How do I avoid the ${search} drop-off fee?`,
      answer: `${airportName} doesn't publish a free drop-off zone, so there's no way to use the forecourt without paying ${formatPence(record.bands[0]?.totalPence ?? 0)}. The honest options are to ${
        record.maxStayMinutes !== null
          ? `keep the stop under the ${record.maxStayMinutes}-minute limit`
          : record.bands[0]
            ? // No published maximum (Prestwick, Dec 2026): the first band is what the fee buys, not a limit.
              `keep the stop within the ${record.bands[0].upToMinutes} minutes the ${formatPence(record.bands[0].totalPence)} covers`
            : "keep the stop short"
      }, pre-book parking if you're staying longer than a quick drop-off, or use public transport to the terminal. Don't stop on the surrounding red routes${record.penaltyPence !== null && record.penaltyTriggers?.includes("red-route") ? ` — that risks a ${formatPence(record.penaltyPence)} penalty` : ""}.`
    });
  }
  return faqs;
}

/** Unique, data-driven lounge FAQs. Surfaces each lounge's `notes` (operator/Priority Pass
 *  caveats) plus a membership break-even verdict, instead of two generic templated questions. */
export function buildLoungeFaqs(
  record: LoungeRecord,
  airportName: string,
  ppTiers: PriorityPassTier[]
): { question: string; answer: string }[] {
  const priced = record.lounges.filter((l) => l.walkInPence !== null);
  const cheapest = [...priced].sort((a, b) => a.walkInPence! - b.walkInPence!)[0];
  const ppLounges = record.lounges.filter((l) => l.priorityPass);
  const faqs: { question: string; answer: string }[] = [];

  faqs.push({
    question: `How much does an airport lounge cost at ${airportName}?`,
    answer: cheapest
      ? `Operator pre-book prices start at ${formatPence(cheapest.walkInPence!)} (${cheapest.name}), verified ${record.verifiedAt}. Walk-up rates on the day can be higher.`
      : `Walk-in prices aren't published for ${airportName} lounges — check the official lounge pages (verified ${record.verifiedAt}).`
  });

  faqs.push({
    question: `Which ${airportName} lounges accept Priority Pass?`,
    answer: ppLounges.length
      ? `${ppLounges.map((l) => l.name).join(", ")} accept Priority Pass at ${airportName}.`
      : `None of the tracked ${airportName} lounges currently list Priority Pass access.`
  });

  for (const lounge of record.lounges) {
    if (lounge.notes && lounge.notes.trim()) {
      const price = lounge.walkInPence !== null ? ` Pre-book from ${formatPence(lounge.walkInPence)}.` : "";
      faqs.push({
        question: `What should I know before visiting ${lounge.name} at ${airportName}?`,
        answer: `${lounge.notes}${price}`
      });
    }
  }

  if (cheapest) {
    const result = loungeBreakEven(cheapest.walkInPence!, 3, ppTiers);
    faqs.push({
      question: `Is a Priority Pass membership worth it at ${airportName}?`,
      answer:
        result.verdict === "membership" && result.savingsPence > 0
          ? `For frequent flyers, yes: at 3 visits a year a ${result.best?.tier} membership saves ${formatPence(result.savingsPence)} versus paying ${formatPence(cheapest.walkInPence!)} per visit (${cheapest.name}). Occasional visitors are better off paying on the day.`
          : `At 3 visits a year, paying per visit (${formatPence(result.payAsYouGoPence)}/year) beats membership at ${airportName} — it only pays off if you visit more often.`
    });
  }

  return faqs;
}

/**
 * The display cells of one row of the hub comparison table, in DROP_OFF_TABLE_COLUMNS order after
 * "Airport": fee, £/min, time included, max stay, penalty, free alternative. "Time included" is what the
 * headline fee buys (Stansted's £10 covers 15 minutes); "Max stay" is the airport's time limit (30
 * minutes); the penalty names its trigger. Pure, so the table can be tested without rendering.
 */
export function dropOffTableCells(r: DropOffRecord): { fee: string; perMin: string; timeIncluded: string; maxStay: string; penalty: string; freeAlt: string } {
  const perMinPence = dropOffPerMinutePence(r);
  return {
    fee: r.isFree ? "Free" : formatPence(r.bands[0]?.totalPence ?? 0),
    perMin: perMinPence !== null ? `${formatPence(Math.round(perMinPence))}/min` : r.isFree ? "Free" : "Flat",
    timeIncluded: r.isFree ? "—" : isPerEntryTariff(r) ? "Per entry" : `${r.bands[0]?.upToMinutes ?? "—"} min`,
    maxStay: r.isFree ? "—" : formatMaxStay(r.maxStayMinutes),
    penalty: penaltyCell(r),
    freeAlt: r.freeAlternative
      ? isPublicTransportAlt(r.freeAlternative)
        ? `${r.freeAlternative.name} (public transport)`
        : `${r.freeAlternative.name} (${r.freeAlternative.minutesFree} min)`
      : "—"
  };
}

/** "A", "A and B", "A, B and C". */
export function andList(names: string[]): string {
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
}

/**
 * Every charging entry tied for the highest ("dearest") or lowest ("cheapest") headline fee, sorted by
 * name. Rankings name all of them: until Dec 2026 the pages named whichever tied airport happened to
 * sort last, so the hub called London Stansted the most expensive while the home page called London
 * Gatwick it, and both charge £10. Empty when nothing charges. Pure.
 */
export function tiedHeadline<T extends { name: string; isFree: boolean; feePence: number }>(
  rows: T[],
  which: "dearest" | "cheapest"
): T[] {
  const paid = rows.filter((r) => !r.isFree);
  if (paid.length === 0) return [];
  const fees = paid.map((r) => r.feePence);
  const target = which === "dearest" ? Math.max(...fees) : Math.min(...fees);
  return paid.filter((r) => r.feePence === target).sort((a, b) => a.name.localeCompare(b.name));
}

/** "London Gatwick and London Stansted at £10 each" or "Teesside International at £2.50". */
function tiedPhrase(rows: { name: string; feePence: number }[]): string {
  const fee = formatPence(rows[0]?.feePence ?? 0);
  return `${andList(rows.map((r) => r.name))} at ${fee}${rows.length > 1 ? " each" : ""}`;
}

/** Answer-first summary for the drop-off index page: how many airports are free, and the
 *  cheapest/most-expensive of those that charge (every airport tied at either end). Pure + unit-tested. */
export function dropOffIndexSummary(rows: { name: string; isFree: boolean; feePence: number }[]): string {
  const freeCount = rows.filter((r) => r.isFree).length;
  const cheapest = tiedHeadline(rows, "cheapest");
  const dearest = tiedHeadline(rows, "dearest");
  if (dearest.length === 0) return `All ${rows.length} major UK airports let you drop off free.`;
  return `${freeCount} of ${rows.length} major UK airports let you drop off free. Of those that charge, the cheapest ${cheapest.length > 1 ? "are" : "is"} ${tiedPhrase(cheapest)}; the most expensive ${dearest.length > 1 ? "are" : "is"} ${tiedPhrase(dearest)} (per drop-off, 2026).`;
}

/** Every airport tied for the highest HEADLINE drop-off charge — the first/standard band
 *  (`bands[0]`), NOT a long-stay tier or overstay penalty. Mirrors how the table, trendNote and
 *  feeBySlug all rank (always `bands[0]`), so the home hero can't accidentally headline a 2-hour
 *  tariff (e.g. Bristol's £60/120-min band) instead of the real drop-off fee, and names every
 *  airport on that fee rather than one of them. Returns null when nothing charges. */
export function dearestDropOff(
  records: Pick<DropOffRecord, "airportSlug" | "isFree" | "bands">[]
): { pence: number; airports: { airportSlug: string; upToMinutes: number }[] } | null {
  let best: { pence: number; airports: { airportSlug: string; upToMinutes: number }[] } | null = null;
  for (const r of records) {
    if (r.isFree) continue;
    const headline = r.bands[0];
    if (!headline) continue;
    const entry = { airportSlug: r.airportSlug, upToMinutes: headline.upToMinutes };
    if (best === null || headline.totalPence > best.pence) best = { pence: headline.totalPence, airports: [entry] };
    else if (headline.totalPence === best.pence) best.airports.push(entry);
  }
  return best;
}

/**
 * The step-up callout for an airport whose first band is cheaper than its top band (Stansted: £10 for
 * up to 15 minutes, £28 over 15 minutes, 30-minute maximum stay). Keeps the three facts apart: the
 * first band's price and length, the top band's price, and the maximum stay. Until Dec 2026 the
 * comparison pages said "London Stansted now charges £28 to drop off", which made the top band the
 * price and gave no source for "now". Null when there's no step up. Pure.
 */
export function dropOffStepUpNote(
  record: Pick<DropOffRecord, "isFree" | "bands" | "maxChargePence" | "maxStayMinutes" | "flatChargeAfter">,
  airportName: string
): { lead: string; detail: string } | null {
  const first = record.bands[0];
  const worst = dropOffWorstCasePence(record);
  if (record.isFree || !first || worst === null || worst <= first.totalPence) return null;
  const max = record.maxStayMinutes !== null ? `, up to the ${record.maxStayMinutes}-minute maximum stay` : "";
  return {
    lead: `${airportName} charges ${formatPence(first.totalPence)} for up to ${first.upToMinutes} minutes and ${formatPence(worst)} for longer${max}.`,
    detail: `The ${first.upToMinutes}-minute band sets the price, not the time limit.`
  };
}

/**
 * The HONEST worst-case ("max / over-stay") drop-off cost for an airport, in pence — the figure
 * the price-index headline buried by only reading `bands[0]`. This is the single most expensive
 * amount the airport ITSELF publishes for staying as long as the drop-off forecourt allows:
 *   - free airports → 0 (the forecourt is free however long you're allowed);
 *   - otherwise the GREATEST of the explicit `maxChargePence` cap (e.g. Gatwick £30), the
 *     dearest published band (the LAST band's `totalPence` — Stansted £28, Manchester £25,
 *     Bristol £60) and a published flat charge past a threshold (Glasgow, Aberdeen: £50 after 30 min);
 *   - single-band airports → the headline fee itself (Heathrow £7, Southend £8): the headline IS
 *     the worst case, so the column never overstates.
 * NEVER extrapolates from `perMinuteAfterPence` (that would fabricate an unpublished figure). Every
 * value returned traces to a literal published number in the record. Pure + unit-tested.
 */
export function dropOffWorstCasePence(
  record: Pick<DropOffRecord, "isFree" | "bands" | "maxChargePence" | "flatChargeAfter">
): number | null {
  if (record.isFree) return 0;
  const lastBand = record.bands[record.bands.length - 1];
  const bandMax = lastBand?.totalPence ?? null;
  const cap = record.maxChargePence ?? null;
  const flat = record.flatChargeAfter?.totalPence ?? null;
  if (bandMax === null && cap === null && flat === null) return null;
  return Math.max(bandMax ?? 0, cap ?? 0, flat ?? 0);
}

/** The airport with the dearest HONEST worst-case drop-off cost (the over-stay / max tier), the
 *  press-hook the headline-only ranking hid (Stansted's £28, not its £10 headline). Mirrors
 *  `dropOffWorstCasePence` so the index headline and table can never disagree. Returns null when
 *  nothing charges. Pure + unit-tested. */
export function dearestWorstCase(
  records: Pick<DropOffRecord, "airportSlug" | "isFree" | "bands" | "maxChargePence" | "flatChargeAfter">[]
): { airportSlug: string; pence: number } | null {
  let best: { airportSlug: string; pence: number } | null = null;
  for (const r of records) {
    if (r.isFree) continue;
    const worst = dropOffWorstCasePence(r);
    if (worst === null) continue;
    if (best === null || worst > best.pence) best = { airportSlug: r.airportSlug, pence: worst };
  }
  return best;
}

export function trendNote(record: DropOffRecord): string | null {
  const current = record.bands[0]?.totalPence;
  if (record.isFree || current === undefined || record.priorYearFeePence === null) return null;
  if (record.priorYearFeePence === 0) return `New charge for 2026 (${formatPence(current)})`;
  const diff = current - record.priorYearFeePence;
  if (diff === 0) return `Unchanged vs 2025 (${formatPence(current)})`;
  const direction = diff > 0 ? "Up" : "Down";
  return `${direction} ${formatPence(Math.abs(diff))} vs 2025 (${formatPence(record.priorYearFeePence)} → ${formatPence(current)})`;
}

/** A short confidence delta vs last year, or null when not comparable. */
export function freshnessDelta(record: Pick<DropOffRecord, "isFree" | "bands" | "priorYearFeePence">): string | null {
  const current = record.bands[0]?.totalPence;
  if (record.isFree || current === undefined || record.priorYearFeePence === null) return null;
  const diff = current - record.priorYearFeePence;
  if (diff === 0) return "Unchanged vs last year";
  const fmt = (p: number) => `£${(p / 100).toFixed(2)}`;
  return diff > 0 ? `Up ${fmt(diff)} vs last year` : `Down ${fmt(-diff)} vs last year`;
}

/** The payment-deadline caveat text, driven by the real data (never generic copy). */
export interface DropOffPayGuide {
  heading: string;
  points: string[];
  officialUrl: string;
}

/**
 * The drop-off page's "How to pay" section, and the "How do I pay …" FAQ answer. Every line comes
 * from the record: the payment mode its wording implies, the wording itself, and the penalty. It
 * says "online" only when the airport's wording does, and never invents a payment URL: the link is
 * the record's own official source page. Null for free airports.
 */
export function dropOffHowToPay(record: DropOffRecord, airportName: string): DropOffPayGuide | null {
  if (record.isFree) return null;
  const search = searchName(airportName);
  const mode = dropOffPaymentMode(record);
  const points: string[] = [];
  if (mode === "pay-later") {
    const by = payByPhrase(record);
    points.push(by ? `You pay after your visit: by ${by}.` : "You pay after your visit, by the deadline below.");
  } else if (mode === "pay-on-exit") {
    points.push("You pay as you leave the drop-off zone, not afterwards.");
  } else {
    // About our data, not the airport: a null field doesn't mean the airport publishes nothing.
    points.push(`We haven't recorded how ${airportName} takes payment for drop-off. Check the official page before you travel.`);
  }
  const wording = record.paymentDeadline?.replace(/\.$/, "").trim();
  // Quote the airport only when it adds something ("(can also pay in advance or on the day)").
  if (wording && wording.toLowerCase() !== payByPhrase(record)?.toLowerCase()) points.push(`The airport's wording: ${wording}.`);
  // Dataset notes don't always end in a full stop ("Red Route … on airport roads"); each point is a sentence.
  const asSentence = (s: string) => (/[.!?]$/.test(s.trim()) ? s.trim() : `${s.trim()}.`);
  if (record.penaltyPence !== null) {
    // Worded by what triggers it (non-payment, overstay, red routes), never "if you don't pay" by default.
    points.push(`${penaltySentence(record)}${record.penaltyNotes ? ` ${asSentence(record.penaltyNotes)}` : ""}`);
  } else if (record.penaltyNotes) {
    // Without an amount the notes are other rules (red routes, re-entry), not a non-payment penalty.
    points.push(`Also note: ${asSentence(record.penaltyNotes)}`);
  }
  return { heading: `How to pay the ${search} drop-off charge`, points, officialUrl: record.sourceUrl };
}

/**
 * Effective £-per-minute for the HEADLINE band — the "you're charged by the minute" data-PR metric.
 * It is the headline fee divided by the minutes you actually get for it (`bands[0].upToMinutes`),
 * i.e. the worst-case £/min if you only stop for a moment. Returns null when this framing is
 * meaningless: free airports (0) and flat per-entry tariffs (the charge isn't time-based, so
 * "per minute" would mislead — e.g. Heathrow's nominal 1-minute band).
 */
export function dropOffPerMinutePence(record: Pick<DropOffRecord, "isFree" | "bands"> & Partial<DropOffRecord>): number | null {
  if (record.isFree) return null;
  const first = record.bands[0];
  if (!first || first.upToMinutes <= 0) return null;
  if (isPerEntryTariff(record as DropOffRecord)) return null;
  return first.totalPence / first.upToMinutes;
}

export interface LeagueEntry {
  airportSlug: string;
  name: string;
  /** headline fee pence (bands[0]); 0 when free */
  feePence: number;
  /** minutes the headline fee buys (bands[0].upToMinutes); 0 when free/per-entry */
  minutes: number;
  /** effective £/min in pence, or null when not a time-based charge (free / per-entry) */
  perMinutePence: number | null;
  isFree: boolean;
  isPerEntry: boolean;
}

/**
 * Build the £-per-minute league table: every airport, with the worst-value-per-minute first.
 * Time-based tariffs are ranked by £/min (descending); per-entry and free airports are ranked
 * last (they have no honest per-minute figure) and sorted among themselves by headline fee.
 * Pure + unit-tested — drives the public "most & least expensive to drop off" ranking.
 */
export function buildDropOffLeague(
  records: (Pick<DropOffRecord, "airportSlug" | "isFree" | "bands"> & Partial<DropOffRecord>)[],
  nameFor: (slug: string) => string
): LeagueEntry[] {
  const entries: LeagueEntry[] = records.map((r) => {
    const first = r.bands[0];
    const perEntry = !r.isFree && isPerEntryTariff(r as DropOffRecord);
    return {
      airportSlug: r.airportSlug,
      name: nameFor(r.airportSlug),
      feePence: r.isFree ? 0 : (first?.totalPence ?? 0),
      minutes: r.isFree || perEntry ? 0 : (first?.upToMinutes ?? 0),
      perMinutePence: dropOffPerMinutePence(r),
      isFree: r.isFree,
      isPerEntry: perEntry
    };
  });
  return entries.sort((a, b) => {
    // Time-based (has a per-minute figure) always ranks above per-entry/free.
    if (a.perMinutePence !== null && b.perMinutePence !== null) return b.perMinutePence - a.perMinutePence;
    if (a.perMinutePence !== null) return -1;
    if (b.perMinutePence !== null) return 1;
    // Among non-per-minute (per-entry / free): dearer headline fee first.
    return b.feePence - a.feePence;
  });
}

/**
 * Number-first, source-cited answer paragraph for the comparison hub (GEO/AEO citation asset).
 * Leads with hard numbers (how many airports charge, the dearest & cheapest headline fee, and the
 * worst £/min) so an answer engine can lift one self-contained, sourced sentence. Pure + tested.
 */
export function dropOffHubAnswer(
  league: LeagueEntry[],
  verifiedDate: string
): string {
  const charging = league.filter((e) => !e.isFree);
  const free = league.filter((e) => e.isFree);
  const cheapest = tiedHeadline(league, "cheapest");
  const dearest = tiedHeadline(league, "dearest");
  // "X at £10", or "£10, shared by X and Y" when airports tie on the fee.
  const atFee = (rows: LeagueEntry[]) =>
    rows.length > 1
      ? `${formatPence(rows[0]!.feePence)}, shared by ${andList(rows.map((r) => r.name))}`
      : `${rows[0]!.name} at ${formatPence(rows[0]!.feePence)}`;
  const perMin = league.filter((e) => e.perMinutePence !== null);
  const worstPerMin = perMin[0]; // league is already £/min-descending
  const fmtVerified = new Date(`${verifiedDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC"
  });
  const total = league.length;
  const parts: string[] = [];
  parts.push(
    `As of ${fmtVerified}, ${charging.length} of the ${total} largest UK airports charge to drop a passenger off at the terminal${free.length ? `; ${free.length} still let you drop off free` : ""}.`
  );
  if (dearest.length && cheapest.length) {
    parts.push(`The most expensive headline fee is ${atFee(dearest)}, and the cheapest charge is ${atFee(cheapest)}.`);
  }
  if (worstPerMin && worstPerMin.perMinutePence !== null) {
    parts.push(
      `Measured per minute of allowance, the worst value is ${worstPerMin.name} at ${formatPence(Math.round(worstPerMin.perMinutePence))}/minute (${formatPence(worstPerMin.feePence)} for up to ${worstPerMin.minutes} minutes).`
    );
  }
  parts.push("Every figure is read from each airport's own official page and date-stamped below.");
  return parts.join(" ");
}

export function isPerEntryTariff(record: DropOffRecord): boolean {
  const first = record.bands[0];
  return !record.isFree && record.bands.length === 1 && first !== undefined && first.upToMinutes <= 1;
}

/**
 * Concrete "(£X for up to Y minutes)" anchor for the headline answer — but ONLY when it adds
 * something. Returns null when:
 *  - the record is free / has no band;
 *  - it's a flat per-entry tariff (the "for up to 1 minute" framing is misleading — the charge
 *    is per entry, not per minute);
 *  - feeSummary already states that exact "£X for up to Y minutes…" phrasing (appending it would
 *    duplicate the price, e.g. "…max stay 30 minutes) (£10 for up to 10 minutes)").
 */
export function bandPriceParenthetical(record: DropOffRecord): string | null {
  const first = record.bands[0];
  if (record.isFree || !first || isPerEntryTariff(record)) return null;
  const price = formatPence(first.totalPence);
  const phrase = `${price} for up to ${first.upToMinutes} minute`; // matches "minute" and "minutes"
  if (record.feeSummary.toLowerCase().includes(phrase.toLowerCase())) return null;
  return `${price} for up to ${first.upToMinutes} minutes`;
}

/**
 * One citable row of the UK Airport Drop-Off Price Index — every figure read straight from the
 * record (NO new/derived prices beyond the per-minute metric the league already exposes), each
 * carrying its own source URL + verified date so the row is independently citable.
 */
export interface PriceIndexRow {
  rank: number;
  airportSlug: string;
  airportName: string;
  iata: string;
  isFree: boolean;
  feePence: number; // 0 when free — the HEADLINE band only
  fee: string; // "Free" | "£10.00"
  /** The honest worst-case (max / over-stay) cost in pence — the dearest tier the airport itself
   *  publishes (last band or maxChargePence). 0 when free; equals feePence for single-band airports. */
  worstCasePence: number | null;
  /** Display label for the worst-case cost: "Free" | "£28" | "£9 + £1/min" (per-minute overage, no
   *  published cap) | "—" (when no max is published). */
  worstCaseLabel: string;
  /** True when the worst case is strictly dearer than the headline (a hidden over-stay step exists,
   *  e.g. Stansted £10→£28) — lets the UI flag the airports whose real top price the headline hid. */
  hasOverstayStep: boolean;
  upToMinutes: number | null; // band[0].upToMinutes; null when free/per-entry
  timeLabel: string; // "10 min" | "Per entry" | "—" — what the headline fee buys, not a time limit
  maxStayLabel: string; // "30 min" | "2 hours" | "—" — the airport's maximum stay, its own column
  perMinutePence: number | null;
  perMinLabel: string; // "£1.00/min" | "Flat" | "Free"
  penaltyPence: number | null;
  penaltyLabel: string; // "£100.00" | "—"
  freeAlternative: string; // human label or "—"
  yoy: string | null; // trendNote, when a prior-year figure exists
  sourceUrl: string;
  verifiedAt: string;
}

/**
 * Build the ranked Price Index: free airports first (rank ascending), then charging airports
 * cheapest→dearest by HEADLINE fee. Pure + unit-tested. Reuses the same band/per-minute logic as
 * the league table so the two never disagree. `nameFor`/`iataFor` resolve airport metadata so this
 * stays correct if the dataset changes. NEVER invents or rounds a published price.
 */
export function buildPriceIndex(
  records: DropOffRecord[],
  nameFor: (slug: string) => string,
  iataFor: (slug: string) => string
): PriceIndexRow[] {
  const sorted = [...records].sort((a, b) => {
    // Free airports first (a £0 forecourt is the cheapest possible "fee").
    if (a.isFree && !b.isFree) return -1;
    if (b.isFree && !a.isFree) return 1;
    const fa = a.bands[0]?.totalPence ?? 0;
    const fb = b.bands[0]?.totalPence ?? 0;
    if (fa !== fb) return fa - fb; // cheapest charge first
    return nameFor(a.airportSlug).localeCompare(nameFor(b.airportSlug));
  });
  return sorted.map((r, i) => {
    const first = r.bands[0];
    const perEntry = !r.isFree && isPerEntryTariff(r);
    const perMin = dropOffPerMinutePence(r);
    const feePence = r.isFree ? 0 : (first?.totalPence ?? 0);
    const worstCasePence = dropOffWorstCasePence(r);
    return {
      rank: i + 1,
      airportSlug: r.airportSlug,
      airportName: nameFor(r.airportSlug),
      iata: iataFor(r.airportSlug),
      isFree: r.isFree,
      feePence,
      fee: r.isFree ? "Free" : formatPence(feePence),
      worstCasePence,
      // A per-minute overage with no published cap has no top figure to show: "£9 + £1/min", not £9.
      worstCaseLabel: r.isFree
        ? "Free"
        : worstCasePence === null
          ? "—"
          : r.perMinuteAfterPence !== null && r.maxChargePence === null && !r.flatChargeAfter
            ? `${formatPence(worstCasePence)} + ${formatPence(r.perMinuteAfterPence)}/min`
            : formatPence(worstCasePence),
      hasOverstayStep: !r.isFree && worstCasePence !== null && worstCasePence > feePence,
      upToMinutes: r.isFree || perEntry ? null : (first?.upToMinutes ?? null),
      timeLabel: r.isFree ? "—" : perEntry ? "Per entry" : first ? `${first.upToMinutes} min` : "—",
      maxStayLabel: r.isFree ? "—" : formatMaxStay(r.maxStayMinutes),
      perMinutePence: perMin,
      perMinLabel: perMin !== null ? `${formatPence(Math.round(perMin))}/min` : r.isFree ? "Free" : "Flat",
      penaltyPence: r.penaltyPence,
      penaltyLabel: penaltyCell(r),
      freeAlternative: r.freeAlternative
        ? isPublicTransportAlt(r.freeAlternative)
          ? `${r.freeAlternative.name} (public transport)`
          : `${r.freeAlternative.name} (${r.freeAlternative.minutesFree} min)`
        : "—",
      yoy: trendNote(r),
      sourceUrl: r.sourceUrl,
      verifiedAt: r.verifiedAt
    };
  });
}

/**
 * A citable "this just changed" sentence for the airport's OWN page — the exact freshness/news hook
 * that gets independent pickup (BBC, Reddit, competitor blogs all frame the Stansted rise as "new
 * this year"), but which previously only surfaced on the /drop-off-charges hub's keystone wedge, not
 * on the airport's own page. Parses the existing `penaltyNotes` field for a "(from <date>)" pattern —
 * the SAME field the hub already reads for its own wedge — so this never invents a date: airports
 * without that exact dated pattern in their real data simply return null. Pure + unit-tested.
 */
export function dropOffChangeNote(record: Pick<DropOffRecord, "isFree" | "bands" | "penaltyNotes">, airportName: string): string | null {
  if (record.isFree || record.bands.length < 2) return null;
  const notes = record.penaltyNotes ?? "";
  const match = notes.match(/\(from ([^)]+)\)/i);
  if (!match) return null;
  const date = match[1]!.trim();
  const first = record.bands[0]!;
  const next = record.bands[1]!;
  return `This is a recent change: ${airportName}'s step-up to ${formatPence(next.totalPence)} for stays over ${first.upToMinutes} minutes took effect from ${date} — several guides and aggregators still quote the old ${formatPence(first.totalPence)} flat rate.`;
}

export interface DropOffComparisonRow {
  slug: string;
  name: string;
  isFree: boolean;
  /** "Free" | "£10.00" */
  fee: string;
  upToMinutes: number | null;
}

/**
 * Fee-comparison rows for "how does X compare to other airports" — always includes Heathrow (the
 * UK's busiest airport, the default benchmark searchers compare every other charge against —
 * confirmed by real "how does Stansted compare to Heathrow" search demand) when it isn't the airport
 * itself, then fills the remaining slots with the nearest airports by great-circle distance (reusing
 * the same `nearestAirports` haversine helper the homepage's "find airports near me" tool uses, so
 * "nearby" means the same thing everywhere on the site). Skips any candidate without a drop-off
 * record. Every figure returned is the SAME verified record used on that airport's own page — never
 * a new or derived number. Pure + unit-tested.
 */
export function nearbyDropOffComparison(
  airport: Pick<Airport, "slug" | "lat" | "lng">,
  allAirports: Airport[],
  allRecords: Pick<DropOffRecord, "airportSlug" | "isFree" | "bands">[],
  count = 3
): DropOffComparisonRow[] {
  const BENCHMARK_SLUG = "heathrow";
  const candidates: Airport[] = [];
  if (airport.slug !== BENCHMARK_SLUG) {
    const benchmark = allAirports.find((a) => a.slug === BENCHMARK_SLUG);
    if (benchmark) candidates.push(benchmark);
  }
  const others = allAirports.filter((a) => a.slug !== airport.slug && a.slug !== BENCHMARK_SLUG);
  for (const { airport: near } of nearestAirports(airport.lat, airport.lng, others, others.length)) {
    if (candidates.length >= count) break;
    candidates.push(near);
  }

  const rows: DropOffComparisonRow[] = [];
  for (const candidate of candidates.slice(0, count)) {
    const r = allRecords.find((x) => x.airportSlug === candidate.slug);
    if (!r) continue;
    const first = r.bands[0];
    rows.push({
      slug: candidate.slug,
      name: candidate.name,
      isFree: r.isFree,
      fee: r.isFree ? "Free" : first ? formatPence(first.totalPence) : "—",
      upToMinutes: r.isFree || !first ? null : first.upToMinutes
    });
  }
  return rows;
}
