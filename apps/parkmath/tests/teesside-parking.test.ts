import { describe, expect, it } from "vitest";
import { loadParkingDataset } from "@mathfamily/data";
import { generateStaticParams as guideParams, generateMetadata as guideMeta } from "../app/airport-parking/[airport]/page";
import { generateStaticParams as durationParams } from "../app/airport-parking/[airport]/[duration]/page";
import { buildBreakEvenModel, buildOptionRows, buildOptionsFaqs, optionsAnswer, optionsInputs, optionsMethod } from "../lib/options-content";

describe("Teesside parking without a published multi-day tariff", () => {
  it("keeps the guide and duration routes but excludes historical prices from the ranking dataset", async () => {
    expect(loadParkingDataset().records.some((r) => r.airportSlug === "teesside")).toBe(false);
    expect(guideParams()).toContainEqual({ airport: "teesside" });
    for (const duration of ["3-days", "7-days", "14-days"]) {
      expect(durationParams()).toContainEqual({ airport: "teesside", duration });
    }
    const meta = await guideMeta({ params: Promise.resolve({ airport: "teesside" }) });
    expect(meta.description).toContain("does not currently publish");
  });

  it("preserves verified short stays without implying a multi-day price or saving", () => {
    const { dropOff, parking } = optionsInputs("teesside")!;
    expect(parking).toBeNull();
    expect(dropOff.bands[0]?.totalPence).toBe(250);
    expect(dropOff.freeAlternative?.minutesFree).toBe(120);
    expect(buildBreakEvenModel(dropOff, parking, "Teesside International")).toBeNull();
    expect(buildOptionRows(dropOff, parking).some((r) => r.id === "gate-parking")).toBe(false);
    const answer = optionsAnswer(dropOff, parking, "Teesside International");
    expect(answer).toContain("does not currently publish");
    expect(answer).toContain("£2.50");
    expect(buildOptionsFaqs(dropOff, parking, "Teesside International")[0]?.answer).toBe(answer);
    expect(answer).not.toMatch(/£(?:82|105|210)\b|usually cheaper/);
    const method = optionsMethod(dropOff, parking);
    expect(method).toContain("No multi-day drive-up gate tariff is shown");
    expect(method).not.toContain("drive-up gate-parking figures are read");
  });
});
