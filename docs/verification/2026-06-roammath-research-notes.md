# RoamMath research notes — UK network roaming (Task 6)

Research date: **2026-06-10**. All values are the current standard charge for a UK customer who joins/upgrades today (newest plan generation), taken from each network's OWN official price guides and roaming pages. Prices in pence in the dataset; £ here for readability.

## Modelling decision: which plan generation?

UK networks publish different roaming charges by join date. For a *new* customer today (June 2026) the applicable rates are the newest band, and where a 2026 price increase is published it is the operative figure. The dataset uses:

- **EE** — £2.59/day EU charge (plans launched from 7 Jul 2021; older plans roam EU free).
- **O2** — £7/day O2 Travel; Europe Zone inclusive.
- **Vodafone** — rates **from 14 April 2026** (Zone B £2.75, Zone C/D £8) per the current Charges Guide.
- **Three** — rates for plans joined/upgraded **on/after 18 Dec 2025**, effective from 1 Apr 2026 (Europe £2.75, Around the World £8).

This keeps the four networks on a like-for-like "what a new joiner pays now" basis.

---

## EE

- **Zone system:** EU/EEA/Switzerland Europe zone + Rest of World (ROW) Zones 1–4 (+ Zone 4* and non-geographic).
- **Europe zone:** **£2.59/day** Daily EU Charge (Handset/SIM plans launched from 7 Jul 2021); plans launched before that roam the EU at no extra cost. Weekly EU pass £15, 12-day pass £21.50. Republic of Ireland included in allowance (no daily charge). **Switzerland, Norway, Iceland are IN the Europe zone.** Fair use: **50GB** Europe roaming cap (EE help roaming-fair-use page — not the price-guide PDF; recorded as a soft fair-use note).
- **ROW Zone 1:** **£5/day** 24-hour pass (UK allowance "Roam Like Home"), or £25/7-day. Includes USA, Canada, Mexico, Australia, NZ, China, South Africa, Thailand, Turkey, UAE, Albania, Montenegro.
- **ROW Zone 2:** **£7.50/day** 24-hour pass, £37.50/7-day. Includes Egypt, India.
- **ROW Zone 3:** **£7.50/day** 24-hour pass (unlimited mins/SMS + **500MB** data only; no weekly pass). Includes Japan, Morocco, Tunisia.
- **Guide URL:** EE Pay Monthly Standard and Non-Standard Price Guide (PDF, 23 Jul 2025) — `https://ee.co.uk/content/dam/help/terms-and-conditions/price-plans/mobile/ee-pay-monthly-standard-and-non-standard-price-guide-23-July-2025.pdf`. Roaming help: `https://ee.co.uk/help/mobile/roaming`.
- **Transport:** WebSearch (site-scoped) located the PDF; **PDF fetched via curl + pdftotext** for the authoritative zone tables (the ee.co.uk HTML roaming pages are JS-rendered and returned no data via WebFetch or r.jina.ai). High confidence.

## O2

- **Zone system:** Europe Zone (inclusive) + O2 Travel Bolt On (one flat worldwide pass) + Data Roaming Bolt Ons (data-only Zones 1/2/3 for everywhere else).
- **Europe Zone:** **inclusive** (roam at no extra cost), **25GB** roaming fair-use limit. Switzerland, Norway, Iceland are IN the Europe Zone.
- **O2 Travel Bolt On:** **£7/day** (days used only) — unlimited mins/texts/data in **75 destinations** outside Europe (the "Travel Inclusive Zone Ultimate" list), data speed capped at 2Mbps. Covers USA, Canada, Mexico, Australia, NZ, UAE, Thailand, Japan, China, India, South Africa, Egypt, Turkey, Albania, Montenegro.
- **NOT in O2 Travel:** **Morocco and Tunisia** — these are Data Roaming Bolt On **Zone 3** (data-only; cheapest £26/100MB; calls £3/min, texts £1). No inclusive daily pass exists for them on O2.
- **Guide URL:** `https://www.o2.co.uk/international/travel-inclusive-zone-ultimate` (75-destination list), `https://www.o2.co.uk/international/o2-travel`, `https://www.o2.co.uk/international/data-roaming-bolt-ons`.
- **Transport:** WebSearch + WebFetch returned the full 75-destination list and £7/day; r.jina.ai used to confirm the Data Roaming Bolt On zone prices and that Morocco/Tunisia = Zone 3. High confidence on the inclusive list; Morocco/Tunisia O2 value is a soft data-only figure (flagged).

## Vodafone

- **Zone system:** Zone A (inclusive) / Zone B / Zone C / Zone D — plus separate **Rest of World Zones 1–4** (PAYG-style, data via optional extras, no inclusive daily charge).
- **Zone A:** Republic of Ireland, Isle of Man, **Iceland, Norway** — **included in all plans**, 25GB fair use.
- **Zone B (Euro Roam):** all EU/EEA + **Switzerland** + Croatia/Cyprus/Malta etc. — **£2.75/day from 14 Apr 2026** (£2.57 before), 25GB fair use.
- **Zone C (Global Roam):** USA, Canada, Mexico, Australia, NZ, Japan, China, South Africa, **Turkey** — **£8/day from 14 Apr 2026** (£7.86 before), 25GB fair use.
- **Zone D:** Egypt, India, Morocco, Thailand, UAE — **£8/day** (same as Zone C).
- **Rest of World Zone 1:** **Albania, Montenegro** — NO inclusive daily pass; pay-per-use (calls per minute, data via optional extra).
- **Rest of World Zone 3:** **Tunisia** — same (no inclusive daily pass).
- **Guide URL:** Vodafone Pay Monthly Charges Guide (PDF) — `https://binaries.vodafone.co.uk/gbnnsauqav4t/3ynRZJ6BvgpyYyPmoIAHX0/ff9c9463c41c25d0cbf8f5d27f955afb/evo-paym-charges-guide.pdf`. Roaming hub: `https://www.vodafone.co.uk/mobile/global-roaming`.
- **Transport:** Charges Guide **PDF fetched via curl + pdftotext** gave authoritative Zone A/B/C/D daily charges + 25GB fair use. r.jina.ai on the global-roaming page confirmed zone membership descriptions ("84 destinations Zone A/B/C = Global Roam includes Australia, Turkey, Mexico, USA"; "Zone D includes Egypt, India, Morocco, Thailand, UAE"). Albania/Montenegro = RoW Zone 1 and Tunisia = RoW Zone 3 confirmed via site-scoped WebSearch snippet. High confidence on daily charges; the exact RoW-zone economics for Albania/Montenegro/Tunisia are pay-per-use and recorded as soft, per-minute figures (flagged).

## Three

- **Zone system:** Go Roam in Europe (band 1) / Go Roam Around the World (band 2) / Go Roam Around the World Extra (band 3). Republic of Ireland and Isle of Man excluded from the daily charge.
- **Go Roam in Europe:** **£2.75/day** (plans joined/upgraded on/after 18 Dec 2025, effective 1 Apr 2026; £2/day for 1 Oct 2021–17 Dec 2025 plans). 49 European destinations including **Switzerland**, Norway, Iceland, Croatia, Cyprus, Malta. Data fair use **12GB**.
- **Go Roam Around the World:** **£8/day** (newest plans; £7 for 1 Oct 2021–17 Dec 2025). 12GB fair use. Covers Turkey, Albania, Montenegro, USA, Canada, Mexico, Australia, NZ, UAE, Thailand, Japan, China, India, South Africa, Egypt, Morocco, Tunisia.
- **Go Roam Around the World Extra:** £8/day, for a small set of destinations (none of the 40 are in this band).
- **Guide URL:** Go Roam support page — `https://www.three.co.uk/support/roaming-and-calling-abroad/roaming-abroad/go-roam`. Advanced Plans Price Guide (PDF, post-19-Apr-2026) — `https://www.three.co.uk/content/dam/threedigital/terms-and-conditions/price-guides/latest-price-guides/advancedplans-priceguide-post19apr2026-19042026.pdf`.
- **Transport:** Advanced Plans **PDF fetched via curl + pdftotext** gave the per-country charge-band table (band 1 = Europe, band 2 = Around the World) and the 12GB fair-use cap. r.jina.ai on the Go Roam page gave the join-date charge bands (£2/£2.75 for Europe). Site-scoped WebSearch confirmed Around the World £8 for on/after 18 Dec 2025. High confidence.

---

## Destination-level ambiguities resolved (Switzerland / Turkey / USA verified per network)

- **Switzerland** — Europe zone on ALL four networks (EE EU/EEA/Switzerland, O2 Europe Zone, Vodafone Zone B, Three Go Roam Europe). Not a worldwide zone anywhere.
- **Turkey** — OUTSIDE Europe on ALL four (EE ROW Zone 1 £5, O2 Travel £7, Vodafone Zone C £8, Three Around the World £8).
- **USA** — EE ROW Zone 1 £5, O2 Travel £7, Vodafone Zone C £8, Three Around the World £8.
- **UAE** — split: EE ROW Zone 1 (£5) but Vodafone Zone D (£8). Both verified.
- **Japan** — EE ROW Zone 3 (£7.50, data limited to 500MB) — more restrictive than EE Zone 1; O2/Vodafone/Three treat it as a normal worldwide pass with full allowance.
- **Norway / Iceland** — INCLUDED (no daily charge) on O2 and Vodafone (Zone A) but charged on EE and Three (their Europe daily charge). A genuine per-network difference, captured in the data.
- **Albania / Montenegro** — band 2 / ROW on every network. Vodafone RoW Zone 1 (no inclusive pass).
- **Northern Cyprus** noted as a separate worldwide zone on EE/Three vs the Republic of Cyprus (EU/Europe zone).

## Previously-soft records — now null-encoded (dailyPassPence: null)

The five records below were previously flagged as "soft" because they carried misleading non-null values (a per-minute rate or a data bolt-on price masquerading as a daily pass). As of this fix they are null-encoded: `dailyPassPence: null`, `passName: null`, with a plain-language `fairUseNote`. The engine treats null as "no published daily pass" and returns `totalPence: null` for these combos rather than multiplying a spurious figure by trip days.

| Destination | Network | Old dailyPassPence | Why it was wrong | New encoding |
|---|---|---|---|---|
| Morocco | O2 | 2600 | NOT in O2 Travel; £26 = cheapest **data-only** Zone-3 Bolt On (100MB), not an inclusive daily pass. Calls £3/min, texts £1. | **null** — "O2 Travel not available — data bolt-ons only (from £26/100MB per the price guide)" |
| Tunisia | O2 | 2600 | Same as Morocco — Zone 3 data-only Bolt On. | **null** — same fairUseNote as Morocco |
| Tunisia | Vodafone | 257 | Vodafone **Rest of World Zone 3** — no inclusive daily pass; 257p is the per-minute call rate, data via optional extra. | **null** — "No daily roaming pass — Vodafone charges per-minute/per-MB rates here (see price guide)" |
| Albania | Vodafone | 257 | Vodafone **Rest of World Zone 1** — no inclusive daily pass; per-minute figure. | **null** — same fairUseNote as Tunisia |
| Montenegro | Vodafone | 257 | Vodafone **Rest of World Zone 1** — no inclusive daily pass; per-minute figure. | **null** — same fairUseNote as Tunisia |

The EE **50GB** Europe fair-use cap comes from EE's help roaming-fair-use page rather than the price-guide PDF (the PDF lists EU charges but not the GB cap); recorded as a fair-use note rather than a hard table value.

## Sources

- EE: https://ee.co.uk/content/dam/help/terms-and-conditions/price-plans/mobile/ee-pay-monthly-standard-and-non-standard-price-guide-23-July-2025.pdf ; https://ee.co.uk/help/mobile/roaming
- O2: https://www.o2.co.uk/international/travel-inclusive-zone-ultimate ; https://www.o2.co.uk/international/o2-travel ; https://www.o2.co.uk/international/data-roaming-bolt-ons
- Vodafone: https://binaries.vodafone.co.uk/gbnnsauqav4t/3ynRZJ6BvgpyYyPmoIAHX0/ff9c9463c41c25d0cbf8f5d27f955afb/evo-paym-charges-guide.pdf ; https://www.vodafone.co.uk/mobile/global-roaming
- Three: https://www.three.co.uk/support/roaming-and-calling-abroad/roaming-abroad/go-roam ; https://www.three.co.uk/content/dam/threedigital/terms-and-conditions/price-guides/latest-price-guides/advancedplans-priceguide-post19apr2026-19042026.pdf

---

# eSIM batch 1 — 20 destinations (Task 7)

Research date: **2026-06-10**. Providers: **Airalo**, **Holafly**, **Saily** — each provider's own public country store page is official for its own prices. Dataset `packages/data/datasets/roammath/esim.json` replaced entirely (`version: 0.2.0`). `dataGb: null` = unlimited. Per bundle the price-read date is carried in `snapshotDate`.

## Currency conversion

- **Indicative rate used: 1 USD = £0.747** (GBP/USD ≈ 1.3377 on 2026-06-10, per exchangerates.org.uk / Wise mid-market). Holafly prices are quoted in USD on the localised pages and Saily prices are quoted in USD; both are converted at this rate, rounded to the nearest pence, and their `bundleName` carries the **"(converted)"** suffix. Airalo pages served GBP directly (no conversion — IP/locale resolved to the UK store).

## Transport

- **Airalo** (`airalo.com/<country>-esim`): all 20 reached via **WebFetch**, GBP prices. Several countries are now **unlimited-only** on Airalo's local store (no GB tiers shown) — for those we recorded an Airalo unlimited bundle. Where Airalo still publishes GB tiers (France, Greece, Germany, Austria, Croatia) we took the ~5GB bundle.
- **Holafly** (`esim.holafly.com/esim-<country>/`): all 20 reached via **WebFetch**, USD prices, unlimited-only (their specialty). We recorded the 30-day unlimited as the representative unlimited bundle. (USA: canonical slug is `esim-usa/`; `esim-united-states/` 301-redirects to an image.)
- **Saily** (`saily.com/esim-<country>/`): **WebFetch 403**, and **r.jina.ai now hits a Cloudflare bot-challenge**. Usable readings came from the **Wayback Machine** (`archive.org/wayback`) and one early live r.jina.ai read (Spain). Saily prices were only recorded where a **2026 snapshot** existed (accuracy gate); 2025-only snapshots and no-snapshot countries omit Saily rather than carry stale prices.

## Per-country coverage

| Country | Airalo | Holafly | Saily | Notes |
|---|---|---|---|---|
| spain | Unl 5d £14.00 | Unl 30d $78.90→£58.94 | 5GB/30d $9.99→£7.46 (snap 2026-06-10, live r.jina) | Airalo unlimited-only |
| france | 5GB/30d £8.50 | Unl 30d $74.90→£55.95 | 5GB/30d $11.99→£8.96 (snap 2026-05-14) | Airalo GB tier |
| italy | Unl 5d £13.50 | Unl 30d $78.90→£58.94 | — | Saily: no Wayback snapshot |
| portugal | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | 5GB/30d $9.99→£7.46 (snap 2026-04-27) | Airalo unlimited-only |
| greece | 5GB/15d £9.00 | Unl 30d $73.90→£55.20 | 5GB/30d $13.99→£10.45 (snap 2026-05-04) | Airalo 30d tier is 50GB; took 5GB/15d |
| germany | 5GB/15d £8.50 | Unl 30d $74.90→£55.95 | 5GB/30d $12.99→£9.70 (snap 2026-05-04) | Airalo 30d tier is 50GB; took 5GB/15d |
| ireland | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | — | Saily: no Wayback snapshot |
| netherlands | Unl 5d £15.00 | Unl 30d $74.90→£55.95 | 5GB/30d $9.99→£7.46 (snap 2026-05-10) | Airalo unlimited-only |
| belgium | Unl 5d £12.00 | Unl 30d $73.90→£55.20 | — | Saily: no Wayback snapshot |
| austria | 5GB/30d £6.50 | Unl 30d $73.90→£55.20 | omitted (2025-08 snapshot, stale) | Airalo GB tier |
| switzerland | Unl 5d £15.00 | Unl 30d $74.90→£55.95 | — | Saily: no Wayback snapshot |
| poland | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | omitted (2025-08 snapshot, stale) | Airalo unlimited-only |
| croatia | 5GB/15d £8.00 | Unl 30d $73.90→£55.20 | — | Airalo 30d tier is 50GB; took 5GB/15d. Saily no snapshot |
| cyprus | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | omitted (2025-09 snapshot, stale) | Airalo unlimited-only |
| malta | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | — | Saily: no Wayback snapshot |
| turkey | Unl 5d £15.00 | Unl 30d $74.90→£55.95 | — | Saily: no Wayback snapshot |
| usa | Unl 5d £14.50 | Unl 30d $74.90→£55.95 | — | Saily: no Wayback snapshot |
| canada | Unl 5d £21.00 | Unl 30d $95.90→£71.64 | — | Holafly Canada priced higher than other markets |
| mexico | Unl 5d £14.00 | Unl 30d $74.90→£55.95 | — | Saily: no Wayback snapshot |
| australia | Unl 5d £14.50 | Unl 30d $74.90→£55.95 | — | Saily snapshot was 2026-02 but plan block not parseable; omitted |

## Coverage summary

- **All 20** countries have **Airalo + Holafly** (2 providers each).
- **6** countries also have **Saily** (3 providers): spain, france, portugal, greece, germany, netherlands.
- Saily gaps: italy, ireland, belgium, switzerland, croatia, malta, turkey, usa, canada, mexico (no usable Wayback snapshot or live access blocked); austria, poland, cyprus (only stale 2025 snapshots — omitted on the accuracy-over-completeness rule); australia (2026-02 snapshot present but plan listing not extractable). Saily's live store is fully behind Cloudflare for direct/r.jina fetches.

## Saily source snapshots (Wayback)

- france: http://web.archive.org/web/20260514072716/https://saily.com/esim-france/
- portugal: http://web.archive.org/web/20260427.../https://saily.com/esim-portugal/ (closest 2026-04-27)
- greece: http://web.archive.org/web/20260504.../https://saily.com/esim-greece/ (closest 2026-05-04)
- germany: http://web.archive.org/web/20260504194420/https://saily.com/esim-germany/
- netherlands: http://web.archive.org/web/20260510.../https://saily.com/esim-netherlands/ (closest 2026-05-10)
- spain: live r.jina.ai read on 2026-06-10 (saily.com/esim-spain/) before Cloudflare challenge engaged

## Sources (eSIM batch 1)

- Airalo: https://www.airalo.com/<country>-esim (e.g. https://www.airalo.com/spain-esim, https://www.airalo.com/united-states-esim)
- Holafly: https://esim.holafly.com/esim-<country>/ (e.g. https://esim.holafly.com/esim-spain/, https://esim.holafly.com/esim-usa/)
- Saily: https://saily.com/esim-<country>/ via Wayback Machine (archive.org)
- FX: https://www.exchangerates.org.uk/GBP-USD-spot-exchange-rates-history-2026.html ; https://wise.com/gb/currency-converter/gbp-to-usd-rate/history

---

# eSIM batch 2 — remaining 20 destinations (Task 8)

Research date: **2026-06-10**. Completes the 40-destination set; `packages/data/datasets/roammath/esim.json` bumped to **`version: 1.0.0`** (20 records appended to batch 1's 20). Same regime as batch 1: Airalo serves GBP natively; Holafly and Saily are USD and converted at **1 USD = £0.747** with the `"(converted)"` suffix; `dataGb: null` = unlimited; per-bundle read date in `snapshotDate`. Destinations: new-zealand, uae, thailand, japan, china, india, south-africa, egypt, morocco, tunisia, norway, iceland, sweden, denmark, czechia, hungary, romania, bulgaria, albania, montenegro.

## Transport

- **Airalo** (`airalo.com/<country>-esim`): all 20 reached via **WebFetch**, GBP. Mostly unlimited-only stores (recorded an unlimited bundle, usually the 5-day for like-for-like with batch 1); where GB tiers were published we took a ~5GB bundle: **south-africa** (CellC 5GB/30d £10.00), **iceland** (5GB/15d £9.00), **bulgaria** (5GB/7d £5.00). UAE canonical slug is `united-arab-emirates-esim` (`uae-esim` 404s).
- **Holafly** (`esim.holafly.com/esim-<country>/`): all 20 reached via **WebFetch**, USD, unlimited-only. Recorded the **30-day unlimited** as the representative bundle, matching batch 1. **Exception — UAE**: Holafly's `esim-dubai/` page (the UAE product; `esim-united-arab-emirates/` 301s to an image) tops out at **15-day unlimited $50.90** with no 30-day tier shown, so the 15-day was recorded (no guessing a 30-day price).
- **Saily** (`saily.com/esim-<country>/`): **WebFetch 403**. **r.jina.ai live reads succeeded for 9** of 20 (Cloudflare let them through this session); the rest hit the bot-challenge. For challenged countries the **Wayback Machine** was checked and used only where a **2026 snapshot** existed (accuracy gate) — that recovered **india** (snap 2026-03-08) and **south-africa** (snap 2026-03-25). 2025-only snapshots (egypt, czechia, hungary, romania, bulgaria, montenegro, albania) and no-snapshot countries (norway, sweden, denmark) omit Saily rather than carry stale prices. Recorded Saily plan = **5GB / 30 days** (converted), consistent with batch 1.

## Per-country coverage

| Country | Airalo | Holafly | Saily | Notes |
|---|---|---|---|---|
| new-zealand | Unl 5d £15.00 | Unl 30d $74.90→£55.95 | 5GB/30d $13.99→£10.45 (live r.jina) | Spark network |
| uae | Unl 5d £16.00 | Unl 15d $50.90→£38.02 | 5GB/30d $11.99→£8.96 (live r.jina) | Holafly Dubai page caps at 15d (no 30d) |
| thailand | Unl 5d £12.00 | Unl 30d $74.90→£55.95 | — | Saily r.jina Cloudflare-blocked, no 2026 snapshot |
| japan | Unl 5d £13.50 | Unl 30d $74.90→£55.95 | 5GB/30d $10.99→£8.21 (live r.jina) | Softbank network |
| china | Unl 5d £15.00 | Unl 30d $74.90→£55.95 | 5GB/30d $15.99→£11.94 (live r.jina) | Saily warns app may be limited in China |
| india | Unl 5d £24.50 | Unl 30d $111.90→£83.59 | 5GB/30d $13.99→£10.45 (snap 2026-03-08) | Airalo India is unlimited-only & pricey |
| south-africa | 5GB/30d £10.00 | Unl 30d $111.90→£83.59 | 5GB/30d $12.99→£9.70 (snap 2026-03-25) | Airalo CellC GB tier; Vodacom unlimited dearer |
| egypt | Unl 5d £23.00 | Unl 30d $93.90→£70.14 | — | Saily only 2025-08 snapshot, omitted |
| morocco | Unl 5d £22.50 | Unl 30d $74.90→£55.95 | 5GB/30d $21.99→£16.43 (live r.jina) | Airalo Morocco store ≤7d unlimited-only |
| tunisia | Unl 5d £22.00 | Unl 30d $113.90→£85.08 | 5GB/30d $11.99→£8.96 (live r.jina) | Ooredoo network |
| norway | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | — | Saily: no Wayback snapshot |
| iceland | 5GB/15d £9.00 | Unl 30d $73.90→£55.20 | 5GB/30d $11.99→£8.96 (live r.jina) | Airalo Iceland GB tier; Holafly unlimited |
| sweden | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | — | Saily: no Wayback snapshot |
| denmark | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | — | Saily: no Wayback snapshot |
| czechia | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | omitted (2025-08 snapshot, stale) | Airalo slug `czech-republic-esim` |
| hungary | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | omitted (2025-08 snapshot, stale) | Airalo unlimited-only |
| romania | Unl 5d £15.00 | Unl 30d $73.90→£55.20 | omitted (2025-04 snapshot, stale) | Airalo unlimited-only |
| bulgaria | 5GB/7d £5.00 | Unl 30d $73.90→£55.20 | omitted (2025-08 snapshot, stale) | Airalo Bulgaria GB tier |
| albania | Unl 5d £20.00 | Unl 30d $125.90→£94.05 | omitted (2025-12 snapshot, stale) | Holafly Albania priced high |
| montenegro | Unl 5d £22.00 | Unl 30d $104.90→£78.36 | omitted (2025-08 snapshot, stale) | MTEL network |

## Coverage summary (batch 2)

- **All 20** countries have **Airalo + Holafly** (2 providers each).
- **9** countries also have **Saily** (3 providers): new-zealand, uae, japan, china, india, south-africa, morocco, tunisia, iceland.
- Saily gaps (11): thailand, egypt, norway, sweden, denmark, czechia, hungary, romania, bulgaria, albania, montenegro — Cloudflare-blocked live and either no Wayback snapshot (thailand, norway, sweden, denmark) or only a stale 2025 snapshot (egypt, czechia, hungary, romania, bulgaria, albania, montenegro), omitted on the accuracy-over-completeness rule.

## Combined dataset coverage (40 destinations)

- All **40** roaming destinations have an eSIM record with **Airalo + Holafly**; the new `esim-coverage.test.ts` gate asserts every roaming slug has ≥1 bundle.
- **15** destinations carry **Saily** as a third provider (6 from batch 1 + 9 from batch 2).

## Saily source snapshots used (batch 2 Wayback)

- india: http://web.archive.org/web/20260308145402/https://saily.com/esim-india/ (5GB/30d $13.99)
- south-africa: http://web.archive.org/web/20260325221129/https://saily.com/esim-south-africa/ (5GB/30d $12.99)
- (live r.jina.ai reads on 2026-06-10 for: new-zealand, uae, japan, china, morocco, tunisia, iceland)

## Sources (eSIM batch 2)

- Airalo: https://www.airalo.com/<country>-esim (UAE: https://www.airalo.com/united-arab-emirates-esim ; Czechia: https://www.airalo.com/czech-republic-esim)
- Holafly: https://esim.holafly.com/esim-<country>/ (UAE: https://esim.holafly.com/esim-dubai/ ; Czechia: https://esim.holafly.com/esim-czech-republic/)
- Saily: https://saily.com/esim-<country>/ via r.jina.ai live + Wayback Machine (archive.org)
- FX: https://www.exchangerates.org.uk/GBP-USD-spot-exchange-rates-history-2026.html ; https://wise.com/gb/currency-converter/gbp-to-usd-rate/history

## Baggage fees (Task 9 — 12 airlines, verified 2026-06-10)

All figures from each airline's OWN published fee/baggage page. Most carriers price bags dynamically by route/date — recorded official published min–max ranges; fixed published figures recorded as min=max; unpublished items recorded as `null` min/max with a note. FX for EUR/USD conversions: **1 EUR = 0.864 GBP** (08 Jun 2026, exchangerates.org.uk), **1 USD ≈ 0.74 GBP** (Jun 2026).

| Airline | Items captured | Headline cabin / checked ranges (GBP) | Transport | Flags |
|---|---|---|---|---|
| ryanair | small bag (free), 10kg cabin, 10kg/20kg/23kg check-in, excess/kg | cabin £12–£60 · checked £9.49–£97 · excess £13/kg | WebSearch → r.jina.ai (help page 403) | Page shows £/€ parity; GBP figures used directly |
| easyjet | small cabin (free), large cabin, hold bag, excess/kg | large cabin from £5.99 (£60 gate) · hold from £6.99 (£60 drop) · excess £12/kg | WebFetch + r.jina.ai | Online prices fully dynamic; airport caps published |
| jet2 | 10kg hand (free), 22kg hold (dynamic), excess/kg | hand free · hold dynamic (null) · excess £12/kg | WebSearch (FAQ/baggage pages JS-only via jina) | Hold bag has no published fixed table → null; £12/kg excess published |
| british-airways | hand baggage (free), 1st checked 23kg (free std fares), overweight | hand free · 1st checked free (std) · overweight £65 | WebSearch + r.jina.ai (GB baggage-essentials) | Basic = hand-only, hold dynamic via calculator; overweight £65 fixed |
| wizz-air | carry-on (free), trolley (dynamic), checked (dynamic), excess/kg | carry-on free · trolley/checked dynamic (null) · excess £11.23 (EUR 13/kg conv) | WebSearch + r.jina.ai | GBP not published statically; only EUR 13/kg excess → converted |
| tui | 10kg hand (free), 15kg hold short/long-haul, extra/kg short/long | hand free · hold £60 (short) / £80 (long) per 15kg · extra £15/£20 per kg | WebSearch + r.jina.ai (page 403) | Flight-only fixed fees published; package incl 20kg+ |
| virgin-atlantic | hand (free), 1st/2nd checked, overweight, oversized | hand free · 1st checked free (exc Economy Light £80) · overweight £65 · oversized £200 | WebSearch + r.jina.ai (GB fees table) | Full GBP fee table published per fare/bag number |
| aer-lingus | 10kg cabin (Saver), 1st checked (free Smart/Flex/Plus+), overweight | cabin free-if-checked · 1st checked free (Smart/Flex 23kg) · overweight £68 (EUR 75) | WebSearch | Saver checked dynamic by route/channel → null max; overweight £68 published |
| vueling | under-seat (free), checked 15-30kg, oversized cabin, excess/kg | checked £8.64–£82 (EUR 10–95 conv) · oversized cabin £52–£121 · excess £10.37 (EUR 12/kg) | WebSearch | Published EUR ranges only → all converted to GBP |
| norwegian | small under-seat (free), overhead cabin, checked (dynamic), excess/kg | cabin from £5–£9 · checked dynamic (null) · excess £11.10 (USD 15/kg conv) | WebSearch (optional-charges JS-only) | Cabin floor in GBP; checked dynamic; excess USD 15/kg → converted |
| emirates | cabin 7kg (free), 1st checked 25kg (free Saver+), extra (dynamic) | cabin free · 1st checked free (Saver+) · extra dynamic (null) | WebSearch | Long-haul: bags included on Economy; extras calculator-only |
| lufthansa | carry-on 8kg (free), 1st checked 23kg (free Classic+), excess (dynamic) | carry-on free · 1st checked free (Economy Classic+) · excess dynamic (null) | WebSearch | Economy Light no free checked bag; flat rates route/fare-specific via calculator |

### Per-airline source URLs
- ryanair: https://www.ryanair.com/gb/en/useful-info/help-centre/fees
- easyjet: https://www.easyjet.com/en/help-centre/policy-terms-and-conditions/fees-charges
- jet2: https://www.jet2.com/en/baggage
- british-airways: https://www.britishairways.com/content/en/gb/information/baggage-essentials
- wizz-air: https://www.wizzair.com/en-gb/help-centre/booking-information-and-services/baggage/baggage-allowance/checked-in-baggage
- tui: https://www.tui.co.uk/destinations/info/luggage-allowance
- virgin-atlantic: https://flywith.virginatlantic.com/gb/en/upgrades-and-extras/optional-service-and-travel-fees.html
- aer-lingus: https://www.aerlingus.com/travel-information/baggage-information/checked-baggage/
- vueling: https://www.vueling.com/en/vueling-services/supplementary-service-rates
- norwegian: https://www.norwegian.com/en/booking/booking-information/optional-charges/
- emirates: https://www.emirates.com/english/before-you-fly/baggage/checked-baggage/
- lufthansa: https://www.lufthansa.com/gb/en/baggage

### Notes / decisions
- **Currency conversions** recorded with a "(converted)" item label or note: wizz-air excess (EUR 13/kg), vueling checked + oversized + excess (EUR), aer-lingus overweight (EUR 75 = published GBP 68 used), norwegian excess (USD 15/kg). FX 1 EUR = 0.864 GBP, 1 USD = 0.74 GBP.
- **Omitted/null items**: jet2 22kg hold, wizz-air trolley + checked, british-airways extra/Basic hold bags, aer-lingus Saver checked, norwegian checked, emirates extra, lufthansa excess — none publish a fixed GBP figure or static range (calculator/route-dynamic only), recorded with null min/max per the no-invention rule.
- **Long-haul included items** (Rule 2): BA, Virgin, Emirates, Lufthansa record cabin + first checked bag as Free (0/0) on standard/Economy fares, with the fare exceptions noted (BA Basic, Virgin/Lufthansa Light).

---

## 2026-06-28 — freshness SWEEP (eSIM re-quote, Airalo provider)

Scheduled weekly sweep. **Method:** each Airalo country page (`airalo.com/<country>-esim`) re-fetched via WebFetch (UK egress → GBP, directly comparable to the dataset's `totalPence`, which is GBP pence). **r.jina.ai is NOT usable as a cross-check here** — its egress is US-geolocated and returns USD (e.g. "France eSIM, from $4.00 USD"), not comparable to the GBP figures without conversion. So Airalo's own page read in GBP is the single official source used.

**Airalo (40 country bundles): 34 cleanly re-verified, 6 left unverified.**

- **27 confirmed UNCHANGED** (snapshotDate → 2026-06-28, no price change): spain, italy, portugal, japan, usa, austria (5GB/30d £6.50), belgium, switzerland, cyprus, malta, turkey, canada, mexico, australia, new-zealand, uae, thailand, china, india, egypt, morocco, tunisia, norway, hungary, romania, montenegro, south-africa (5GB/30d £10.00).
- **7 confirmed DRIFT** (Unlimited / 5-day; clean single-line reads; totalPence updated + snapshotDate → 2026-06-28):
  - ireland, netherlands, poland, sweden, denmark, czechia: £15.00 → **£15.50** (1500 → 1550 pence)
  - albania: £20.00 → **£20.50** (2000 → 2050 pence)
  - These are selective per-country Airalo Unlimited rises — many other Unlimited/5-day countries held at £15.00 (switzerland, cyprus, malta, turkey, new-zealand, china, norway, hungary, romania, portugal), so it is not a global change.
- **6 left UNVERIFIED (stored value kept, FLAGGED)** — all fixed-GB bundles whose Airalo page now defaults to the Unlimited tab, so the fetch could not read the specific GB row reliably:
  - **france** (5GB/30d, stored £8.50): two reads CONFLICTED — first read showed 30d/5GB £12.50 (a row-misalignment artefact: it equalled the 10GB price), the second full-table read showed £9.00. Ambiguous → kept £8.50; likely a real +£0.50 drift to ~£9.00 but not written without a clean confirmation.
  - germany (5GB/15d £8.50), greece (5GB/15d £9.00), croatia (5GB/15d £8.00), iceland (5GB/15d £9.00), bulgaria (5GB/7d £5.00): page exposed only Unlimited packages to the fetcher; fixed-GB rows not readable. Kept stored values.

**Holafly + Saily bundles: NOT re-verified this sweep (NEEDS-HUMAN).** They are "(converted)" values sourced from holafly.com / saily.com (not airalo.com, the record's `sourceUrl`) and require live FX conversion. Re-quoting them reliably is out of scope for an unattended run. Their snapshotDates remain 2026-06-10 (a few older).

**ParkMath (live brand) staleness check:** nothing older than 46 days — every drop-off, parking, lounge, priority-pass and news record was verified between 2026-06-10 and 2026-06-27. The two standing hard-blocked targets are already resolved: London City drop-off has a real record (verified 2026-06-22) and Newcastle Long Stay parking was added (verified 2026-06-27). No ParkMath changes this sweep.

## 2026-10-11 freshness sweep (RoamMath)

**eSIM (esim.json 1.0.1 -> 1.0.2).** All 40 countries re-quoted; snapshotDate/verifiedAt set to 2026-10-11 for every bundle.
- Airalo: direct UK-egress `curl` of each country page, parsed from `__NUXT_DATA__` (GBP flag confirmed, 40/40 pages). Where a tier is sold under two operators (austria, south-africa 5GB/30d) the cheaper one is tracked, as before.
- Holafly: server-rendered USD price table (`esim.holafly.com/esim-<country>/`, czechia = `esim-czech-republic`, uae = `esim-dubai`). Converted at **1 USD = £0.75641** (Frankfurter/ECB reference rate, 2026-10-09), rounded to pence. All 40 read.
- Saily: via r.jina.ai (direct 403s); 5 GB / 30 days USD, same rate. Greece needed the `X-Engine: browser` rung. All 15 read.
- Changes per bundle (country|provider|bundle|old pence|new pence):
```
spain|airalo|Spain Unlimited / 5 days|1400|1350
spain|holafly|Spain Unlimited / 30 days (converted)|5894|5030
spain|saily|Spain 5GB / 30 days (converted)|746|756
france|airalo|France 5GB / 30 days|850|900
france|holafly|France Unlimited / 30 days (converted)|5595|5590
france|saily|France 5GB / 30 days (converted)|896|831
italy|holafly|Italy Unlimited / 30 days (converted)|5894|4879
portugal|holafly|Portugal Unlimited / 30 days (converted)|5520|5590
portugal|saily|Portugal 5GB / 30 days (converted)|746|756
greece|holafly|Greece Unlimited / 30 days (converted)|5520|5787
greece|saily|Greece 5GB / 30 days (converted)|1045|1058
germany|holafly|Germany Unlimited / 30 days (converted)|5595|5787
germany|saily|Germany 5GB / 30 days (converted)|970|831
ireland|airalo|Ireland Unlimited / 5 days|1550|1500
ireland|holafly|Ireland Unlimited / 30 days (converted)|5520|5590
netherlands|airalo|Netherlands Unlimited / 5 days|1550|1450
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5595|5590
netherlands|saily|Netherlands 5GB / 30 days (converted)|746|756
belgium|holafly|Belgium Unlimited / 30 days (converted)|5520|5590
austria|holafly|Austria Unlimited / 30 days (converted)|5520|5787
switzerland|airalo|Switzerland Unlimited / 5 days|1500|1450
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5595|5787
poland|airalo|Poland Unlimited / 5 days|1550|1450
poland|holafly|Poland Unlimited / 30 days (converted)|5520|5590
croatia|holafly|Croatia Unlimited / 30 days (converted)|5520|5787
cyprus|airalo|Cyprus Unlimited / 5 days|1500|1450
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5520|5590
malta|airalo|Malta Unlimited / 5 days|1500|1450
malta|holafly|Malta Unlimited / 30 days (converted)|5520|5787
turkey|airalo|Turkey Unlimited / 5 days|1500|1450
turkey|holafly|Turkey Unlimited / 30 days (converted)|5595|5590
usa|holafly|United States Unlimited / 30 days (converted)|5595|5590
canada|airalo|Canada Unlimited / 5 days|2100|2150
canada|holafly|Canada Unlimited / 30 days (converted)|7164|7254
mexico|holafly|Mexico Unlimited / 30 days (converted)|5595|5030
australia|holafly|Australia Unlimited / 30 days (converted)|5595|5787
new-zealand|airalo|New Zealand Unlimited / 5 days|1500|1450
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5595|5787
new-zealand|saily|New Zealand 5GB / 30 days (converted)|1045|1058
uae|airalo|United Arab Emirates Unlimited / 5 days|1600|1500
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|3802|3820
uae|saily|United Arab Emirates 5GB / 30 days (converted)|896|907
thailand|holafly|Thailand Unlimited / 30 days (converted)|5595|5590
japan|holafly|Japan Unlimited / 30 days (converted)|5595|5590
japan|saily|Japan 5GB / 30 days (converted)|821|831
china|holafly|China Unlimited / 30 days (converted)|5595|5787
china|saily|China 5GB / 30 days (converted)|1194|1209
india|airalo|India Unlimited / 5 days|2450|2500
india|holafly|India Unlimited / 30 days (converted)|8359|8464
india|saily|India 5GB / 30 days (converted)|1045|1058
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8359|8464
south-africa|saily|South Africa 5GB / 30 days (converted)|970|983
egypt|airalo|Egypt Unlimited / 5 days|2300|2250
egypt|holafly|Egypt Unlimited / 30 days (converted)|7014|7254
morocco|airalo|Morocco Unlimited / 5 days|2250|2300
morocco|holafly|Morocco Unlimited / 30 days (converted)|5595|6573
morocco|saily|Morocco 5GB / 30 days (converted)|1643|1663
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8508|8616
tunisia|saily|Tunisia 5GB / 30 days (converted)|896|907
norway|airalo|Norway Unlimited / 5 days|1500|1450
norway|holafly|Norway Unlimited / 30 days (converted)|5520|5590
iceland|holafly|Iceland Unlimited / 30 days (converted)|5520|5787
iceland|saily|Iceland 5GB / 30 days (converted)|896|907
sweden|holafly|Sweden Unlimited / 30 days (converted)|5520|5590
denmark|airalo|Denmark Unlimited / 5 days|1550|1450
denmark|holafly|Denmark Unlimited / 30 days (converted)|5520|5590
czechia|airalo|Czech Republic Unlimited / 5 days|1550|1450
UNVERIFIED czechia holafly
hungary|airalo|Hungary Unlimited / 5 days|1500|1450
hungary|holafly|Hungary Unlimited / 30 days (converted)|5520|5787
romania|airalo|Romania Unlimited / 5 days|1500|1450
romania|holafly|Romania Unlimited / 30 days (converted)|5520|5787
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5520|5787
albania|airalo|Albania Unlimited / 5 days|2050|2000
albania|holafly|Albania Unlimited / 30 days (converted)|9405|9523
montenegro|airalo|Montenegro Unlimited / 5 days|2200|2150
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|7836|8056czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5520|5787
```
(Holafly/Saily deltas are mostly the FX move 0.747 -> 0.75641 plus some USD list changes.)

**Roaming (roaming.json 1.0.0 -> 1.0.1).** Sources read 2026-10-11: Vodafone price guide PDF (Zone B £2.75, Zone C/D £8 from 14 Apr 2026 - unchanged), Three Go Roam page (£2.75 / £8 from 1 Apr 2026 - unchanged), O2 Travel Bolt On £7/day (unchanged), EE Daily EU Charge £2.72 (unchanged). EE source switched to the 31 Mar 2026 price guide, where ROW passes rose: Zone 1 £5 -> £5.50/day (7-day £25 -> £26.50), Zone 2 £7.50 -> £8/day (7-day £37.50 -> £39.50), Zone 3 £7.50 -> £8/day. dailyPassPence 500->550 (12 records), 750->800 (5). Destination->zone membership was NOT re-checked.

**Baggage (baggage.json untouched).** Official pages are JS-rendered/dynamic; only TUI's figures (hold bag £60/£80, extra kg £15/£20) were confirmed in static HTML. No record's verifiedAt bumped (not every fee confirmed). Others unverified.

## 2026-11-01 freshness sweep (RoamMath eSIM)

Weekly scheduled sweep. Every stale ParkMath record on `origin/main` is already re-verified in an open PR (#81–#89), so this run covered only work that no open PR touches: the sweep's eSIM re-quote (rule b), one more pass at the four unconfirmed baggage airlines, and a read-only check of the standing targets.

**eSIM (esim.json 1.0.2 -> 1.0.3).** All 40 countries and all 95 bundles were re-quoted with the same bundle definitions as 2026-10-11. snapshotDate and verifiedAt are now 2026-11-01 everywhere.
- **Airalo:** direct UK-egress `curl` (ipinfo = GB) of each country page, parsed from `__NUXT_DATA__`. Matched on `day` + `is_unlimited`/`data`. Every price carries `currency.code: "GBP"`, 40/40 pages. Where a tier is sold by two operators (austria 5GB/30d £6.50 vs £8.50, south-africa 5GB/30d £10.00 vs £10.50), the cheaper one is tracked, as before. These are list prices with no strike-through or discount field. Canada (operator "Canada Mobile") and Morocco ("Morocco Unlimited") both now list Unlimited/5 days at £18.00. 7 changed, 33 unchanged.
- **Holafly:** server-rendered USD table on `esim.holafly.com/esim-<country>/` (czechia = `esim-czech-republic`, uae = `esim-dubai`). All 40 read. **Every USD list price is unchanged** since 2026-10-11. All 40 GBP values move only because of FX.
- **Saily:** read via r.jina.ai; spain and japan needed the `X-Engine: browser` rung because plain jina hit a 403. All 15 read, 5 GB / 30 days. **Every USD list price is unchanged.** All 15 GBP values move only because of FX.
- **FX:** 1 USD = **£0.74633** (Frankfurter/ECB reference rate dated 2026-10-30, the latest before this Sunday run). The previous rate was £0.75641. Converted values are rounded to the nearest penny.
- Changes per bundle (country|provider|bundle|old pence|new pence):
```
spain|holafly|Spain Unlimited / 30 days (converted)|5030|4963
spain|saily|Spain 5GB / 30 days (converted)|756|746
france|airalo|France 5GB / 30 days|900|850
france|holafly|France Unlimited / 30 days (converted)|5590|5515
france|saily|France 5GB / 30 days (converted)|831|820
italy|holafly|Italy Unlimited / 30 days (converted)|4879|4814
portugal|holafly|Portugal Unlimited / 30 days (converted)|5590|5515
portugal|saily|Portugal 5GB / 30 days (converted)|756|746
greece|holafly|Greece Unlimited / 30 days (converted)|5787|5709
greece|saily|Greece 5GB / 30 days (converted)|1058|1044
germany|holafly|Germany Unlimited / 30 days (converted)|5787|5709
germany|saily|Germany 5GB / 30 days (converted)|831|820
ireland|holafly|Ireland Unlimited / 30 days (converted)|5590|5515
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5590|5515
netherlands|saily|Netherlands 5GB / 30 days (converted)|756|746
belgium|holafly|Belgium Unlimited / 30 days (converted)|5590|5515
austria|holafly|Austria Unlimited / 30 days (converted)|5787|5709
switzerland|airalo|Switzerland Unlimited / 5 days|1450|1400
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5787|5709
poland|holafly|Poland Unlimited / 30 days (converted)|5590|5515
croatia|holafly|Croatia Unlimited / 30 days (converted)|5787|5709
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5590|5515
malta|holafly|Malta Unlimited / 30 days (converted)|5787|5709
turkey|holafly|Turkey Unlimited / 30 days (converted)|5590|5515
usa|holafly|United States Unlimited / 30 days (converted)|5590|5515
canada|airalo|Canada Unlimited / 5 days|2150|1800
canada|holafly|Canada Unlimited / 30 days (converted)|7254|7157
mexico|airalo|Mexico Unlimited / 5 days|1400|1350
mexico|holafly|Mexico Unlimited / 30 days (converted)|5030|4963
australia|holafly|Australia Unlimited / 30 days (converted)|5787|5709
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5787|5709
new-zealand|saily|New Zealand 5GB / 30 days (converted)|1058|1044
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|3820|3769
uae|saily|United Arab Emirates 5GB / 30 days (converted)|907|895
thailand|holafly|Thailand Unlimited / 30 days (converted)|5590|5515
japan|holafly|Japan Unlimited / 30 days (converted)|5590|5515
japan|saily|Japan 5GB / 30 days (converted)|831|820
china|holafly|China Unlimited / 30 days (converted)|5787|5709
china|saily|China 5GB / 30 days (converted)|1209|1193
india|airalo|India Unlimited / 5 days|2500|2450
india|holafly|India Unlimited / 30 days (converted)|8464|8351
india|saily|India 5GB / 30 days (converted)|1058|1044
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8464|8351
south-africa|saily|South Africa 5GB / 30 days (converted)|983|969
egypt|airalo|Egypt Unlimited / 5 days|2250|2200
egypt|holafly|Egypt Unlimited / 30 days (converted)|7254|7157
morocco|airalo|Morocco Unlimited / 5 days|2300|1800
morocco|holafly|Morocco Unlimited / 30 days (converted)|6573|6486
morocco|saily|Morocco 5GB / 30 days (converted)|1663|1641
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8616|8501
tunisia|saily|Tunisia 5GB / 30 days (converted)|907|895
norway|holafly|Norway Unlimited / 30 days (converted)|5590|5515
iceland|holafly|Iceland Unlimited / 30 days (converted)|5787|5709
iceland|saily|Iceland 5GB / 30 days (converted)|907|895
sweden|holafly|Sweden Unlimited / 30 days (converted)|5590|5515
denmark|holafly|Denmark Unlimited / 30 days (converted)|5590|5515
czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5787|5709
hungary|holafly|Hungary Unlimited / 30 days (converted)|5787|5709
romania|holafly|Romania Unlimited / 30 days (converted)|5787|5709
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5787|5709
albania|holafly|Albania Unlimited / 30 days (converted)|9523|9396
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|8056|7948
```

**Baggage (baggage.json untouched).** One jina `X-Engine: browser` pass at the four airlines that PR #88 couldn't confirm: jet2 `/en/baggage`, BA `checked-baggage-allowances`, Virgin `help/baggage/hand-baggage` (HTTP 422) and Lufthansa `/gb/en/excess-baggage`. None of them published the missing figures (Jet2 £12/kg excess, BA £65 overweight, Virgin hand-baggage row, Lufthansa checked-bag rule). No change and no verifiedAt bump; these stay flagged as in #88.

**Standing targets (read-only, no edit).** Both were read via jina browser and match the dataset:
- London City drop-off: £8.00 for 0–5 min, then £1/min, maximum 10 min, £100 enforcement charge (£60 within 14 days).
- Newcastle Long Stay: £50, £80, £120 and £160 for up to 1, 2, 3 and 4 days, then £40/day.

Both are inside 46 days and not stale, so neither record was bumped. This keeps the run out of the files the open PRs edit.

`tools/freshness/hashes.json` is untouched. The 40 Airalo `pendingSince` entries are from 2026-08-13, but their hashes come from the watchdog normaliser and have not been hand-written. PR #81/#83/#86 also edit the file.

## 2026-11-22 freshness sweep (RoamMath, rolling PR cycle from 2026-11-20)

Weekly scheduled sweep on the rolling branch `freshness/rolling-2026-11-20`. ParkMath records are all inside 46 days on this branch (the 2026-10-07 batch crosses 46 days tomorrow and belongs to the next run), so this run covers the RoamMath work: the eSIM re-quote (rule b), the 12 stale baggage records, and the pending O2/Three roaming pages.

**eSIM (esim.json 1.0.3 -> 1.0.4).** All 40 countries and all 95 bundles were re-quoted with the same bundle definitions as before. snapshotDate and verifiedAt are now 2026-11-22 everywhere.
- **Airalo:** direct UK-egress `curl` (ipinfo = GB) of each country page, parsed from `__NUXT_DATA__`, matched on `day` + `is_unlimited`/`data`. Every matched price carries `currency.code: "GBP"`, 40/40 pages, and every matched package has `promotions: []` (list prices, no discount). Austria 5GB/30d (£6.50 "Servus Austria" vs £9.00 "Servus Austria+") and South Africa 5GB/30d (£10.00 vs £10.50) still track the cheaper operator. 4 changed (France 5GB/30d back to £9.00, Canada, Mexico and Egypt Unlimited/5d each +50p), 36 unchanged.
- **Holafly:** `esim.holafly.com/esim-<country>/` (czechia = `esim-czech-republic`, uae = `esim-dubai`), USD amount read from the server-rendered price-table props. All 40 read. **Every USD list price is unchanged** since 2026-11-01. The GBP values move only because of FX.
  - Observation, not acted on: the same props now also carry a native GBP amount per tier (e.g. Spain 30 days £54 vs USD 66.50). The dataset still converts from USD for consistency with every earlier sweep. Switching to Holafly's own GBP list price would change all 40 values and drop "(converted)". That is a methodology call for Mike (see the PR NEEDS-HUMAN).
- **Saily:** read via r.jina.ai. Spain, France, Greece, Germany and the UAE (`esim-united-arab-emirates`) needed the `X-Engine: browser` rung because plain jina hit a Cloudflare 403. All 15 read, 5 GB / 30 days. **Every USD list price is unchanged.** South Africa (US$12.99) and Morocco (US$21.99) currently show a temporary "Save 20%" price (US$10.39 / US$17.59). The dataset keeps the list price, as before.
- **FX:** 1 USD = **£0.76192** (Frankfurter/ECB reference rate dated 2026-11-20, the latest before this Sunday run). The previous rate was £0.74633. Converted values are rounded to the nearest penny.
- `tools/freshness/hashes.json`: fresh watchdog-normaliser hashes stored for all 40 Airalo pages, and their `pendingSince` (2026-08-13) cleared.
- Changes per bundle (country|provider|bundle|old pence|new pence):
```
spain|holafly|Spain Unlimited / 30 days (converted)|4963|5067
spain|saily|Spain 5GB / 30 days (converted)|746|761
france|airalo|France 5GB / 30 days|850|900
france|holafly|France Unlimited / 30 days (converted)|5515|5631
france|saily|France 5GB / 30 days (converted)|820|837
italy|holafly|Italy Unlimited / 30 days (converted)|4814|4914
portugal|holafly|Portugal Unlimited / 30 days (converted)|5515|5631
portugal|saily|Portugal 5GB / 30 days (converted)|746|761
greece|holafly|Greece Unlimited / 30 days (converted)|5709|5829
greece|saily|Greece 5GB / 30 days (converted)|1044|1066
germany|holafly|Germany Unlimited / 30 days (converted)|5709|5829
germany|saily|Germany 5GB / 30 days (converted)|820|837
ireland|holafly|Ireland Unlimited / 30 days (converted)|5515|5631
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5515|5631
netherlands|saily|Netherlands 5GB / 30 days (converted)|746|761
belgium|holafly|Belgium Unlimited / 30 days (converted)|5515|5631
austria|holafly|Austria Unlimited / 30 days (converted)|5709|5829
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5709|5829
poland|holafly|Poland Unlimited / 30 days (converted)|5515|5631
croatia|holafly|Croatia Unlimited / 30 days (converted)|5709|5829
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5515|5631
malta|holafly|Malta Unlimited / 30 days (converted)|5709|5829
turkey|holafly|Turkey Unlimited / 30 days (converted)|5515|5631
usa|holafly|United States Unlimited / 30 days (converted)|5515|5631
canada|airalo|Canada Unlimited / 5 days|1800|1850
canada|holafly|Canada Unlimited / 30 days (converted)|7157|7307
mexico|airalo|Mexico Unlimited / 5 days|1350|1400
mexico|holafly|Mexico Unlimited / 30 days (converted)|4963|5067
australia|holafly|Australia Unlimited / 30 days (converted)|5709|5829
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5709|5829
new-zealand|saily|New Zealand 5GB / 30 days (converted)|1044|1066
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|3769|3848
uae|saily|United Arab Emirates 5GB / 30 days (converted)|895|914
thailand|holafly|Thailand Unlimited / 30 days (converted)|5515|5631
japan|holafly|Japan Unlimited / 30 days (converted)|5515|5631
japan|saily|Japan 5GB / 30 days (converted)|820|837
china|holafly|China Unlimited / 30 days (converted)|5709|5829
china|saily|China 5GB / 30 days (converted)|1193|1218
india|holafly|India Unlimited / 30 days (converted)|8351|8526
india|saily|India 5GB / 30 days (converted)|1044|1066
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8351|8526
south-africa|saily|South Africa 5GB / 30 days (converted)|969|990
egypt|airalo|Egypt Unlimited / 5 days|2200|2250
egypt|holafly|Egypt Unlimited / 30 days (converted)|7157|7307
morocco|holafly|Morocco Unlimited / 30 days (converted)|6486|6621
morocco|saily|Morocco 5GB / 30 days (converted)|1641|1675
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8501|8678
tunisia|saily|Tunisia 5GB / 30 days (converted)|895|914
norway|holafly|Norway Unlimited / 30 days (converted)|5515|5631
iceland|holafly|Iceland Unlimited / 30 days (converted)|5709|5829
iceland|saily|Iceland 5GB / 30 days (converted)|895|914
sweden|holafly|Sweden Unlimited / 30 days (converted)|5515|5631
denmark|holafly|Denmark Unlimited / 30 days (converted)|5515|5631
czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5709|5829
hungary|holafly|Hungary Unlimited / 30 days (converted)|5709|5829
romania|holafly|Romania Unlimited / 30 days (converted)|5709|5829
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5709|5829
albania|holafly|Albania Unlimited / 30 days (converted)|9396|9593
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|7948|8114
```

**Roaming (roaming.json 1.0.1 -> 1.0.2).** All four networks were re-read today, and every networkSources `verifiedAt` is now 2026-11-22. Destination-to-zone membership was NOT re-checked, as on 10-11.
- **EE: CHANGED.**
  - EE's T&C listing (https://ee.co.uk/help/terms-and-conditions/price-plans/mobile/pay-monthly-price-plans) now names a price guide "applicable from 4 November 2026". The source is switched to that guide: https://ee.co.uk/content/dam/help/terms-and-conditions/price-plans/mobile/_ee-pay-monthly-standard-and-non-standard-price-guide-4th_November_2026.pdf (pdftotext, read directly).
  - It states "Roaming Pass ROW Zone 1 … £6.00 per day" (£30.00 per week), Zone 2 "£8.00 per day" (£40.00 per week), Zone 3 £8.00 per day with no weekly pass, and "Daily EU Charge £2.72 per day".
  - Dataset changes: `dailyPassPence` 550 -> 600 on the 12 ROW Zone 1 records. Note text "£5.50/day" -> "£6/day", "7-day pass £26.50" -> "£30" and "£39.50" -> "£40".
  - Why it was stale: the old sourceUrl (`sim-only-price-plans/_…31st_March_2026_1.1.pdf`) is a stale variant of the guide that still printed £5.50/£26.50. The main 31 Mar 2026 guide and every later guide (13 Apr through 4 Nov) print £6/£30, so the 10-11 value was already out of date when recorded.
- **O2: unchanged.** https://www.o2.co.uk/international/travel-inclusive-zone-ultimate (r.jina.ai) gives the O2 Travel Bolt On "for £7 a day", and says the Europe Zone allowances work "just like they do at home".
- **Vodafone: unchanged.** Same charges-guide PDF as before. Zone A uses the inclusive allowance (home rate), Zone B is a "£2.75 daily charge", Zone C/D an "£8 daily charge" (both from 14 Apr 2026), with a 25GB fair-use cap in Zones A–D.
- **Three: unchanged.** Go Roam page (r.jina.ai): for plans joined "on or after 18 December 2025", the daily roaming charge is £2.75 (Europe) and £8 (Around the World), from 1 Apr 2026, with a 12GB cap.
- `hashes.json`: fresh hashes for the new EE guide and the O2, Three and Vodafone sources, and `pendingSince` cleared on O2 and Three. `watchlist.json` was regenerated for the EE URL.

**Standing targets (read-only, no edit; both were re-stamped 2026-11-20 in this cycle).**
- London City drop-off (jina, browser engine; no Cloudflare page this time): "0 - 5 minutes | £8.00", then £1 per minute, maximum stay 10 minutes, £100 enforcement charge (£60 within 14 days). Matches the dataset.
- Newcastle Long Stay: £50.00 / £80.00 / £120.00 / £160.00 for up to 24 hours / 2, 3 and 4 days, then £40.00 per day. Matches the dataset.

**Baggage (baggage.json 1.0.0 -> 1.0.1).** All 12 official pages were read, through r.jina.ai (browser engine where needed). A record's `verifiedAt` moves only when every fee item in it was confirmed. Four records were fully confirmed, each re-read by hand from the airline's own pages:
- **Jet2** (verifiedAt -> 2026-11-22). https://www.jet2.com/en/baggage: "10kg hand luggage included", "free of charge", 56 x 45 x 25cm. The FAQ fee table (https://www.jet2.com/en/faqs?category=baggage-allowances-and-fees&topic=baggage-and-sports-equipment) shows Hold Luggage (22 kg) as "Varies" and Excess Baggage as "£12 per kg". No value changes.
- **Wizz Air** (verifiedAt -> 2026-11-22). The checked-baggage page gives "a 13 EUR/kg surcharge … at the airport". The cabin-baggage page gives a "Free carry-on bag", maximum 40 x 30 x 20 cm, 10kg. Checked and trolley bags have no fixed price, so they stay null. The EUR 13 was re-converted at 1 EUR = **£0.83735** (Frankfurter/ECB, 2026-11-20): 1123 -> 1089 pence.
- **TUI** (verifiedAt -> 2026-11-22). Flight-only hold bag "£60 or €70 per 15kg bag" short-haul and "£80 or €90" long-haul. Extra weight is "£15 per additional kilo" (short/mid-haul) and "£20 per additional kg" (long-haul). Hand luggage is free, up to 10kg, 55 x 40 x 20cm. No value changes.
- **Aer Lingus** (verifiedAt -> 2026-11-22). Overweight is "EUR 75/GBP 68/USD 100/CAD 100" (unchanged). "All fares except Saver include a 20kg checked bag", and Smart/Flex include one 23kg bag (unchanged).
  - Corrected cabin-bag note: the cabin-baggage page says a 10kg bag dropped off at check-in is "Free of charge", while taking it on board on Saver costs "from €9.99/£9.99". It does not say "free if checked at the gate", which was the old note.
- **Not re-stamped (left as 2026-06-10, flagged in the PR):**
  - Ryanair: bag price ranges appear to have changed (for example Priority £12.49–£36, 20kg £21.49–£59.99), but the fetched table lost its column headers. Online versus airport could not be confirmed, so no value was changed.
  - easyJet: the "from £5.99 / £6.99" figures are no longer published.
  - British Airways: the £65 overweight fee is not on a static page.
  - Virgin Atlantic: free hand baggage is not on the fees page.
  - Vueling: the checked bag reads EUR 10–120 (was 10–95), and no "oversized cabin bag EUR 60–140" row exists any more. The structure needs a human decision.
  - Norwegian: EUR prices now replace the GBP/USD figures (overhead bag EUR 14.90–31.90, excess EUR 15/kg, first checked bag EUR 17.90–45.90), and the under-seat bag page 403'd.
  - Emirates: the personal-item row is unconfirmed.
  - Lufthansa: Economy Basic/Light now has a paid first bag (EUR 35–50 online) and published excess fees (EUR 50 Europe), and the "8kg carry-on on all fares" wording is contradicted.
- `hashes.json`: fresh hashes for the Jet2, TUI, Wizz Air and Aer Lingus pages, and `pendingSince` cleared on the first three. BA, Emirates and Virgin Atlantic stay pending.

## 2026-11-29 freshness sweep (RoamMath + standing targets, rolling PR cycle from 2026-11-20)

Weekly scheduled sweep on `freshness/rolling-2026-11-20`, judged on this branch. ParkMath: only parking:teesside is past 46 days (still unverifiable, see below). This run covered the eSIM re-quote (rule b), the stale/pending baggage records, and the standing targets.

**eSIM (esim.json 1.0.4 -> 1.0.5).** All 40 countries and all 95 bundles re-quoted with the same bundle definitions; snapshotDate and verifiedAt are now 2026-11-29 everywhere.
- **Airalo:** direct UK-egress `curl` (ipinfo = GB), parsed from `__NUXT_DATA__`, matched on `day` + `is_unlimited`/`data`. 40/40 pages: every matched price has `currency.code: "GBP"`, the currency picker shows GBP selected, and every matched package has `promotions: []`. Austria 5GB/30d still tracks the cheaper "Servus Austria" (£6.50 vs £9.00 "Servus Austria+"); South Africa 5GB/30d the plain tier (£10.00 vs £11.00 with minutes). **20 changed, each +50p** (list-price rise across many Unlimited/5-day tiers plus Greece and Iceland 5GB/15d); 20 unchanged.
- **Holafly:** `esim.holafly.com/esim-<country>/` (czechia = `esim-czech-republic`, uae = `esim-dubai`), USD read from the server-rendered `pdp-table` row for the bundle's validity. 40/40 read; **every USD list price unchanged** since 2026-11-01. The page props still also carry a native GBP price per tier (e.g. Spain 30 days £54 vs USD 66.50); the dataset keeps converting from USD pending Mike's call.
- **Saily:** r.jina.ai with `X-Engine: browser` (plain jina gets a Cloudflare 403). 15/15 read, 5 GB / 30 days; **every USD list price unchanged**. South Africa (US$12.99) and Morocco (US$21.99) still show a temporary "Save 20%" price (US$10.39 / US$17.59); the dataset keeps the list price.
- **FX:** 1 USD = **£0.76211** (Frankfurter/ECB reference rate dated 2026-11-27, the latest before this Sunday run; previous £0.76192). Converted values rounded to the nearest penny, so Holafly/Saily values move by 1-2p (FX only).
- Changes (country|provider|bundle|old pence|new pence):
```
spain|holafly|Spain Unlimited / 30 days (converted)|5067|5068
france|holafly|France Unlimited / 30 days (converted)|5631|5632
france|saily|France 5GB / 30 days (converted)|837|838
italy|holafly|Italy Unlimited / 30 days (converted)|4914|4916
portugal|holafly|Portugal Unlimited / 30 days (converted)|5631|5632
greece|airalo|Greece 5GB / 15 days|900|950
greece|holafly|Greece Unlimited / 30 days (converted)|5829|5830
germany|holafly|Germany Unlimited / 30 days (converted)|5829|5830
germany|saily|Germany 5GB / 30 days (converted)|837|838
ireland|holafly|Ireland Unlimited / 30 days (converted)|5631|5632
netherlands|airalo|Netherlands Unlimited / 5 days|1450|1500
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5631|5632
belgium|holafly|Belgium Unlimited / 30 days (converted)|5631|5632
austria|holafly|Austria Unlimited / 30 days (converted)|5829|5830
switzerland|airalo|Switzerland Unlimited / 5 days|1400|1450
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5829|5830
poland|airalo|Poland Unlimited / 5 days|1450|1500
poland|holafly|Poland Unlimited / 30 days (converted)|5631|5632
croatia|holafly|Croatia Unlimited / 30 days (converted)|5829|5830
cyprus|airalo|Cyprus Unlimited / 5 days|1450|1500
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5631|5632
malta|airalo|Malta Unlimited / 5 days|1450|1500
malta|holafly|Malta Unlimited / 30 days (converted)|5829|5830
turkey|airalo|Turkey Unlimited / 5 days|1450|1500
turkey|holafly|Turkey Unlimited / 30 days (converted)|5631|5632
usa|airalo|United States Unlimited / 5 days|1450|1500
usa|holafly|United States Unlimited / 30 days (converted)|5631|5632
canada|holafly|Canada Unlimited / 30 days (converted)|7307|7309
mexico|holafly|Mexico Unlimited / 30 days (converted)|5067|5068
australia|airalo|Australia Unlimited / 5 days|1450|1500
australia|holafly|Australia Unlimited / 30 days (converted)|5829|5830
new-zealand|airalo|New Zealand Unlimited / 5 days|1450|1500
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5829|5830
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|3848|3849
thailand|holafly|Thailand Unlimited / 30 days (converted)|5631|5632
japan|holafly|Japan Unlimited / 30 days (converted)|5631|5632
japan|saily|Japan 5GB / 30 days (converted)|837|838
china|holafly|China Unlimited / 30 days (converted)|5829|5830
china|saily|China 5GB / 30 days (converted)|1218|1219
india|airalo|India Unlimited / 5 days|2450|2500
india|holafly|India Unlimited / 30 days (converted)|8526|8528
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8526|8528
egypt|holafly|Egypt Unlimited / 30 days (converted)|7307|7309
morocco|airalo|Morocco Unlimited / 5 days|1800|1850
morocco|holafly|Morocco Unlimited / 30 days (converted)|6621|6623
morocco|saily|Morocco 5GB / 30 days (converted)|1675|1676
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8678|8680
norway|airalo|Norway Unlimited / 5 days|1450|1500
norway|holafly|Norway Unlimited / 30 days (converted)|5631|5632
iceland|airalo|Iceland 5GB / 15 days|900|950
iceland|holafly|Iceland Unlimited / 30 days (converted)|5829|5830
sweden|holafly|Sweden Unlimited / 30 days (converted)|5631|5632
denmark|airalo|Denmark Unlimited / 5 days|1450|1500
denmark|holafly|Denmark Unlimited / 30 days (converted)|5631|5632
czechia|airalo|Czech Republic Unlimited / 5 days|1450|1500
czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5829|5830
hungary|airalo|Hungary Unlimited / 5 days|1450|1500
hungary|holafly|Hungary Unlimited / 30 days (converted)|5829|5830
romania|airalo|Romania Unlimited / 5 days|1450|1500
romania|holafly|Romania Unlimited / 30 days (converted)|5829|5830
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5829|5830
albania|holafly|Albania Unlimited / 30 days (converted)|9593|9595
montenegro|airalo|Montenegro Unlimited / 5 days|2150|2200
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|8114|8116
```

**Baggage (baggage.json 1.0.1 -> 1.0.2).** Read in the in-app browser (JS-rendered pages).
- **Ryanair: CHANGED, verifiedAt -> 2026-11-29.** https://www.ryanair.com/gb/en/useful-info/help-centre/fees — the rendered table has two columns, "At the Time of Booking" and "Post Booking/ Airport" (this settles the 11-22 header question). Small Bag "Free"; Priority & 2 Cabin Bags "€/£12.49-€/£36" (post-booking €/£19.99-€/£45.50); 10kg Check-in Bag "€/£10.49 - €/£44.99" (post-booking €/£24.00-€/£75; airport bag drop €/£35.99); 20kg "€/£21.49 - €/£59.99" (post-booking €/£39.99-€/£75; airport bag drop €/£59.99); 23kg "€/£ 28.99 - €/£ 80.99" (post-booking €/£54-€/£80.99); Excess "€/£13" per kilo. Stored ranges now use the at-booking column; notes carry the post-booking/airport figures.
- **Virgin Atlantic: re-verified unchanged, verifiedAt -> 2026-11-29.** The fees page now lives at https://www.virginatlantic.com/experience/upgrades-and-extras/optional-service-and-travel-fees (old flywith URL redirects; sourceUrl updated, watchlist regenerated). Its "Additional baggage" table: Bag 1 "80 GBP" Economy Light, Included Classic/Delight/Premium/Upper; Bag 2 "80 GBP" Light and Classic/Delight, Included Premium/Upper; Overweight "65 GBP"; Oversized "200 GBP". Hand baggage from the help article "What is my hand baggage allowance?" (dated July 30, 2026): "Hand baggage is included as part of all our tickets", 23 × 36 × 56cm on every cabin.
- **easyJet: not re-stamped.** The fees page now says large cabin bag and hold bag "Fees vary with demand, route, flight date and time of booking", "£60 - at the boarding gate" / "£60 - at bag drop desk", excess "£12" per kilo. The "from £5.99 / £6.99" floors are no longer published anywhere, so the stored minPence values can't be confirmed (structure decision for Mike).
- **British Airways: not re-stamped.** baggage-essentials is calculator-driven; the £65 overweight fee is still not on a static page.
- **Not retried (waiting on Mike's structure decisions from 11-22):** Vueling, Norwegian, Lufthansa, Emirates.
- `hashes.json`: fresh watchdog-normaliser hashes for the 40 Airalo pages, Ryanair and the new Virgin URL (old Virgin key renamed). BA and Emirates stay `pendingSince`.

**Standing targets (read-only; both re-stamped 2026-11-20 in this cycle, so not re-stamped).**
- London City drop-off (jina, browser engine): "0 - 5 minutes | £8.00", "£1 per minute thereafter", "Maximum stay 10 minutes", £100.00 enforcement charge reduced to £60.00 within 14 days. Matches.
- Newcastle Long Stay: £50.00 / £80.00 / £120.00 / £160.00 up to 24h / 2 / 3 / 4 days, then £40.00 per day. Matches.

**parking:teesside (ParkMath, 53 days).** https://www.teessideinternational.com/teesside-airport-parking/ re-read by curl: still only the drop-off tariff (0-10 min £2.50, 10-60 min £5.00, £7/hour thereafter) and the "2 hours free with £5 spend" offer. No turn-up or pre-bookable parking table. Value kept, not re-stamped.

## 2026-12-06 freshness sweep (RoamMath + standing targets, rolling PR cycle from 2026-12-04)

Weekly scheduled sweep on `freshness/rolling-2026-12-04`, judged on this branch. ParkMath: only `parking:teesside` is past 46 days (60 days today, still unverifiable). This run covered the eSIM re-quote (rule b), the stale and pending baggage records, and the standing targets.

**eSIM (esim.json 1.0.5 -> 1.0.6).** All 40 countries re-quoted with the same bundle definitions. snapshotDate is 2026-12-06 on every remaining bundle. verifiedAt is 2026-12-06 on 39 records; France stays at 2026-11-29 (see below).
- **Airalo:** direct UK-egress `curl` (ipinfo = GB), parsed from `__NUXT_DATA__`, matched on `day` + `is_unlimited`/`data`. 39/40 matched: every matched price has `currency.code: "GBP"`, and every matched package has `promotions: []`. Austria 5GB/30d still tracks "Servus Austria" (£6.50 vs £9.00 "Servus Austria+"). South Africa 5GB/30d still tracks the plain tier (£10.00 vs £11.00). **3 changed:** Japan Unlimited/5d £13.50 -> £12.00 (package `moshi-moshi-5days-unlimited`, list price, no promotion or strike-through field), Tunisia Unlimited/5d £22.00 -> £22.50, Albania Unlimited/5d £20.00 -> £20.50.
- **Airalo France: bundle removed.** The France page (fetched twice) no longer sells a 5GB/30-day tier. Its 30-day tiers are now 10GB £13.00, 20GB £17.50 and Unlimited £43.50, and 5GB exists only as a 7-day tier (£7.50). The stored "France 5GB / 30 days" £9.00 bundle was dropped (rule 3: the source no longer offers it). The schema and coverage test allow a record without an Airalo bundle. Which replacement tier to add is a bundle-definition decision for Mike (NEEDS-HUMAN). France's record `verifiedAt` stays 2026-11-29.
- **Holafly:** `esim.holafly.com/esim-<country>/` (czechia = `esim-czech-republic`, uae = `esim-dubai`), USD read from the server-rendered `pdp-table` row. 40/40 read, and **every USD list price is unchanged** since 2026-11-29.
- **Saily:** r.jina.ai with `X-Engine: browser` (UAE needed a second attempt past a Cloudflare challenge). 15/15 read, 5 GB / 30 days, and **every USD list price is unchanged**. South Africa (US$12.99) and Morocco (US$21.99) still show a temporary "Save 20%" price (US$10.39 / US$17.59). The dataset keeps the list price.
- **FX:** 1 USD = **£0.77227** (Frankfurter/ECB reference rate dated 2026-12-04, the latest before this Sunday run; previous £0.76211, +1.3%). Every Holafly and Saily value moves on FX alone, rounded to the nearest penny.
- Changes (country|provider|bundle|old pence|new pence):
```
spain|holafly|Spain Unlimited / 30 days (converted)|5068|5136
spain|saily|Spain 5GB / 30 days (converted)|761|771
france|airalo|France 5GB / 30 days|900|REMOVED
france|holafly|France Unlimited / 30 days (converted)|5632|5707
france|saily|France 5GB / 30 days (converted)|838|849
italy|holafly|Italy Unlimited / 30 days (converted)|4916|4981
portugal|holafly|Portugal Unlimited / 30 days (converted)|5632|5707
portugal|saily|Portugal 5GB / 30 days (converted)|761|771
greece|holafly|Greece Unlimited / 30 days (converted)|5830|5908
greece|saily|Greece 5GB / 30 days (converted)|1066|1080
germany|holafly|Germany Unlimited / 30 days (converted)|5830|5908
germany|saily|Germany 5GB / 30 days (converted)|838|849
ireland|holafly|Ireland Unlimited / 30 days (converted)|5632|5707
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5632|5707
netherlands|saily|Netherlands 5GB / 30 days (converted)|761|771
belgium|holafly|Belgium Unlimited / 30 days (converted)|5632|5707
austria|holafly|Austria Unlimited / 30 days (converted)|5830|5908
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5830|5908
poland|holafly|Poland Unlimited / 30 days (converted)|5632|5707
croatia|holafly|Croatia Unlimited / 30 days (converted)|5830|5908
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5632|5707
malta|holafly|Malta Unlimited / 30 days (converted)|5830|5908
turkey|holafly|Turkey Unlimited / 30 days (converted)|5632|5707
usa|holafly|United States Unlimited / 30 days (converted)|5632|5707
canada|holafly|Canada Unlimited / 30 days (converted)|7309|7406
mexico|holafly|Mexico Unlimited / 30 days (converted)|5068|5136
australia|holafly|Australia Unlimited / 30 days (converted)|5830|5908
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5830|5908
new-zealand|saily|New Zealand 5GB / 30 days (converted)|1066|1080
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|3849|3900
uae|saily|United Arab Emirates 5GB / 30 days (converted)|914|926
thailand|holafly|Thailand Unlimited / 30 days (converted)|5632|5707
japan|airalo|Japan Unlimited / 5 days|1350|1200
japan|holafly|Japan Unlimited / 30 days (converted)|5632|5707
japan|saily|Japan 5GB / 30 days (converted)|838|849
china|holafly|China Unlimited / 30 days (converted)|5830|5908
china|saily|China 5GB / 30 days (converted)|1219|1235
india|holafly|India Unlimited / 30 days (converted)|8528|8642
india|saily|India 5GB / 30 days (converted)|1066|1080
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8528|8642
south-africa|saily|South Africa 5GB / 30 days (converted)|990|1003
egypt|holafly|Egypt Unlimited / 30 days (converted)|7309|7406
morocco|holafly|Morocco Unlimited / 30 days (converted)|6623|6711
morocco|saily|Morocco 5GB / 30 days (converted)|1676|1698
tunisia|airalo|Tunisia Unlimited / 5 days|2200|2250
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8680|8796
tunisia|saily|Tunisia 5GB / 30 days (converted)|914|926
norway|holafly|Norway Unlimited / 30 days (converted)|5632|5707
iceland|holafly|Iceland Unlimited / 30 days (converted)|5830|5908
iceland|saily|Iceland 5GB / 30 days (converted)|914|926
sweden|holafly|Sweden Unlimited / 30 days (converted)|5632|5707
denmark|holafly|Denmark Unlimited / 30 days (converted)|5632|5707
czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5830|5908
hungary|holafly|Hungary Unlimited / 30 days (converted)|5830|5908
romania|holafly|Romania Unlimited / 30 days (converted)|5830|5908
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5830|5908
albania|airalo|Albania Unlimited / 5 days|2000|2050
albania|holafly|Albania Unlimited / 30 days (converted)|9595|9723
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|8116|8225
```

**Baggage (baggage.json untouched).**
- **easyJet: not re-stamped.** jina browser read of the fees page: large cabin bag and hold bag "Fees vary with demand, route, flight date and time of booking", £60 at the boarding gate / bag drop desk, excess £12 per kilo. The stored "from £5.99 / £6.99" floors are still unpublished (the same structure decision as 11-22 and 11-29).
- **British Airways: not re-stamped.** baggage-essentials is calculator-driven, and the £65 overweight fee is still not on a static page. Stays `pendingSince`.
- **Not retried (still waiting on Mike's 11-22 structure decisions):** Vueling, Norwegian, Lufthansa, Emirates (Emirates stays `pendingSince`).

**Standing targets (read-only; re-stamped 2026-11-20 in the previous cycle, still inside 46 days, so not re-stamped).**
- London City drop-off (jina, browser engine): "0 - 5 minutes | £8.00", "£1 per minute thereafter", "Maximum stay 10 minutes". Matches.
- Newcastle Long Stay (jina; direct curl 403): £50.00 / £80.00 / £120.00 / £160.00 up to 24h / 2 / 3 / 4 days, then £40.00 per day. Matches.

**parking:teesside (ParkMath, 60 days).** https://www.teessideinternational.com/teesside-airport-parking/ re-read by curl: still only the drop-off tariff (0-10 min £2.50, 10-60 min £5.00, £7/hour thereafter) and the "2 hours free with £5 spend" offer. Value kept, not re-stamped.

`hashes.json`: fresh watchdog-normaliser hashes (`contentFingerprint`) for the 40 Airalo pages. BA and Emirates stay `pendingSince`.

## 2026-12-13 freshness sweep (RoamMath + standing targets, rolling PR cycle from 2026-12-04)

Weekly scheduled sweep on `freshness/rolling-2026-12-04`, judged on this branch. ParkMath: only `parking:teesside` is past 46 days (67 days today, still unverifiable). This run covered the eSIM re-quote (rule b), the stale and pending baggage records, and the standing targets.

**eSIM (esim.json 1.0.6 -> 1.0.7).** All 40 countries re-quoted with the same bundle definitions; 94/94 bundles read. snapshotDate is 2026-12-13 on every bundle. verifiedAt is 2026-12-13 on 39 records; France stays at 2026-11-29 (still no Airalo bundle, see below).
- **Airalo:** direct UK-egress `curl` (ipinfo = GB), parsed from `__NUXT_DATA__`, matched on `day` + `is_unlimited`/`data`. 40/40 pages read (21 needed slow sequential retries past Cloudflare "Just a moment" challenges; all retried pages served the real payload). Every matched price has `currency.code: "GBP"` and every matched package has `promotions: []`; each changed bundle matched exactly one package (slug below). The payload's translation dictionary contains a "25% off all packages ... Black Friday with code {code}" template string; it is a checkout-code offer, no populated offer/end-date object exists in the payload, and prices moved in both directions (none by 25%), so the listed prices are taken as list prices. Austria 5GB/30d still tracks "Servus Austria" (£6.50 vs £9.00 "Servus Austria+").
- **Airalo South Africa 5GB/30d: product swap.** The plain data-only `cellsa-30days-5gb` (£10.00) is withdrawn (confirmed on a second fetch). The only 5GB/30-day package is now `cellsa-plus-30days-5gb` "5 GB - 50 Mins - 30 days" at £11.00, recorded as the cheapest Airalo 5GB/30d package. Flagged NEEDS-HUMAN.
- **Airalo France:** still no 5GB/30-day tier (30-day tiers: 10GB £13.00, 20GB £17.50, 50GB £28.00, Unlimited £44.00; 5GB only as 7d £7.50 / 15d £8.00). No Airalo bundle added; still NEEDS-HUMAN.
- **Holafly:** `esim.holafly.com/esim-<country>/` (czechia = `esim-czech-republic`, uae = `esim-dubai`), USD read from the server-rendered `pdp-table`. 40/40 read. **Two real USD list-price changes:** Canada Unlimited/30d US$95.90 -> US$96.90; UAE Unlimited/15d US$50.50 -> US$55.90. All other USD prices unchanged.
- **Saily:** r.jina.ai with `X-Engine: browser` (Greece and Germany needed a second attempt). 15/15 read, 5 GB / 30 days, every USD list price unchanged. South Africa (US$12.99) and Morocco (US$21.99) still show a temporary "Save 20%" price; the dataset keeps the list price.
- **FX:** 1 USD = **£0.77177** (Frankfurter/ECB reference rate dated 2026-12-11, the latest before this Sunday run; previous £0.77227, -0.06%). Holafly and Saily values re-converted, rounded to the nearest penny.
- Changes (country|provider|bundle|old pence|new pence|matched package / USD):
```
spain|holafly|Spain Unlimited / 30 days (converted)|5136|5132|US$66.5
france|holafly|France Unlimited / 30 days (converted)|5707|5703|US$73.9
france|saily|France 5GB / 30 days (converted)|849|848|US$10.99
italy|airalo|Italy Unlimited / 5 days|1350|1200|mamma-mia-in-5days-UNL (Mamma Mia)
italy|holafly|Italy Unlimited / 30 days (converted)|4981|4978|US$64.5
portugal|airalo|Portugal Unlimited / 5 days|1500|1550|fofo-mobil-in-5days-unlimited (Fofo Mobil)
portugal|holafly|Portugal Unlimited / 30 days (converted)|5707|5703|US$73.9
greece|airalo|Greece 5GB / 15 days|950|800|meraki-mobile-in-15days-5gb (Meraki Mobile)
greece|holafly|Greece Unlimited / 30 days (converted)|5908|5904|US$76.5
germany|airalo|Germany 5GB / 15 days|850|800|hallo-mobil-15days-5gb (Hallo! Mobil)
germany|holafly|Germany Unlimited / 30 days (converted)|5908|5904|US$76.5
germany|saily|Germany 5GB / 30 days (converted)|849|848|US$10.99
ireland|airalo|Ireland Unlimited / 5 days|1500|1550|failte-in-5days-unlimited (Fáilte)
ireland|holafly|Ireland Unlimited / 30 days (converted)|5707|5703|US$73.9
netherlands|airalo|Netherlands Unlimited / 5 days|1500|1200|he-he-in-5days-unlimited (Hé Hé)
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5707|5703|US$73.9
belgium|holafly|Belgium Unlimited / 30 days (converted)|5707|5703|US$73.9
austria|holafly|Austria Unlimited / 30 days (converted)|5908|5904|US$76.5
switzerland|airalo|Switzerland Unlimited / 5 days|1450|1200|pilatus-mobile-in-5days-unlimited (Pilatus Mobile)
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5908|5904|US$76.5
poland|holafly|Poland Unlimited / 30 days (converted)|5707|5703|US$73.9
croatia|holafly|Croatia Unlimited / 30 days (converted)|5908|5904|US$76.5
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5707|5703|US$73.9
malta|holafly|Malta Unlimited / 30 days (converted)|5908|5904|US$76.5
turkey|airalo|Turkey Unlimited / 5 days|1500|1200|merhaba-5days-unlimited-x (Merhaba)
turkey|holafly|Turkey Unlimited / 30 days (converted)|5707|5703|US$73.9
usa|airalo|United States Unlimited / 5 days|1500|1450|change-in-5days-UNL (Change)
usa|holafly|United States Unlimited / 30 days (converted)|5707|5703|US$73.9
canada|holafly|Canada Unlimited / 30 days (converted)|7406|7478|US$96.9
mexico|airalo|Mexico Unlimited / 5 days|1400|1350|chidon-fon-in-5days-unlimited (Chido)
mexico|holafly|Mexico Unlimited / 30 days (converted)|5136|5132|US$66.5
australia|airalo|Australia Unlimited / 5 days|1500|1200|yes-go-in-5days-unlimited (Yes! Go!)
australia|holafly|Australia Unlimited / 30 days (converted)|5908|5904|US$76.5
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5908|5904|US$76.5
uae|airalo|United Arab Emirates Unlimited / 5 days|1500|1550|burj-mobile-5days-unlimited (Burj Mobile)
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|3900|4314|US$55.9
uae|saily|United Arab Emirates 5GB / 30 days (converted)|926|925|US$11.99
thailand|holafly|Thailand Unlimited / 30 days (converted)|5707|5703|US$73.9
japan|holafly|Japan Unlimited / 30 days (converted)|5707|5703|US$73.9
japan|saily|Japan 5GB / 30 days (converted)|849|848|US$10.99
china|airalo|China Unlimited / 5 days|1500|1350|chinacom-5days-unlimited (Chinacom)
china|holafly|China Unlimited / 30 days (converted)|5908|5904|US$76.5
china|saily|China 5GB / 30 days (converted)|1235|1234|US$15.99
india|airalo|India Unlimited / 5 days|2500|1750|indicomm-in-5days-unlimited (Indicomm)
india|holafly|India Unlimited / 30 days (converted)|8642|8636|US$111.9
south-africa|airalo|South Africa 5GB / 30 days|1000|1100|cellsa-plus-30days-5gb (CellSA)
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8642|8636|US$111.9
egypt|airalo|Egypt Unlimited / 5 days|2250|2300|giza-mobile-5days-unlimited (Giza Mobile)
egypt|holafly|Egypt Unlimited / 30 days (converted)|7406|7401|US$95.9
morocco|airalo|Morocco Unlimited / 5 days|1850|1450|morocco-5days-unlimited (Morocco Unlimited)
morocco|holafly|Morocco Unlimited / 30 days (converted)|6711|6707|US$86.9
morocco|saily|Morocco 5GB / 30 days (converted)|1698|1697|US$21.99
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8796|8790|US$113.9
tunisia|saily|Tunisia 5GB / 30 days (converted)|926|925|US$11.99
norway|holafly|Norway Unlimited / 30 days (converted)|5707|5703|US$73.9
iceland|holafly|Iceland Unlimited / 30 days (converted)|5908|5904|US$76.5
iceland|saily|Iceland 5GB / 30 days (converted)|926|925|US$11.99
sweden|holafly|Sweden Unlimited / 30 days (converted)|5707|5703|US$73.9
denmark|holafly|Denmark Unlimited / 30 days (converted)|5707|5703|US$73.9
czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5908|5904|US$76.5
hungary|holafly|Hungary Unlimited / 30 days (converted)|5908|5904|US$76.5
romania|holafly|Romania Unlimited / 30 days (converted)|5908|5904|US$76.5
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5908|5904|US$76.5
albania|holafly|Albania Unlimited / 30 days (converted)|9723|9717|US$125.9
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|8225|8219|US$106.5
```

**Baggage (baggage.json untouched).**
- **easyJet: not re-stamped.** jina browser read of the fees page: large cabin bag and hold bag still "Fees vary with demand, route, flight date and time of booking"; the stored "from £5.99 / £6.99" floors remain unpublished (structure decision open since 11-22).
- **British Airways:** not re-read this run (calculator-driven page, the £65 overweight fee has not been on a static page for four sweeps). Stays `pendingSince`.
- **Not retried (still waiting on Mike's 11-22 structure decisions):** Vueling, Norwegian, Lufthansa, Emirates (Emirates stays `pendingSince`).

**Standing targets (read-only; re-stamped 2026-11-20, still inside 46 days, so not re-stamped).**
- London City drop-off (jina, browser engine): "0 - 5 minutes | £8.00", "£1 per minute thereafter", "Maximum stay 10 minutes". Matches.
- Newcastle Long Stay (jina): £50.00 / £80.00 / £120.00 / £160.00 up to 24h / 2 / 3 / 4 days, then £40.00 per day. Matches.

**parking:teesside (ParkMath, 67 days).** https://www.teessideinternational.com/teesside-airport-parking/ re-read by curl: still only the drop-off tariff (0-10 min £2.50, 10-60 min £5.00, £7/hour thereafter) and the "2 hours free with £5 spend" offer. Value kept, not re-stamped.

`hashes.json`: fresh watchdog-normaliser hashes (`contentFingerprint`) for the 40 Airalo pages. BA and Emirates stay `pendingSince`.

## 2026-12-20 sweep: baggage records due (verifiedAt 2026-06-10, 193 days)

No value changed and no `verifiedAt` was bumped. Pages read via r.jina.ai on 2026-12-20.

- easyJet: £60 gate/bag-drop fee, £12/kg excess and free small cabin bag **confirmed**. The page no longer publishes the online "from £5.99 / £6.99" figures ("fees vary with demand"), so the record's minimums can't be re-verified. Kept, not re-stamped.
- British Airways: hand baggage included confirmed; the £65 overweight figure is not on the fetched page. Not re-stamped.
- Vueling: 15kg checked 10-95 EUR and 12 EUR/kg excess match; tiers for 20/25/30kg and the cabin-bag lines have changed, the oversized-cabin line is gone, and the stored FX rate is from 08 Jun. Not re-stamped (needs a rewrite plus a current rate).
- Norwegian: 403 on every rung tried (r.jina.ai plain). Not verified.
- Emirates: Economy Saver 25kg and 7kg cabin allowance confirmed; extra baggage remains Manage Booking only. Allowance text only, so not re-stamped.
- Lufthansa: landing page only; no figures. Not verified.

## 2026-12-27 freshness sweep (RoamMath + standing targets, rolling PR cycle from 2026-12-04)

Weekly scheduled sweep, judged on `freshness/rolling-2026-12-04` after merging `origin/main` (5224964).

**eSIM (esim.json 1.0.7 -> 1.0.8).** All 40 countries re-quoted, 94/94 bundles read, same bundle definitions. snapshotDate is 2026-12-27 on every bundle. verifiedAt is 2026-12-27 on 39 records; France stays at 2026-11-29 (still no Airalo 5GB/30-day tier).
- **Airalo:** direct UK-egress `curl` (ipinfo = GB), parsed from `__NUXT_DATA__`, 40/40 pages. Every matched price has `currency.code: "GBP"` and `promotions: []`. 20 real changes, all rises of 50p except Greece and Germany 5GB/15 days (+£1).
- **Airalo France:** 5GB is sold only as 7 days £7.50 or 15 days £8.50; 30-day tiers are 10GB £13.00, 20GB £18.00, 50GB £28.50, Unlimited £44.50. No bundle added.
- **Holafly:** 40/40 read from the server-rendered `pdp-table`. Every USD list price is unchanged.
- **Saily:** 15/15 read, 5 GB / 30 days. Eight via r.jina.ai; Spain, France, Portugal, Netherlands, India, Morocco and Tunisia returned a Cloudflare page there, so they were read in the in-app browser with the site's currency set to USD. **Two real USD changes:** Morocco US$21.99 -> US$16.99 and South Africa US$12.99 -> US$11.99. Both cards now show one price, with no "Save 20%" label. The rest are unchanged.
- Observation: Saily shows UK visitors its own GBP prices (Spain 5GB £7.99, against £7.82 converted). The dataset still converts from USD, as with Holafly.
- **FX:** 1 USD = **£0.78278** (Frankfurter/ECB, 2026-12-24; previous £0.77177, +1.4%).
- Changes (country|provider|bundle|old pence|new pence|matched package / USD):
```
spain|airalo|Spain Unlimited / 5 days|1350|1400|guay-mobile-in-5days-UNL
spain|holafly|Spain Unlimited / 30 days (converted)|5132|5205|US$66.50
spain|saily|Spain 5GB / 30 days (converted)|771|782|US$9.99 (browser)
france|holafly|France Unlimited / 30 days (converted)|5703|5785|US$73.90
france|saily|France 5GB / 30 days (converted)|848|860|US$10.99 (browser)
italy|airalo|Italy Unlimited / 5 days|1200|1250|mamma-mia-in-5days-UNL
italy|holafly|Italy Unlimited / 30 days (converted)|4978|5049|US$64.50
portugal|holafly|Portugal Unlimited / 30 days (converted)|5703|5785|US$73.90
portugal|saily|Portugal 5GB / 30 days (converted)|771|782|US$9.99 (browser)
greece|airalo|Greece 5GB / 15 days|800|900|meraki-mobile-in-15days-5gb
greece|holafly|Greece Unlimited / 30 days (converted)|5904|5988|US$76.50
greece|saily|Greece 5GB / 30 days (converted)|1080|1095|US$13.99
germany|airalo|Germany 5GB / 15 days|800|900|hallo-mobil-15days-5gb
germany|holafly|Germany Unlimited / 30 days (converted)|5904|5988|US$76.50
germany|saily|Germany 5GB / 30 days (converted)|848|860|US$10.99
ireland|holafly|Ireland Unlimited / 30 days (converted)|5703|5785|US$73.90
netherlands|airalo|Netherlands Unlimited / 5 days|1200|1250|he-he-in-5days-unlimited
netherlands|holafly|Netherlands Unlimited / 30 days (converted)|5703|5785|US$73.90
netherlands|saily|Netherlands 5GB / 30 days (converted)|771|782|US$9.99 (browser)
belgium|airalo|Belgium Unlimited / 5 days|1200|1250|belganet-5days-unlimited
belgium|holafly|Belgium Unlimited / 30 days (converted)|5703|5785|US$73.90
austria|holafly|Austria Unlimited / 30 days (converted)|5904|5988|US$76.50
switzerland|airalo|Switzerland Unlimited / 5 days|1200|1250|pilatus-mobile-in-5days-unlimited
switzerland|holafly|Switzerland Unlimited / 30 days (converted)|5904|5988|US$76.50
poland|holafly|Poland Unlimited / 30 days (converted)|5703|5785|US$73.90
croatia|airalo|Croatia 5GB / 15 days|800|850|cronet-15days-5gb
croatia|holafly|Croatia Unlimited / 30 days (converted)|5904|5988|US$76.50
cyprus|holafly|Cyprus Unlimited / 30 days (converted)|5703|5785|US$73.90
malta|holafly|Malta Unlimited / 30 days (converted)|5904|5988|US$76.50
turkey|airalo|Turkey Unlimited / 5 days|1200|1250|merhaba-5days-unlimited-x
turkey|holafly|Turkey Unlimited / 30 days (converted)|5703|5785|US$73.90
usa|holafly|United States Unlimited / 30 days (converted)|5703|5785|US$73.90
canada|airalo|Canada Unlimited / 5 days|1850|1900|canada-mobile-5days-unlimited
canada|holafly|Canada Unlimited / 30 days (converted)|7478|7585|US$96.90
mexico|airalo|Mexico Unlimited / 5 days|1350|1400|chidon-fon-in-5days-unlimited
mexico|holafly|Mexico Unlimited / 30 days (converted)|5132|5205|US$66.50
australia|airalo|Australia Unlimited / 5 days|1200|1250|yes-go-in-5days-unlimited
australia|holafly|Australia Unlimited / 30 days (converted)|5904|5988|US$76.50
new-zealand|holafly|New Zealand Unlimited / 30 days (converted)|5904|5988|US$76.50
new-zealand|saily|New Zealand 5GB / 30 days (converted)|1080|1095|US$13.99
uae|holafly|United Arab Emirates Unlimited / 15 days (converted)|4314|4376|US$55.90
uae|saily|United Arab Emirates 5GB / 30 days (converted)|925|939|US$11.99
thailand|airalo|Thailand Unlimited / 5 days|1200|1250|maew-in-5days-UNL
thailand|holafly|Thailand Unlimited / 30 days (converted)|5703|5785|US$73.90
japan|airalo|Japan Unlimited / 5 days|1200|1250|moshi-moshi-5days-unlimited
japan|holafly|Japan Unlimited / 30 days (converted)|5703|5785|US$73.90
japan|saily|Japan 5GB / 30 days (converted)|848|860|US$10.99
china|airalo|China Unlimited / 5 days|1350|1400|chinacom-5days-unlimited
china|holafly|China Unlimited / 30 days (converted)|5904|5988|US$76.50
china|saily|China 5GB / 30 days (converted)|1234|1252|US$15.99
india|airalo|India Unlimited / 5 days|1750|1800|indicomm-in-5days-unlimited
india|holafly|India Unlimited / 30 days (converted)|8636|8759|US$111.90
india|saily|India 5GB / 30 days (converted)|1080|1095|US$13.99 (browser)
south-africa|holafly|South Africa Unlimited / 30 days (converted)|8636|8759|US$111.90
south-africa|saily|South Africa 5GB / 30 days (converted)|1003|939|US$11.99
egypt|holafly|Egypt Unlimited / 30 days (converted)|7401|7507|US$95.90
morocco|holafly|Morocco Unlimited / 30 days (converted)|6707|6802|US$86.90
morocco|saily|Morocco 5GB / 30 days (converted)|1697|1330|US$16.99 (browser)
tunisia|airalo|Tunisia Unlimited / 5 days|2250|2300|el-jem-comm-in-5days-unlimited
tunisia|holafly|Tunisia Unlimited / 30 days (converted)|8790|8916|US$113.90
tunisia|saily|Tunisia 5GB / 30 days (converted)|925|939|US$11.99 (browser)
norway|holafly|Norway Unlimited / 30 days (converted)|5703|5785|US$73.90
iceland|holafly|Iceland Unlimited / 30 days (converted)|5904|5988|US$76.50
iceland|saily|Iceland 5GB / 30 days (converted)|925|939|US$11.99
sweden|airalo|Sweden Unlimited / 5 days|1550|1600|van-in-5days-unlimited
sweden|holafly|Sweden Unlimited / 30 days (converted)|5703|5785|US$73.90
denmark|holafly|Denmark Unlimited / 30 days (converted)|5703|5785|US$73.90
czechia|holafly|Czech Republic Unlimited / 30 days (converted)|5904|5988|US$76.50
hungary|holafly|Hungary Unlimited / 30 days (converted)|5904|5988|US$76.50
romania|holafly|Romania Unlimited / 30 days (converted)|5904|5988|US$76.50
bulgaria|holafly|Bulgaria Unlimited / 30 days (converted)|5904|5988|US$76.50
albania|airalo|Albania Unlimited / 5 days|2050|2100|hej-telecom-in-5days-unlimited
albania|holafly|Albania Unlimited / 30 days (converted)|9717|9855|US$125.90
montenegro|airalo|Montenegro Unlimited / 5 days|2200|2250|jezero-in-5days-unlimited
montenegro|holafly|Montenegro Unlimited / 30 days (converted)|8219|8337|US$106.50
```

**Baggage (baggage.json 1.0.2 -> 1.0.3).** The six records dated 2026-06-10 were all read today and re-stamped. The in-app browser reached pages that blocked earlier sweeps.
- **easyJet** (jina browser, fees-charges page): small bag free; large cabin bag "£60 - at the boarding gate"; hold bag "£60 - at bag drop desk"; excess £12/kg. The online column says "Fees vary with demand, route, flight date and time of booking", so the unpublished £5.99 / £6.99 minimums are now null.
- **British Airways** (in-app browser, baggage-essentials, collapsed FAQ "What should I do if my bag weighs over 23kg?"): "We charge 65 GBP / 75 EUR / 100 USD / 100 CAD per overweight bag and one-way journey". £65 confirmed. First checked bag maxPence 0 -> null, because Basic fares have no checked bag and a 0/0 row renders as "free with every fare".
- **Vueling** (in-app browser, supplementary-service-rates, currency GBP): the page now gives GBP figures, recorded as published with no conversion. One row per checked weight; the EUR 60-140 oversized-cabin row no longer exists and is replaced by the overhead cabin bag row (£8.79-£51.86 online). Excess £10.55/kg.
- **Norwegian** (in-app browser): sourceUrl moved from the `/en/` page (now EUR) to the UK page, which publishes GBP. International: overhead cabin bag £13.90-£29.90, first checked bag £17.90-£43.90, second £28.90-£44.90, excess £12/kg. The under-seat bag for every ticket type was confirmed on https://www.norwegian.com/uk/travel-info/baggage/hand-baggage/.
- **Emirates** (jina browser): checked allowance Special 20kg / Saver 25kg / Flex 30kg / Flex Plus 35kg, so "Saver+" was wrong. The cabin rules and the cabin FAQ give Economy one 7kg piece, with no separate personal item, so "+ personal item" was removed. Extra baggage is still only priced in Manage Booking.
- **Lufthansa** (in-app browser): sourceUrl moved to the excess-baggage page https://www.lufthansa.com/gb/en/uebergepaeck. Within Europe: first bag on Basic/Light EUR 35-50 online, EUR 65 at check-in; overweight EUR 50; additional bag EUR 65-80 online, EUR 90 at check-in. Converted at 1 EUR = **£0.83718** (Frankfurter/ECB, 2026-12-24). Economy Basic on short and medium-haul has no 8kg carry-on (https://www.lufthansa.com/gb/en/carry-on-baggage and https://www.lufthansa.com/gb/en/prepare-for-your-trip/baggage/free-baggage), so "included on all fares" was wrong. The fare is now called Economy Comfort, not Classic.

**hashes.json / watchlist.json.** Fresh hashes for the 40 Airalo pages, easyJet, BA, Vueling and Emirates; `pendingSince` is cleared on BA and Emirates. No hash stored for the new Lufthansa and Norwegian URLs: the watchdog's own fetcher gets a block page on Lufthansa and no price content on Norwegian. Watchlist regenerated.
