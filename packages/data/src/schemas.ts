import { z } from "zod";
import { IsoDate, Slug, HttpUrl } from "./zod-helpers";

// Issue 2: strict objects; Issue 3: IATA must be exactly 3 uppercase letters
export const AirportSchema = z.strictObject({
  name: z.string().min(1),
  slug: Slug,
  iata: z.string().regex(/^[A-Z]{3}$/, "expected 3-letter uppercase IATA code"),
  region: z.string().min(1),
  // Aerodrome coordinates (decimal degrees) — used only for map decoration
  lat: z.number().min(49.8).max(61),
  lng: z.number().min(-8.5).max(2)
});
export type Airport = z.infer<typeof AirportSchema>;
export const AirportsFileSchema = z.array(AirportSchema).min(1);

export const DropOffBandSchema = z.strictObject({
  upToMinutes: z.number().int().positive(),
  totalPence: z.number().int().nonnegative()
});

export const DropOffRecordSchema = z
  .strictObject({
    airportSlug: Slug,
    isFree: z.boolean(),
    feeSummary: z.string().min(1),
    bands: z.array(DropOffBandSchema),
    maxStayMinutes: z.number().int().positive().nullable(),
    perMinuteAfterPence: z.number().int().positive().nullable(),
    maxChargePence: z.number().int().positive().nullable(),
    // A flat total the airport publishes for any stay past `afterMinutes`, paid like the rest of the
    // tariff: Glasgow "After 30 mins £50.00", Aberdeen "Flat charge after 30 mins £50.00" (Dec 2026).
    // It is a price, not a penalty, and implies no maximum stay. Until Dec 2026 both were stored as a
    // 30-minute maximum stay with a £50 "penalty for overstaying".
    flatChargeAfter: z
      .strictObject({
        afterMinutes: z.number().int().positive(),
        totalPence: z.number().int().positive()
      })
      .optional(),
    penaltyPence: z.number().int().positive().nullable(),
    // What makes the airport issue `penaltyPence`, read from its own page: not paying by the deadline,
    // staying past the maximum stay, or stopping on red routes outside the paid area. Required with a
    // penalty amount (refine below), so no page calls a red-route or overstay charge a penalty for
    // not paying (Dec 2026: Bristol's £100 red-route charge was labelled "penalty if unpaid").
    penaltyTriggers: z.array(z.enum(["non-payment", "overstay", "red-route"])).min(1).optional(),
    penaltyNotes: z.string().nullable(),
    paymentDeadline: z.string().nullable(),
    blueBadgePolicy: z.string().min(1),
    // A genuinely free alternative to the forecourt charge, read from the airport's OWN page.
    //  - kind "car-park" (default when absent): a free car park / free-grace facility with a real
    //    `minutesFree` (positive int) — the classic "park here free for N minutes" model.
    //  - kind "public-transport": rail/DLR/tram that reaches the terminal so you never use the
    //    forecourt at all. There is no "free minutes" concept, so `minutesFree` is null.
    // minutesFree is therefore required (positive) for car-park alternatives and null for
    // public-transport ones — enforced by the refine below so we can never ship a transport
    // alternative with a fabricated minutes figure.
    freeAlternative: z
      .strictObject({
        name: z.string().min(1),
        kind: z.enum(["car-park", "public-transport"]).optional(),
        minutesFree: z.number().int().positive().nullable(),
        details: z.string().min(1)
        // No pick-up flag here: this block is about dropping off. A free place to collect from lives
        // in `pickUp.freeOption`, read from the airport's pick-up guidance (Dec 2026).
      })
      .refine((a) => (a.kind === "public-transport" ? a.minutesFree === null : a.minutesFree !== null), {
        message: "car-park free alternatives need minutesFree; public-transport ones must have minutesFree null"
      })
      .nullable(),
    // Where and how to COLLECT arriving passengers, read from the airport's own page. Separate from
    // the drop-off fields above because many airports send pick-ups to a different zone, tariff and
    // maximum stay (Manchester: Express Pick Up, £6.60 for 15 minutes, while picking up in the Drop
    // Off Zone brings a £100 charge). Absent = not verified, and the site then says nothing about
    // pick-up rather than assume it works like drop-off.
    pickUp: z
      .strictObject({
        // true only when the official page says the same zone/car park serves pick-up AND drop-off.
        sameZoneAsDropOff: z.boolean(),
        // Tariff and maximum stay for collecting, in the airport's terms (per terminal if they differ).
        summary: z.string().min(1),
        // Where to go: zone / car park / signs / postcode, per terminal.
        where: z.string().min(1),
        // Pick-up-specific overstay or penalty rules and "don't collect in the drop-off zone" warnings.
        notes: z.string().min(1).nullable(),
        // A free place to collect from or wait in, as the airport's pick-up guidance describes it, with
        // its conditions (how far from the terminal, how passengers get there, charges after the free
        // period). Absent = none verified; copy never borrows the drop-off `freeAlternative` instead.
        freeOption: z
          .strictObject({
            name: z.string().min(1),
            minutesFree: z.number().int().positive(),
            details: z.string().min(1),
            // The airport page that states the free option's terms, when it isn't the pick-up page in
            // `sourceUrl` below (Liverpool's Drop-off 2 and Newcastle's Waiting Zone each have their own
            // page), so a reader can check every condition at its source.
            sourceUrl: HttpUrl.optional()
          })
          .optional(),
        sourceUrl: HttpUrl,
        verifiedAt: IsoDate
      })
      .optional(),
    // How to register for a Blue Badge drop-off exemption, for airports that require it in advance,
    // read from the airport's own guidance (Gatwick: register by the day before you travel, each
    // time you fly). Absent = the page falls back to the `blueBadgePolicy` prose alone. Rules here
    // belong to this airport only and are never copied to another record.
    blueBadgeRegistration: z
      .strictObject({
        // Where the airport's own page sends holders to register (its link followed to the end).
        url: HttpUrl,
        // The last day the airport accepts a registration, in its own terms.
        deadline: z.string().min(1),
        // Each rule as a full sentence, in the order a holder needs them.
        details: z.array(z.string().min(1)).min(1),
        sourceUrl: HttpUrl,
        verifiedAt: IsoDate
      })
      .optional(),
    priorYearFeePence: z.number().int().nonnegative().nullable(),
    sourceUrl: HttpUrl,
    verifiedAt: IsoDate,
    // Optional per-airport SEO metadata overrides. PURELY for the SERP `<title>`/`<meta>` label —
    // they NEVER change a price, fee, policy or any displayed figure (those still come from the
    // fields above). When present, the route's `generateMetadata` uses them verbatim in place of
    // the generated template; when absent the template is used unchanged. We keep three pairs
    // because the same record powers three different pages with different intent:
    //   - seoTitle / seoDescription                       → /drop-off-charges/[airport]
    //   - blueBadgeSeoTitle / blueBadgeSeoDescription      → /blue-badge/[airport]
    //   - optionsSeoTitle / optionsSeoDescription          → /airport-parking-options/[airport]
    // Used to front-match the literal searched query on the page-1 quick-win / striking-distance
    // pages (2026-07-12 GSC striking-distance pass: real search-analytics data showed Google was
    // already ranking the parking-options page — not the dedicated drop-off-charges page — for
    // literal "[airport] drop off charge(s)" queries at some airports, but that page's generated
    // title never used the word "charge(s)" at all).
    seoTitle: z.string().min(1).optional(),
    seoDescription: z.string().min(1).optional(),
    blueBadgeSeoTitle: z.string().min(1).optional(),
    blueBadgeSeoDescription: z.string().min(1).optional(),
    optionsSeoTitle: z.string().min(1).optional(),
    optionsSeoDescription: z.string().min(1).optional()
  })
  .refine((r) => r.isFree || r.bands.length > 0, { message: "non-free airports need at least one tariff band" })
  .refine((r) => (r.penaltyPence === null ? r.penaltyTriggers === undefined : r.penaltyTriggers !== undefined), {
    message: "a penalty amount needs penaltyTriggers (what the airport issues it for); no amount, no triggers"
  });
export type DropOffRecord = z.infer<typeof DropOffRecordSchema>;
export type PenaltyTrigger = NonNullable<DropOffRecord["penaltyTriggers"]>[number];
export type FreeAlternative = NonNullable<DropOffRecord["freeAlternative"]>;
export type PickUpInfo = NonNullable<DropOffRecord["pickUp"]>;
export type BlueBadgeRegistration = NonNullable<DropOffRecord["blueBadgeRegistration"]>;

/** A free alternative is "public transport" (rail/DLR/tram to the terminal) when its kind says so.
 *  Absent kind is treated as the legacy default: a car park with free minutes. */
export function isPublicTransportAlt(alt: FreeAlternative): boolean {
  return alt.kind === "public-transport";
}

/** The honest one-clause "what it is" descriptor for a free alternative, used wherever copy used
 *  to hard-code "free for {minutesFree} minutes". Car parks state the free minutes; public
 *  transport states it reaches the terminal so the forecourt charge is avoided entirely. Pure. */
export function freeAltClause(alt: FreeAlternative): string {
  return isPublicTransportAlt(alt)
    ? `${alt.name} (reaches the terminal — no forecourt charge)`
    : `${alt.name} (free for ${alt.minutesFree} min)`;
}

export const DropOffDatasetSchema = z.strictObject({
  version: z.string().min(1),
  lastUpdated: IsoDate,
  records: z.array(DropOffRecordSchema).min(1)
});
export type DropOffDataset = z.infer<typeof DropOffDatasetSchema>;
