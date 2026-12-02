import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isPublicTransportAlt, loadAirports, loadDropOffDataset, loadParkingDataset, newsForAirport, type Airport, type DropOffRecord, type ParkingRecord } from "@mathfamily/data";
import { formatPence } from "@mathfamily/engine";
import { breadcrumbLd, faqPageLd, JsonLd, speakableLd } from "@mathfamily/geo";
import { AnswerLead, AnswerPassage, Callout, CaveatChip, EmailCaptureSlot, FaqAccordion, FeeGrid, FreshnessBadge, LatestUpdates, MiniAnswerBar, PageHeading, SavesVerdict, SourceCitation, SourcesBlock, StatStrip } from "@mathfamily/ui";
import { BookingBridge } from "@/components/booking-bridge";
import { HolidayExtrasCard } from "@/components/holiday-extras-card";
import { StickyBookingBar } from "@/components/sticky-booking-bar";
import { resolveAllParkingMerchants } from "@/lib/partners";
import {
  REFERENCE_DAYS,
  buildParkingVsDropOffFaqs,
  parkingEquivalenceLine,
  parkingVsDropOffAnswer,
  parkingVsDropOffDecisionDescription,
  parkingVsDropOffDecisionH1,
  parkingVsDropOffDecisionTitle,
  parkingVsDropOffLeadFacts,
  parkingVsDropOffModel,
  qualifiesForParkingVsDropOff
} from "@/lib/parking-vs-drop-off-content";
import { tripLengthModel } from "@/lib/trip-length-content";
import { pageDates } from "@/lib/page-dates";

export const dynamicParams = false;
// ISR: pageDates() computes the `stale` flag / "current information" claim from new Date(); re-render
// daily so a long-lived deploy can't freeze it at build time.
export const revalidate = 86400;

/** One page per airport that has BOTH a real (charged) drop-off fee AND a verified drive-up gate
 *  parking price for the reference duration. Free-drop-off airports and airports without a gate
 *  tariff are excluded — there is nothing honest to compare. */
export function generateStaticParams() {
  const parking = loadParkingDataset().records;
  return loadDropOffDataset()
    .records.filter((dropOff) => {
      const p = parking.find((r) => r.airportSlug === dropOff.airportSlug);
      return p ? qualifiesForParkingVsDropOff({ dropOff, parking: p }) : false;
    })
    .map((r) => ({ airport: r.airportSlug }));
}

function getData(slug: string): { airport: Airport; dropOff: DropOffRecord; parking: ParkingRecord } | null {
  const airport = loadAirports().find((a) => a.slug === slug);
  const dropOff = loadDropOffDataset().records.find((r) => r.airportSlug === slug);
  const parking = loadParkingDataset().records.find((r) => r.airportSlug === slug);
  if (!airport || !dropOff || !parking || !qualifiesForParkingVsDropOff({ dropOff, parking })) return null;
  return { airport, dropOff, parking };
}

export async function generateMetadata({ params }: { params: Promise<{ airport: string }> }): Promise<Metadata> {
  const { airport } = await params;
  const data = getData(airport);
  if (!data) return {};
  const model = parkingVsDropOffModel({ dropOff: data.dropOff, parking: data.parking })!;
  return {
    title: parkingVsDropOffDecisionTitle(data.airport.name),
    description: parkingVsDropOffDecisionDescription(model, data.airport.name),
    alternates: { canonical: `/parking-vs-drop-off/${airport}` },
    // Per-page Open Graph: override the layout's site-root og:url and mark the page as an article with
    // the verified date as modified_time (matching the drop-off page pattern).
    openGraph: {
      type: "article",
      url: `/parking-vs-drop-off/${airport}`,
      modifiedTime: `${model.verifiedAt}T00:00:00Z`
    }
  };
}

export default async function ParkingVsDropOffPage({ params }: { params: Promise<{ airport: string }> }) {
  const { airport: slug } = await params;
  const data = getData(slug);
  if (!data) notFound();
  const { airport, dropOff, parking } = data;

  const model = parkingVsDropOffModel({ dropOff, parking })!;
  const faqs = buildParkingVsDropOffFaqs(model, dropOff, airport.name);
  const equivalence = parkingEquivalenceLine(model, airport.name);
  const tripLength = tripLengthModel(parking, airport.name);
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pageUrl = `${siteUrl}/parking-vs-drop-off/${airport.slug}`;

  const latestNews = newsForAirport(airport.slug, 1)[0];
  const dates = pageDates(model.verifiedAt, latestNews?.verifiedAt);

  // Covered durations for the reference grid — only durations the gate product actually prices.
  const gate = parking.products.find((p) => p.productType === "gate")!;
  const coveredDays = [3, 7, 14].filter((d) => gate.prices.some((pr) => pr.days === d));

  // Merchant count for the bridge line below (CRO board rec #1: this page had NO onward CTA at all
  // despite having the best hook of any template). Same surface as the HolidayExtrasCard rendered
  // further down this page, so the count always matches what's actually in the merchant block.
  const bridgeMerchantCount = resolveAllParkingMerchants(airport.slug, "parkvsdropoff").length;

  return (
    <article className="space-y-8">
      <JsonLd data={faqPageLd(faqs)} />
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", url: siteUrl },
          { name: "Drop-off charges", url: `${siteUrl}/drop-off-charges` },
          { name: "Parking vs drop-off", url: `${siteUrl}/parking-vs-drop-off` },
          { name: `${airport.name} — park or drop off`, url: pageUrl }
        ])}
      />
      <JsonLd data={speakableLd({ url: pageUrl, dateModified: dates.dateModified })} />
      {/* HowTo JSON-LD intentionally NOT emitted: Google retired HowTo rich results (Sep 2023) so it
          earns zero SERP benefit, and its steps duplicate the FAQPage's decision Q&A on the same page
          (a duplicate-structured-data quality risk). FAQPage carries the decision intent for AI/LLM
          citation; BreadcrumbList + speakable do the rest. (SEO schema audit, cycle 3.) */}

      <header className="space-y-3">
        <PageHeading>{parkingVsDropOffDecisionH1(airport.name)}</PageHeading>
        <div className="flex flex-wrap items-center gap-3">
          <FreshnessBadge verifiedAt={dates.verifiedAt} />
          <SourceCitation url={dropOff.sourceUrl} label={`Official ${airport.name} drop-off`} />
          <SourceCitation url={parking.sourceUrl} label={`Official ${airport.name} parking`} />
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        <CaveatChip>Drop-off: {formatPence(model.dropOffFeePence)} per visit</CaveatChip>
        <CaveatChip>Drive-up parking: {formatPence(model.parkingPence)} / {model.parkingDays} days</CaveatChip>
      </div>

      <div id="mf-answer-anchor">
        <AnswerLead answer={parkingVsDropOffAnswer(model, airport.name)}>{parkingVsDropOffLeadFacts(model)}</AnswerLead>
      </div>
      <MiniAnswerBar summary={`${airport.iata} · drop-off ${formatPence(model.dropOffFeePence)} vs ${model.parkingDays}-day park ${formatPence(model.parkingPence)}`} verified />

      <StatStrip
        stats={[
          { label: "One drop-off", value: formatPence(model.dropOffFeePence), note: "Forecourt, per visit" },
          { label: `Park ${model.parkingDays} days`, value: formatPence(model.parkingPence), note: "Drive-up gate rate" },
          { label: "Gate rate", value: `${formatPence(model.perDayPence)}/day`, note: "Implied per 24h" }
        ]}
      />

      {equivalence ? <SavesVerdict verdict={equivalence} /> : null}

      {/* Bridge, right after the verdict (CRO board `parkmath-cro-review-2026-08-02.md` rec #1): this
          template had the best hook on the site — a concrete £X-vs-£Y comparison the visitor just
          read — and NO onward CTA at all. Fail-closed: only renders when the merchant block below
          actually has a partner to show, so the count is always real. */}
      {bridgeMerchantCount > 0 ? (
        <BookingBridge
          text={`A week's parking can cost less than you might think.`}
          href="#mf-merchant-block"
          linkLabel={`Compare ${bridgeMerchantCount} provider${bridgeMerchantCount === 1 ? "" : "s"} below ↓`}
        />
      ) : null}

      <AnswerPassage question={`Should I park or get dropped off at ${airport.name}?`}>
        It depends on the trip. {airport.name} charges {formatPence(model.dropOffFeePence)} for a single forecourt drop-off, while
        drive-up parking is {formatPence(model.parkingPence)} for {model.parkingDays} days — about {formatPence(model.perDayPence)} per 24
        hours.{" "}
        {model.cheaperToday === "drop-off" ? (
          <>For a quick airport run where you&apos;re not leaving the car, the drop-off charge is the smaller outlay. But if you&apos;re flying yourself and need to leave the car for the trip, parking is what you pay — and a single drop-off only buys about {model.parkingMinutesPerDropOff} minutes of that drive-up parking.</>
        ) : model.cheaperToday === "parking" ? (
          <>Here, {model.parkingDays}-day drive-up parking actually costs less than one forecourt drop-off, so even a quick drop-off is no cheaper than parking.</>
        ) : (
          <>Here the two happen to cost the same.</>
        )}{" "}
        Both figures are official, date-stamped snapshots read from the airport&apos;s own pages and verified {model.verifiedAt}. We never republish unverified prices.
      </AnswerPassage>

      <div>
        <FeeGrid
          caption={`${airport.name}: one forecourt drop-off vs the official drive-up gate parking price by duration. Verified ${model.verifiedAt}.`}
          columns={["", ...coveredDays.map((d) => `${d} days`)]}
          numericColumns={coveredDays.map((_, i) => i + 1)}
          rows={[
            ["Drive-up parking (gate)", ...coveredDays.map((d) => formatPence(gate.prices.find((pr) => pr.days === d)!.totalPence))],
            ["One drop-off", ...coveredDays.map(() => formatPence(model.dropOffFeePence))]
          ]}
        />
      </div>

      {/* Short-stay vs long-stay cost-by-duration table (2026-07-03 parking sprint, tranche 2 item 8).
          Structured data over prose per the brief: a real <table>, not a paragraph. Fail-closed —
          tripLengthModel returns null when there's no gate price at any of 3/7/14 days, and a
          pre-book column is populated ONLY where a same-duration snapshot exists (never estimated). */}
      {tripLength ? (
        <section aria-label="Cost by trip length" className="space-y-3">
          <div className="space-y-1">
            <h2 className="text-h2 font-semibold text-ink">Short trip or long stay — which is cheaper, by the day?</h2>
            <p className="text-sm text-ink-muted">{tripLength.verdict}</p>
          </div>
          {/* Scroll affordance (mobile UX audit 2026-08-01): the table is wider than a 390px viewport
              with no visual cue that more columns exist off-screen. An edge fade + explicit "Swipe"
              hint fixes that; both are decorative on desktop where the table already fits. */}
          <p className="text-xs font-medium text-ink-muted sm:hidden" aria-hidden="true">
            Swipe to see all columns →
          </p>
          <div className="relative">
            <div className="overflow-x-auto rounded-lg border border-ink/10">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <caption className="sr-only">
                  {airport.name}: drive-up gate parking cost per day by trip length, and where pre-booking beats it.
                </caption>
              <thead>
                <tr className="border-b border-ink/15 bg-surface-muted text-left">
                  <th scope="col" className="px-3 py-2 font-semibold text-ink">Trip length</th>
                  <th scope="col" className="px-3 py-2 font-semibold text-ink">Gate (total)</th>
                  <th scope="col" className="px-3 py-2 font-semibold text-ink">Gate (per day)</th>
                  <th scope="col" className="px-3 py-2 font-semibold text-ink">Pre-book</th>
                  <th scope="col" className="px-3 py-2 font-semibold text-ink">Cheaper for this trip</th>
                </tr>
              </thead>
              <tbody>
                {tripLength.rows.map((row) => (
                  <tr key={row.days} className="border-b border-ink/8 last:border-0">
                    <th scope="row" className="px-3 py-2 text-left font-medium text-ink">{row.label}</th>
                    <td className="px-3 py-2 tabular-nums text-ink">{row.gatePence !== null ? formatPence(row.gatePence) : "—"}</td>
                    <td className="px-3 py-2 tabular-nums text-ink-muted">{row.gatePerDayPence !== null ? `${formatPence(row.gatePerDayPence)}/day` : "—"}</td>
                    <td className="px-3 py-2 tabular-nums text-ink">
                      {row.prebookPence !== null ? (
                        <>
                          {formatPence(row.prebookPence)}
                          {row.savingPence !== null ? (
                            <span className="ml-1.5 rounded-full bg-positive/10 px-1.5 py-0.5 text-[11px] font-semibold text-positive-strong">
                              save {formatPence(row.savingPence)}
                            </span>
                          ) : null}
                        </>
                      ) : (
                        <span className="text-ink-muted">No verified snapshot</span>
                      )}
                    </td>
                    <td className="px-3 py-2 font-medium text-ink">
                      {row.cheaperOption === "prebook" ? "Pre-book" : row.cheaperOption === "gate" ? "Gate" : row.cheaperOption === "tie" ? "Either — same price" : "Gate (only verified figure)"}
                    </td>
                  </tr>
                ))}
              </tbody>
              </table>
            </div>
            {/* Edge fade: signals more columns sit off-screen to the right. Pointer-events-none so it
                never blocks the scroll gesture; hidden on desktop where the table already fits. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-8 rounded-r-lg bg-gradient-to-l from-surface to-transparent sm:hidden"
            />
          </div>
          <p className="text-xs text-ink-muted">
            Gate prices are {airport.name}&apos;s official drive-up tariff at each duration. A pre-book figure is
            shown only where we hold a dated snapshot at that exact trip length — we never scale a snapshot from
            a different duration onto these rows. Verified {tripLength.verifiedAt}.
          </p>
        </section>
      ) : null}

      {dropOff.freeAlternative ? (
        <Callout variant="free" title={`Want to avoid both? Use the ${dropOff.freeAlternative.name}`}>
          {isPublicTransportAlt(dropOff.freeAlternative) ? "" : `Free for ${dropOff.freeAlternative.minutesFree} minutes. `}{dropOff.freeAlternative.details}{" "}
          <Link href={`/avoid-drop-off-charge/${airport.slug}`} className="font-medium text-accent-strong underline underline-offset-4">
            See how to avoid the {airport.name} drop-off charge →
          </Link>
        </Callout>
      ) : null}

      <HolidayExtrasCard product="parking" surface="parkvsdropoff" airportName={airport.name} airportSlug={airport.slug} extras={["lounge", "transfers"]} />

      <section className="mf-reveal space-y-2">
        <h2 className="mf-underline-grow text-xl font-semibold text-ink">Frequently asked questions</h2>
        <FaqAccordion items={faqs} />
      </section>

      <EmailCaptureSlot
        source="parking-vs-drop-off"
        hook={`Get notified when ${airport.name} changes its parking or drop-off prices`}
      />

      <nav aria-label="Related pages" className="space-y-2">
        <p>
          <Link href={`/airport-parking-options/${airport.slug}`} className="text-sm font-medium text-accent-strong underline underline-offset-4">
            See every parking &amp; drop-off option at {airport.name}, compared →
          </Link>
        </p>
        <p>
          <Link href={`/airport-parking/${airport.slug}`} className="text-sm font-medium text-accent-strong underline underline-offset-4">
            Full {airport.name} parking comparison — gate vs pre-book →
          </Link>
        </p>
        <p>
          <Link href={`/drop-off-charges/${airport.slug}`} className="text-sm font-medium text-accent-strong underline underline-offset-4">
            Full {airport.name} drop-off charge breakdown →
          </Link>
        </p>
        <p>
          <Link href="/parking-vs-drop-off" className="text-sm font-medium text-accent-strong underline underline-offset-4">
            Park or drop off? Compare every UK airport →
          </Link>
        </p>
      </nav>

      {(() => {
        const updates = newsForAirport(airport.slug, 3);
        return updates.length ? <LatestUpdates items={updates} heading={`Latest at ${airport.name}`} /> : null;
      })()}

      <SourcesBlock
        sources={[
          { label: `Official ${airport.name} drop-off page`, url: dropOff.sourceUrl, verifiedAt: dropOff.verifiedAt },
          { label: `Official ${airport.name} parking page`, url: parking.sourceUrl, verifiedAt: parking.verifiedAt }
        ]}
        method="The drop-off fee and the drive-up gate parking price are read from the airport's own official pages and re-verified on the dates shown. The per-day rate and minutes-equivalence are exact arithmetic from those two figures. We never republish unverified prices."
      />

      <StickyBookingBar airportName={airport.name} targetId="mf-merchant-block" />
    </article>
  );
}
