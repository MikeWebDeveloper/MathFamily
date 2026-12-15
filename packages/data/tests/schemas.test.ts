import { describe, expect, it } from "vitest";
import { AirportSchema, DropOffRecordSchema } from "../src/schemas";

const validRecord = {
  airportSlug: "gatwick",
  isFree: false,
  feeSummary: "£10 for up to 20 minutes",
  bands: [{ upToMinutes: 20, totalPence: 1000 }],
  maxStayMinutes: 20,
  perMinuteAfterPence: null,
  maxChargePence: null,
  penaltyPence: 10000,
  penaltyTriggers: ["non-payment"],
  penaltyNotes: "Reduced to £50 if paid within 14 days",
  paymentDeadline: "23:59 the day after drop-off",
  blueBadgePolicy: "Exempt if registered with the airport in advance",
  freeAlternative: { name: "Long Stay car park", minutesFree: 30, details: "Free for 30 minutes, then shuttle to terminal" },
  priorYearFeePence: 700,
  sourceUrl: "https://www.gatwickairport.com/drop-off",
  verifiedAt: "2026-06-10"
};

const validAirport = { name: "London Gatwick", slug: "gatwick", iata: "LGW", region: "London", lat: 51.1537, lng: -0.1821 };

describe("AirportSchema", () => {
  it("accepts a valid airport", () => {
    expect(() => AirportSchema.parse(validAirport)).not.toThrow();
  });
  it("rejects an invalid slug", () => {
    expect(() => AirportSchema.parse({ ...validAirport, slug: "Bad Slug!" })).toThrow();
  });
  // Issue 3: IATA must be 3 uppercase letters
  it("rejects a lowercase IATA code", () => {
    expect(() => AirportSchema.parse({ ...validAirport, iata: "lgw" })).toThrow();
  });
  // Issue 4: slug must not have leading/trailing/double dashes
  it("rejects a trailing-dash slug", () => {
    expect(() => AirportSchema.parse({ ...validAirport, slug: "gat-" })).toThrow();
  });
  // Issue 2: strict object rejects unknown fields
  it("rejects an airport with an unknown field", () => {
    expect(() => AirportSchema.parse({ ...validAirport, extraField: "oops" })).toThrow();
  });
});

describe("DropOffRecordSchema", () => {
  it("accepts a valid record", () => {
    expect(() => DropOffRecordSchema.parse(validRecord)).not.toThrow();
  });
  it("rejects a record without sourceUrl", () => {
    const { sourceUrl: _omitted, ...rest } = validRecord;
    expect(() => DropOffRecordSchema.parse(rest)).toThrow();
  });
  it("rejects a bad verifiedAt date format", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, verifiedAt: "10/06/2026" })).toThrow();
  });
  it("rejects a non-free airport with no tariff bands", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, bands: [] })).toThrow();
  });
  it("accepts a free airport with no bands", () => {
    expect(() =>
      DropOffRecordSchema.parse({ ...validRecord, isFree: true, bands: [], feeSummary: "Free at the forecourt" })
    ).not.toThrow();
  });
  // Issue 1: IsoDate must reject impossible calendar dates
  it("rejects an impossible calendar date (2026-13-45)", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, verifiedAt: "2026-13-45" })).toThrow();
  });
  it("accepts a real calendar date (2026-06-10)", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, verifiedAt: "2026-06-10" })).not.toThrow();
  });
  // Issue 2: strict object rejects unknown/typo'd fields
  it("rejects a record with an unknown field (pentaltyPence typo)", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, pentaltyPence: 5000 })).toThrow();
  });

  // Blue Badge registration block (Gatwick, Dec 2026): optional, strict, at least one rule.
  const registration = {
    url: "https://example.com/register",
    deadline: "the day before you travel",
    details: ["Register each time you fly."],
    sourceUrl: "https://example.com/faq",
    verifiedAt: "2026-12-13"
  };
  it("accepts a Blue Badge registration block", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, blueBadgeRegistration: registration })).not.toThrow();
  });
  it("rejects a Blue Badge registration block with no rules or an unknown field", () => {
    expect(() => DropOffRecordSchema.parse({ ...validRecord, blueBadgeRegistration: { ...registration, details: [] } })).toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, blueBadgeRegistration: { ...registration, link: "x" } })).toThrow();
  });

  // Public-transport free alternative: minutesFree must be null, kind set.
  it("accepts a public-transport free alternative with null minutesFree", () => {
    expect(() =>
      DropOffRecordSchema.parse({
        ...validRecord,
        freeAlternative: { name: "DLR", kind: "public-transport", minutesFree: null, details: "Train to the terminal." }
      })
    ).not.toThrow();
  });
  it("rejects a public-transport free alternative that fabricates minutesFree", () => {
    expect(() =>
      DropOffRecordSchema.parse({
        ...validRecord,
        freeAlternative: { name: "DLR", kind: "public-transport", minutesFree: 30, details: "Train to the terminal." }
      })
    ).toThrow();
  });
  it("rejects a car-park free alternative with null minutesFree", () => {
    expect(() =>
      DropOffRecordSchema.parse({
        ...validRecord,
        freeAlternative: { name: "Long Stay", kind: "car-park", minutesFree: null, details: "Free for a bit." }
      })
    ).toThrow();
  });
  it("accepts a legacy car-park free alternative with no kind field", () => {
    expect(() =>
      DropOffRecordSchema.parse({
        ...validRecord,
        freeAlternative: { name: "Long Stay", minutesFree: 30, details: "Free for 30 min." }
      })
    ).not.toThrow();
  });

  // What triggers a penalty (Dec 2026): required with an amount, absent without one, known values only.
  it("requires penaltyTriggers with a penalty amount and rejects them without one", () => {
    const { penaltyTriggers: _omit, ...noTriggers } = validRecord;
    expect(() => DropOffRecordSchema.parse(noTriggers)).toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, penaltyPence: null })).toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, penaltyPence: null, penaltyTriggers: undefined })).not.toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, penaltyTriggers: [] })).toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, penaltyTriggers: ["unpaid"] })).toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, penaltyTriggers: ["red-route"] })).not.toThrow();
  });

  // Free pick-up options live in the pick-up block; the drop-off alternative has no pick-up flag.
  const pickUp = {
    sameZoneAsDropOff: true,
    summary: "Same zone, same tariff",
    where: "Follow the signs",
    notes: null,
    sourceUrl: "https://example.com/pick-up",
    verifiedAt: "2026-12-14"
  };
  it("accepts a pick-up free option and rejects a pick-up flag on the drop-off alternative", () => {
    const freeOption = { name: "Waiting Zone", minutesFree: 60, details: "A place to wait before collecting." };
    expect(() => DropOffRecordSchema.parse({ ...validRecord, pickUp: { ...pickUp, freeOption } })).not.toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, pickUp: { ...pickUp, freeOption: { ...freeOption, minutesFree: null } } })).toThrow();
    // A free option read from its own airport page carries that page; it must be a real URL.
    expect(() =>
      DropOffRecordSchema.parse({ ...validRecord, pickUp: { ...pickUp, freeOption: { ...freeOption, sourceUrl: "https://example.com/waiting-zone" } } })
    ).not.toThrow();
    expect(() => DropOffRecordSchema.parse({ ...validRecord, pickUp: { ...pickUp, freeOption: { ...freeOption, sourceUrl: "waiting-zone" } } })).toThrow();
    expect(() =>
      DropOffRecordSchema.parse({ ...validRecord, freeAlternative: { ...validRecord.freeAlternative, pickUpAllowed: true } })
    ).toThrow();
  });
});
