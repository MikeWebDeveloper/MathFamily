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
    penaltyPence: z.number().int().positive().nullable(),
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
        details: z.string().min(1),
        // Whether the airport's own page lets drivers use this free alternative to PICK UP, not only
        // to drop off. true = the page says pick-up is allowed; false = the page says drop-off only;
        // absent = the page doesn't say. Copy only ever offers it for pick-up when this is true.
        pickUpAllowed: z.boolean().optional()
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
  .refine((r) => r.isFree || r.bands.length > 0, { message: "non-free airports need at least one tariff band" });
export type DropOffRecord = z.infer<typeof DropOffRecordSchema>;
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
