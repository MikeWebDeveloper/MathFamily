# Parking Tariff Research Notes — 2026-06 (Batch 1)

Dataset: `packages/data/datasets/parkmath/parking-tariffs.json` (version 1.0.0 as of batch 2).
Batch 1 airports: Heathrow (LHR), Gatwick (LGW), Manchester (MAN), Stansted (STN), Luton (LTN).
All figures verified/read on 2026-06-10.

## Regime / methodology

- **Gate products** (`productType: "gate"`) use each airport's OFFICIAL published drive-up / on-the-day
  / "turn up and park" / "roll-up" multi-day tariff. Where only a per-24h rate is published, the
  3/7/14-day totals are arithmetic on the OFFICIAL per-day rate (stated in each product's `notes`).
  This is computation on an official rate, not invention. Prices are stored as integer pence.
- **Prebook products** (`productType: "prebook"`) use ONLY the airport's own officially published
  pre-book "from £X" prices. Aggregators were not used. `snapshotDate` = 2026-06-10 for anything
  read today. Live booking-widget quotes (Heathrow, Gatwick, Luton) are JS-driven and could not be
  obtained headlessly within budget; per the research rules the prebook product is OMITTED for those
  airports with a note, and the official gate tariff carries the 3/7/14-day coverage.
- Each record has at least one product covering days 3, 7 AND 14 (always the gate product).
- Transport ladder used: site-scoped WebSearch -> WebFetch -> `r.jina.ai` curl fallback. Wayback/PDF
  not needed.

## Heathrow (LHR)

- Product: Park & Ride (formerly Long Stay) — drive-up gate tariff.
- Official tariff: £46.80 first 24h, £37.40 each subsequent 24h.
- Computed: 3d £121.60 / 7d £271.20 / 14d £533.00.
- URL: https://www.heathrow.com/transport-and-directions/heathrow-parking/heathrow-park-and-ride
- Transport: WebFetch (page rendered cleanly).
- Prebook: OMITTED. No static published "from" weekly price; price sits behind a live booking widget.
  Gaps/flags: prebook to be added in a later batch via a live quote.

## Gatwick (LGW)

- Product: Long Stay — roll-up (drive-up) gate tariff.
- Official tariff: £38 first 24h (2-24h band), £32 each subsequent 24h. (0-2h free.)
- Computed: 3d £102.00 / 7d £230.00 / 14d £454.00.
- URL: https://www.gatwickairport.com/parking/roll-up-car-park-prices.html
- Transport: WebFetch (full roll-up tariff table extracted). Cross-checked Long Stay page via r.jina.ai.
- Prebook: OMITTED. No static published "from" weekly price; price sits behind a live booking widget
  (parking.gatwickairport.com). Gaps/flags: prebook to be added later via live quote.

## Manchester (MAN)

- Gate product: Turn Up & Park — T2 West Multi Storey (P3).
- Official tariff: £61.40 for up to 24h and for each 24h thereafter (flat).
- Computed: 3d £184.20 / 7d £429.80 / 14d £859.60.
- Prebook product: JetParks (pre-book only). Officially published "from £59.99 (8 days)".
  Stored as a single 8-day point (5999 pence), snapshotDate 2026-06-10.
- URLs: https://www.manchesterairport.co.uk/parking/turn-up-and-park/ (gate),
  https://www.manchesterairport.co.uk/parking/jetparks/ (prebook product).
- Transport: WebFetch failed with a TLS cert error; used r.jina.ai curl fallback for the gate tariff
  table. Prebook "from" price from site-scoped WebSearch on manchesterairport.co.uk.
- Gaps/flags: JetParks "from" figure is a single 8-day promotional point, not a 3/7/14 ladder; gate
  product provides full coverage. Replaced the previous PLACEHOLDER Manchester record (which had
  fabricated prices).

## Stansted (STN)

- Gate product: Mid Stay — Turn Up & Park (drive-up).
- Official tariff: Mid Stay £48 per 24h and each 24h thereafter (flat). (Short Stay drive-up £70/24h.)
- Computed: 3d £144.00 / 7d £336.00 / 14d £672.00.
- Prebook product: Long Stay (pre-book). Officially published "from £71.99" for an 8-day stay
  (sample dates Oct 2026). Stored as a single 8-day point (7199 pence), snapshotDate 2026-06-10.
- URLs: https://www.stanstedairport.com/parking/turn-up-and-park/ (gate),
  https://www.stanstedairport.com/parking/long-stay/ (prebook).
- Transport: WebFetch for both.
- Gaps/flags: prebook "from" is a single 8-day point; gate product provides 3/7/14 coverage.

## Luton (LTN)

- Product: Long Stay — on-the-day (drive-up) gate tariff.
- Official tariff: Long Stay £30.00 "each additional day, or part of a day". (Mid Stay on-the-day
  £35/day.)
- Computed (flat £30/day): 3d £90.00 / 7d £210.00 / 14d £420.00.
- URL: https://www.london-luton.co.uk/parking-prices
- Transport: WebFetch.
- Prebook: OMITTED. No static published "from" weekly price; behind a live booking widget.
- Gaps/flags: FLAG — Luton publishes a per-day "additional day, or part of a day" rate but no
  separately stated first-day rate, so the gate totals assume a flat £30/day. Re-confirm the first-day
  rate (and whether a higher day-1 charge applies) on a future pass.

---

# Batch 2 — 2026-06 (Edinburgh, Birmingham, Glasgow, Bristol, Newcastle)

Dataset bumped to **version 1.0.0**. Same regime/methodology as Batch 1 (see top of file).
All figures verified/read on 2026-06-10. Transport ladder used (per airport below):
site-scoped WebSearch -> WebFetch -> `r.jina.ai` reader proxy -> Wayback Machine -> official PDFs.
Three of the five MAG/AGS/Cloudflare-group sites blocked every automated transport; details per airport.

## Edinburgh (EDI)

- Product: Long Stay — drive-up (roll-up) gate tariff.
- Official tariff (Long Stay): 0-30 min free; 30 min-1h £14; 1-3h £22; **3-24h £60.00; thereafter
  £40.00 per day (or part)**.
- Computed: 3d £140.00 / 7d £300.00 / 14d £580.00 (3d=60+2x40; 7d=60+6x40; 14d=60+13x40).
- URLs: https://www.edinburghairport.com/edinburgh-airport-parking/long-stay-parking (gate),
  cross-checked against /drive-up-and-park (same first-24h £60 + £40/day figures).
- Transport: WebFetch rendered both pages cleanly (edinburghairport.com is NOT Cloudflare-blocked).
- Prebook: OMITTED. Multi-storey/Mid Stay are "pre-book only" and the Long Stay pre-book price sits
  behind a live JS booking widget; no static published weekly "from" price. Gate product carries the
  3/7/14-day coverage.

## Birmingham (BHX)

- Product: Car Park 7 — off-site Long Stay (turn-up) gate tariff. (Car Park 7 is BHX's off-site
  long-stay car park; the multi-storey Car Parks 1/2/3 turn-up is £64/24h + £64/day — far dearer.)
- Official tariff (Car Park 7): up to 90 min £2.50; 2h £9.50; 3h £19; 4h £28.50; **up to 24h £49.00;
  per day thereafter £42.00**.
- Computed: 3d £133.00 / 7d £301.00 / 14d £595.00 (3d=49+2x42; 7d=49+6x42; 14d=49+13x42).
- URL: https://www.birminghamairport.co.uk/parking/turn-up-prices/
- Transport: **birminghamairport.co.uk is Cloudflare-blocked** (the "Just a moment…" JS challenge) to
  WebFetch, the jina reader proxy, and curl with a browser UA, on every host tried (www, authoring,
  airport, corporate, prebook). Figures read from the **official turn-up-prices page captured in the
  Wayback Machine on 2025-09-06** (the most recent successful 200 snapshot; full static tariff table
  for every car park present). The corporate fees-and-charges page and prebook portal yielded no
  static long-stay tariff.
- Prebook: OMITTED. Pre-book sits behind the Rezcomm booking widget (prebook.birminghamairport.co.uk),
  JS-only, no static weekly "from" price. Gate product carries the 3/7/14-day coverage.
- **FLAG (re-confirm):** figures are from a 2025-09 official snapshot, not the live 2026 tariff.

## Bristol (BRS)

- Product: Silver Zone — long-stay gate price (drive-up). (Silver Zone is BRS's cheapest on-site
  long-stay car park, designed for 3+ day stays, with a shuttle bus to the terminal.)
- Official Silver Zone **gate (drive-up) prices**: **3 Days £100.00; 4 Days £135.00; 5 Days £170.00;
  each additional day (or part) thereafter £35.00.** (Marked "Subject to availability and
  authorisation from the Silver Zone team.")
- Computed: 3d £100.00 (published) / 7d £240.00 / 14d £485.00 (from the £100 3-day base + £35/day:
  7d=100+4x35; 14d=100+11x35). 5-day cross-check matches the published £170 (100+2x35).
- URL: https://www.bristolairport.co.uk/parking/parking-prices/
- Transport: **bristolairport.co.uk is HTTP-403 to WebFetch**; full prices page (Silver Zone,
  Multi-Storey, Short Stay, Mid Stay gate tables) read via the **`r.jina.ai` reader proxy**.
- Prebook: OMITTED. The page states pre-book "save on the turn-up gate price" but pre-book figures are
  date-dependent and live-quoted; no static weekly "from" price published alongside the gate table.
  Gate product carries the 3/7/14-day coverage.

## Glasgow (GLA)

- Gate product: Long Stay — turn-up (roll-up / drive-up).
- Official Long Stay **"TURN UP PRICES"** table (labelled "Book in advance and save up to 60% on
  turn-up prices for a duration greater than 24 hours"): up to 1h free; 2h £15; **1 day £50.00;
  2 days £65.00; 3 days £80.00; each additional day (or part) thereafter £15.00**.
- Computed: 3d £80.00 (published) / 7d £140.00 / 14d £285.00 (from the £80 3-day base + £15/day:
  7d=80+4x15; 14d=80+11x15). 2-day cross-check matches (£65 = 50+15).
- Prebook product: official "**1-week (7-day) Long Stay from £49.99**" pre-book 'from' price recorded
  as a single 7-day point (4999 pence, snapshotDate 2026-06-10).
- URL: https://www.glasgowairport.com/at-the-airport/airport-services/parking/long-stay/
- **Transport (key win):** glasgowairport.com is Cloudflare-blocked to WebFetch, the plain jina reader
  and curl, and every Wayback snapshot of the Long Stay page injects its prices via JavaScript (static
  HTML rows have **empty price cells**). The official turn-up table was finally obtained by rendering
  the official page through the **jina reader's headless-browser engine** (`curl https://r.jina.ai/<url>
  -H "X-Engine: browser" -H "X-Wait-For-Selector: table td"`), which executes the page JS. The
  £50/£65/£80/£15 figures it returned are the OFFICIAL rendered table (they happen to match
  third-party quotes, but the recorded source is the official page, not an aggregator).

## Newcastle (NCL)  — EXCLUDED from dataset (no official static prices obtainable)

- **Newcastle is NOT included in the parking dataset.** No static parking price of any kind is
  published on the official domain, so no record could be created that meets the dataset quality bar.
- **Why excluded:** newcastleairport.com is Cloudflare-blocked to WebFetch, the jina reader and curl
  (every host: www, content, booking, prebook, parking). Every Wayback snapshot of the Long Stay page
  (2024 → 2026) has empty/JS-injected price cells (no `£` text in the static HTML at all). The
  official Conditions-of-Use / Ancillary-Charges 2026 PDFs (read with poppler) list only **staff
  car-park** permit charges (3/6/9/12-month) and operational/aeronautical fees — no public gate
  tariff. The headless-browser render that cracked Glasgow (`X-Engine: browser`) was also tried on
  Newcastle's long-stay, car-parking-options, booking/car-park and FAQ pages — Newcastle's Cloudflare
  challenge defeats even the headless render (it still returns the "Performing security verification"
  interstitial).
- The aggregator-quoted "from £92.98 / 8 days" and "£13.75/day" could **NOT be confirmed on the
  official domain** (an official-scoped search for "92.98" returned nothing) and were therefore NOT
  used. Only an official verified figure may be added.
- URL: https://www.newcastleairport.com/car-parking/long-stay-parking/

**Re-add routes (both require an official dated quote):**
1. **Drive the official widget with a real browser** — open the Newcastle Long Stay booking page in a
   human browser session, enter specific inbound/outbound dates, and record the on-the-day gate price
   that the widget returns (with a screenshot as evidence). Call centre alternative: 0191 214 4341.
2. **Manual official quote** — request a written tariff sheet from Newcastle Airport directly (email
   or call), cite the official source and date, then enter the figures as a `gate` product with the
   correspondence archived under `docs/verification/`.

## Items for human re-confirmation

1. Heathrow / Gatwick / Luton prebook "from" weekly prices — require live booking-widget quotes (next batch).
2. Luton Long Stay first-day rate vs flat per-day assumption.
3. Manchester JetParks and Stansted Long Stay "from" figures are single promotional points tied to
   sample dates, not full ladders.
4. **Birmingham** Car Park 7 turn-up figures are from a 2025-09 official Wayback snapshot — re-confirm
   against the live 2026 tariff.
5. **Glasgow** — official turn-up gate table obtained via headless-browser render of the official page
   (1 day £50 / 2 days £65 / 3 days £80 / +£15 day). A live glance is worthwhile to confirm the
   headless render matches the live signage, but the figures are official, not aggregator.
6. **Newcastle** — no official static price of any kind exists (fully dynamic, Cloudflare-blocked even
   to a headless render). **Newcastle is excluded from the dataset entirely.** To add it back, obtain
   a live official quote via a real browser session or call 0191 214 4341 — see the Newcastle section
   above for the two re-add routes.

> **Transport note (batch 2):** static official-media files (PDFs) on Cloudflare-fronted airport
> domains (Glasgow) download fine via `curl` with a desktop browser User-Agent even when the HTML
> pages return the "Just a moment…" JS challenge; HTML pages on those domains do not. `poppler`
> (`pdftotext -layout`) was installed locally to read the downloaded tariff PDFs.

---

# Batch 3 — 2026-07-03 (Tranche 3: regional-first — prestwick, inverness, aberdeen,
# belfast-international, belfast-city, exeter)

Scope: Mike's regional-first priority list (2026-07-03 decision #6), to extend the tranche-2
calculator bridge + trip-length wedge to airports where his priority regions currently render
nothing (no parking record). Methodology unchanged from batches 1–2: official domain only, drive-up/
gate tariff by exact published duration, 3/7/14-day totals either published directly or computed by
extending the airport's own stated per-day/"thereafter" rate from the last published band — never
interpolated backward, never sourced from an aggregator. 4 of 6 added; 2 skipped fail-closed.

## Prestwick (PIK) — ADDED

- Official page: https://www.glasgowprestwick.com/parking/ (static HTML, no Cloudflare block, no
  render needed). Used **Car Park Two** ("Turn Up Prices", price as of 01 April 26): 1 Day £37.50,
  2 Days £44.50, 3 Days £66.50, 4 Days £75.50, 5 Days £85.50, 6 Days £94.50, 7 Days £103.50, 8 Days
  £112.00, then £8.00/day thereafter. 3d/7d stored directly; 14d = 8-day base (£112.00) + 6×£8.00 =
  £160.00.
- Car Park One (Premium) is pricier on the same sheet (3d £74/7d £120/8d £129, +£9/day) — not used.
  Car Park Three is pre-book only (min. 3-day stay), no published turn-up rate — not used.

## Aberdeen (ABZ) — ADDED

- Official page: https://www.aberdeenairport.com/transport-and-directions/aberdeen-airport-parking/long-stay-parking/.
  **FLAG (transport note):** the turn-up price table is client-rendered — absent from the raw HTTP
  response (only a "1-week Long Stay parking starts at £49.99" teaser is present statically). A
  real-browser render (Playwright navigate + `document.body.innerText`) surfaced the full table: up to
  24h £35.00, 2d £60, 3d £80, 4d £96, 5d £105, 6d £115, 7d £125, then £10.00/day (or part) thereafter.
  3d/7d stored directly; 14d = 7-day base (£125) + 7×£10 = £195.
- Also added the £49.99 pre-book "from" snapshot as a second (`prebook`) product at day 7,
  snapshotDate 2026-07-03 — it beats the gate price by £75.01, consistent with the page's own "book
  in advance and save up to 60%" framing.
- **Process note:** WebFetch's AI-summarized first pass reported this same table from a raw
  (non-JS) fetch that, when independently re-scraped as raw markdown, did NOT contain it — i.e. the
  first-pass summary could not be trusted on its own and was only used once a real browser render
  independently reproduced the identical figures. Treat any single AI-summarized fetch as a lead, not
  a source, on JS-heavy booking sites.

## Belfast International (BFS) — ADDED

- Official page: https://www.belfastairport.com/parking/long-stay-car-park (canonical; the
  `/car-parking/long-stay-car-park` alias 403'd to a plain fetch but the canonical path did not).
  "Long Stay Pricing" gate-rate table: One Day £30.00, Two Days £45.00, Three Days £55.00, then
  +£10.00/day thereafter. 3d stored directly; 7d = £55 + 4×£10 = £95; 14d = £55 + 11×£10 = £165.

## Exeter (EXT) — ADDED

- Official page: https://exeter-airport.co.uk/car-parking/ → "Car Park Tariff (not booked)" table.
  Used **Car Park P2**: 0-15/15-30/30-60 min £15.00, 1-4h £20.00, 4-12h £30.00, 12-24h £40.00, each
  additional 24h £40.00 — cross-confirmed against the page's independent "Car Park Overstay Tariff"
  list ("Car Park P2 – £40 per day or part thereof"). 1-day base £40; 3d=£120, 7d=£280, 14d=£560.
- **FLAG:** the page's main tariff table (raw HTML) renders with a column/label shift that, decoded
  naively, could misattribute a price to the wrong car park; Car Park P1 and P2 were used because both
  are independently cross-confirmed by the separate Overstay Tariff list (P1 £50/day, P2 £40/day) —
  P2 (cheaper) was used as the gate product, P1 noted only in the dataset's notes field. The table's
  cheapest-looking column could not be safely attributed to P3 vs P4 (the tariff table and the
  Overstay list disagree on which is which) and was excluded entirely rather than risk a mislabelled
  price. Car Park P3 is pre-book only regardless.

## Inverness (INV) — SKIPPED (fail-closed)

- Official PDF: https://www.hial.co.uk/downloads/file/1066/inverness-car-park-tariffs-2025 ("For
  Publication Inverness Airport Car Parking Tariffs from 1 June 2026" — parsed via a PDF-aware
  scraper; WebFetch could not read the raw PDF binary at all).
- **Long Stay Car Park** publishes EXACT 7-day (£94) and 14-day (£172) prices — but the table's first
  row is "Up to 4 days" (£59); no 1/2/3-day Long Stay figure is published, and there is no
  backward-applicable per-day rate (the stated £12/day "additional" rate only applies beyond day 14,
  forward). Nothing links a 3-day price to the 4-day band without guessing.
- The Short Stay/Premium car park DOES have a reapplicable per-24h rate (£25.10, "charged as per
  above tariff" for additional days) that would technically produce a 3/7/14-day figure — but at
  ~£25/day it is roughly double the real Long Stay rate (£172 for 14 days vs. 3×£25.10×14≈£351) and
  would misrepresent what a long-stay parker actually pays. Not used.
- **Verdict: skipped.** No parking record added for Inverness this tranche — an honest gap beats a
  guessed or misleading number. Re-add if HIAL ever publishes a 1–3 day Long Stay band.

## Belfast City (BHD) — SKIPPED (fail-closed)

- Official pages checked: https://www.belfastcityairport.com/Parking/Our-Car-Parks/Long-Stay-Car-Park
  and https://www.belfastcityairport.com/Parking (main parking landing page). Neither publishes a
  drive-up/gate £-by-duration table. The Long Stay page states outright: "the daily rate, as displayed
  on the drive‑up boards at the Long Stay Car Park entrance" — i.e. the gate rate is deliberately only
  shown on physical on-site signage, not published online in any text or table form.
- A "From just £14.99" marketing image caption and a third-party-reported "7 nights from £59.99"
  pre-book figure exist, but neither carries a verifiable exact-duration citation on Belfast City's own
  site (the £59.99 figure only surfaced via a general web search, not the official domain directly) —
  both were rejected per the no-aggregator rule.
- **Verdict: skipped.** No parking record added for Belfast City this tranche.

## Net result

- **Dataset coverage: 13 → 17 of 26 airports** (prestwick, aberdeen, belfast-international, exeter
  added; inverness and belfast-city researched and honestly skipped).
- Remaining uncovered (9 of 26): inverness, belfast-city (skipped this tranche, see above), plus
  bournemouth, cardiff, east-midlands, london-city, norwich, southampton, southend (not yet
  researched — next tranche candidates).
- `packages/data/tests/parking-coverage.test.ts`'s hardcoded roster and
  `apps/parkmath/tests/parking-vs-drop-off-content.test.ts`'s two real-slug fail-closed fixtures
  (previously `prestwick` and, implicitly, `inverness`-as-uncovered) were updated to match — see the
  test diffs in branch `seo/parkmath-regional-tariffs-t3`.

---

# Lounges + Priority Pass (Task 9 — 2026-06-10)

Scope: 1–2 busiest-terminal lounges per airport. Walk-in figures are mostly operator
"from"/pre-book prices (noted as such per record). Sources are the lounge operator's own
official sites (No1 Lounges, Escape Lounges, Aspire, Plaza Premium — official for their own
lounges) or the airport's official lounge page. Priority Pass participation taken from the
prioritypass.com UK lounge directory. **All 10 airports are kept here, including Newcastle**
(unlike parking, which excludes Newcastle). Prices in `lounges.json` are stored in integer pence.

## Priority Pass tier pricing (UK)

Source: <https://www.prioritypass.com/en-GB/join-prioritypass> (verifiedAt 2026-06-10),
cross-checked via site-scoped WebSearch on prioritypass.com.

| Tier          | Annual fee | Included member visits | Member/guest per-visit fee |
|---------------|-----------:|------------------------|---------------------------:|
| Standard      |       £69  | 0 (pay per visit)      |                       £24  |
| Standard Plus |      £229  | 10                     |                       £24  |
| Prestige      |      £419  | Unlimited (member)     |          £24 (guest only)  |

Stored as: Standard 6900p / included 0 / 2400p; Standard Plus 22900p / included 10 / 2400p;
Prestige 41900p / included `null` (unlimited) / 2400p (guest visit fee — Prestige members
themselves are free, but the guest/extra fee remains £24, which the schema's single
`perVisitPence` field captures). The £24 guest visit fee is uniform across all three tiers.
Note: the old placeholder had Prestige at £459 with perVisitPence 0 and Standard Plus at £229
— corrected to the verified £419 annual fee and £24 guest visit fee.

## Per-airport lounges

- **Heathrow (LHR)** — *Club Aspire Lounge T5* from £40/adult (No1 Lounges, PP accepted pre-book
  only) and *Plaza Premium Lounge T5* walk-in ~£47.50 / 2h (Plaza Premium official; ~10% off if
  booked online — online from ~£42.77; PP accepted subject to capacity).
  Sources: <https://no1lounges.com/lounges-by-location/club-aspire-at-heathrow-t5/>,
  <https://www.prioritypass.com/en-GB/lounges/united-kingdom/heathrow/lhr30-plaza-premium-lounge-terminal-5-departures>.
  Transport: WebFetch on No1 Lounges OK; Plaza Premium price via site-scoped WebSearch (official site + PP directory).
- **Gatwick (LGW)** — *Club Aspire Lounge South* from £34/adult; *No1 Lounge North* from £38/adult.
  Both No1 Lounges; PP accepted (pre-book only at Club Aspire).
  Source: <https://no1lounges.com/lounges-by-location/club-aspire-at-gatwick-south/>.
  Transport: WebFetch on No1 Lounges page OK.
- **Manchester (MAN)** — *Escape Lounge T2* from £41.99/adult; *Escape Lounge T3* from £36.99/adult.
  Escape Lounges official; PP accepted (prioritypass.com directory: man2/man4 Escape listings).
  Source: <https://escapelounges.com/uk/airport-lounges/>.
  Transport: WebFetch on escapelounges.com OK; PP via site-scoped WebSearch.
- **Stansted (STN)** — *Essence by Escape Lounge* pre-book from £25.99/adult (walk-up ~£35).
  Escape Lounges official; PP accepted (prioritypass.com directory).
  Source: <https://escapelounges.com/uk/airport-lounges/>.
- **Luton (LTN)** — *MyLounge* from £37.99/adult (walk-in on the day subject to availability).
  MyLounge replaced the former Aspire Lounge in 2024 on the Luton official page; PP / LoungeKey /
  DragonPass accepted.
  Source: <https://www.london-luton.co.uk/executive-lounges/aspire-lounge>.
  Transport: airport HTML is Cloudflare/JS-rendered; confirmed via site-scoped WebSearch +
  `r.jina.ai` (title + content) — figure is the operator/airport-stated from-price.
- **Edinburgh (EDI)** — *Escape Lounge* from £38.99/adult. Escape Lounges official; PP accepted
  (prioritypass.com directory: edi4 Escape listing).
  Source: <https://escapelounges.com/uk/airport-lounges/>.
- **Birmingham (BHX)** — *Aspire Lounge* official one-day admission from £20.99/adult (PP /
  Dragonpass accepted, prioritypass.com directory: birm-aspire-lounge); *No1 Lounge* premium,
  walk-in not statically published → `walkInPence: null`.
  Source: <https://www.birminghamairport.co.uk/at-the-airport/lounges/>.
  Transport: airport HTML 403/Cloudflare to WebFetch; lounge names + Aspire from-price via
  site-scoped WebSearch (Birmingham official lounges page + Aspire/PP listings).
- **Glasgow (GLA)** — *UpperDeck Lounge* from £32/adult (Aspire-operated; Glasgow Airport official
  page). PP accepted (prioritypass.com directory: gla2 UpperDeck listing).
  Source: <https://www.glasgowairport.com/at-the-airport/airport-services/upperdeck-lounge/>.
  Transport: airport HTML Cloudflare-fronted; figure via site-scoped WebSearch of the official
  Glasgow Airport / Aspire UpperDeck pages (aspirelounges.com returns 403 to WebFetch and to jina).
- **Bristol (BRS)** — *Escape Lounge* from £41.99/adult; *Essence by Escape Lounge* from £35/adult.
  Escape Lounges official; PP accepted (prioritypass.com directory).
  Source: <https://escapelounges.com/uk/airport-lounges/>.
- **Newcastle (NCL)** — *Aspire Lounge* from £46/adult (price is dynamic by date). Operator
  No1 Lounges / Aspire; PP / Dragonpass / Dreamfolks accepted, pre-booking required.
  **Kept in the lounges dataset** (parking excludes NCL, lounges do not).
  Source: <https://no1lounges.com/lounges-by-location/aspire-at-newcastle/>.
  Transport: No1 Lounges page WebFetch OK (from-price £46); Aspire's own site (aspirelounges.com)
  confirms PP/Dragonpass/Dreamfolks acceptance via `r.jina.ai` but exposes no static price (dynamic
  booking widget) — the from-price is the No1 Lounges operator figure.

### Items for human re-confirmation (lounges)
1. All lounge walk-in figures are operator "from"/pre-book prices, not guaranteed on-the-day
   walk-up rates; many lounges price the actual walk-up higher (e.g. Stansted walk-up ~£35 vs
   pre-book £25.99). Treat stored pence as indicative from-prices.
2. **Glasgow** UpperDeck £32 and **Birmingham** Aspire £20.99 were obtained via site-scoped
   WebSearch of the official pages because both airport/operator domains are Cloudflare-fronted
   and block WebFetch/jina HTML — worth a live glance to confirm.
3. **Newcastle** Aspire (£46) and **Heathrow** Plaza Premium (£47.50/2h) are dynamic/tiered and
   may move with date and duration.
4. **Luton** MyLounge replaced Aspire (2024) — the official URL still resolves under the
   `/executive-lounges/aspire-lounge` path; confirm naming if the page slug changes.

## 2026-08-13 — daily ParkMath sweep (parking + lounges)

**Confirmed unchanged (verifiedAt bumped, no value edits):**
- **Heathrow** Park & Ride drive-up: "First day £46.80", "Additional 24 hour periods £37.40".
- **Edinburgh** Long Stay drive-up: "3 - 24 hours £60", "Thereafter (per day or part thereof) £40".
- **Glasgow** Long Stay turn-up: "Up to 1 hour £0.00 / Up to 2 hours £15.00 / 1 day £50.00 /
  2 days £65.00 / 3 days £80.00 / Each additional day or part thereof thereafter £15.00".
- **Bristol** Silver Zone gate prices: "3 Days £100.00 / 4 Days £135.00 / 5 Days £170.00 /
  Each additional day or part of thereafter £35.00".

**Changed — Luton (parking:luton).** The official on-site prices page now carries the banner
"All prices are effective from 22nd June 2026" and lists, under *Long Stay Car Park On-The-Day
Prices*: "Up to 2 hours FREE / 3 hours £7.00 / **First day £35.00** / **Each additional day, or
part of a day £35.00**". Previously £30.00/day.

| Field | Old | New |
| --- | --- | --- |
| 3-day total | £90.00 | **£105.00** |
| 7-day total | £210.00 | **£245.00** |
| 14-day total | £420.00 | **£490.00** |

This also resolves the standing FLAG in the record's notes ("a distinct first-day rate is not
separately published") — the first day is now published explicitly and equals the additional-day
rate, so the flat-rate arithmetic is now confirmed rather than assumed. The cross-reference in
the notes was corrected too: Mid Stay on-the-day is now £40/day (was £35), and Terminal Car
Park 1 and 2 are £75/day.

**Changed — Manchester (parking:manchester).** Turn Up & Park table for T2 West Multi Storey
(signposted P3): "Up to 24 hours and for each 24 hours thereafter **£63.40**" (was £61.40).

| Field | Old | New |
| --- | --- | --- |
| 3-day total | £184.20 | **£190.20** |
| 7-day total | £429.80 | **£443.80** |
| 14-day total | £859.60 | **£887.60** |

The same page's "Our other airport car parks" panel now advertises **JetParks From £54.99
(8 days)**, down from the £59.99 we held; the pre-book product's price and `snapshotDate` were
updated. (Mid Stay is quoted "From £79 (8 days)", Meet & Greet "From £85.99 (8 days)".)

**Not re-verified this run:** Gatwick roll-up and Stansted Long Stay both failed to render
their tariff tables on every rung (Gatwick returned only the meta description "from £7 for 30
minutes of Short Stay or get two hours free at Long Stay"; Stansted returned only pre-book
"from" teasers). Values kept, `verifiedAt` left at 2026-06-10 for both.

### Lounges

**Changed — five walk-in from-prices**, all read from the operator's own page
(escapelounges.com/uk/airport-lounges/) or the airport's own page:

| Record | Lounge | Old | New |
| --- | --- | --- | --- |
| lounges:manchester | Escape Lounge (Terminal 2) | £41.99 | **£39.99** |
| lounges:manchester | Escape Lounge (Terminal 3) | £36.99 | **£29.99** |
| lounges:stansted | Essence by Escape Lounge | £25.99 | **£28.99** |
| lounges:edinburgh | Escape Lounge | £38.99 | **£36.99** |
| lounges:bristol | Escape Lounge | £41.99 | **£39.99** |
| lounges:glasgow | UpperDeck Lounge | £32.00 | **£27.00** |

Glasgow's official UpperDeck page now publishes a full PRICING block — "Adult (18+): From £27,
Children (4-17): From £17, Infants (0-3): Free", maximum stay up to 3 hours — which was folded
into the record's notes.

**Confirmed unchanged:** Heathrow Club Aspire T5 £40 ("Prices from: £40"), Gatwick Club Aspire
South £34 ("Prices from: £34"), Newcastle Aspire £46 ("Prices from: £46"), Luton MyLounge
£37.99 ("From £37.99"), Bristol Essence by Escape Lounges £35 ("From £35 per person").

**Not re-verified:** the Birmingham lounge page returned no content on any rung (275 bytes);
both Birmingham lounge entries kept at their 2026-06-10 values and `verifiedAt` not bumped.

**New product spotted, NOT added:** escapelounges.com now lists "Manchester Terminal 2 - The
Executive by Escape Lounges — From £56.99 per person" as a separate lounge. Adding a new record
is outside a re-verification pass, so it is flagged for a human decision rather than written in.

## Freshness sweep 2026-10-07 (ParkMath parking v1.3.1, lounges v1.1.1)

All 16 parking records and 10 lounge records were older than 46 days on main. Read from official pages 2026-10-07 (jina browser engine, browser-UA curl, in-app Browser pane for Birmingham / Newcastle).

**Parking changed:** Birmingham Car Park 7 turn-up is now £51.00 first 24h then £44.00/day (was £49 + £42); 3/7/14d = £139 / £315 / £623 (computed 51+2x44, 51+6x44, 51+13x44). Stansted pre-book 'from' point is now £49.99 (8-day stay in January 2027) vs £71.99 for an October 2026 sample; the page's sample date moves, so this is a date-dependent from-price.
**Parking reconfirmed (gate rates unchanged):** Heathrow £46.80 + £37.40/day; Gatwick £38 + £32/day; Manchester T2 P3 £63.40/day, JetParks from £54.99 (8d); Stansted Mid Stay £48/day; Luton Long Stay £35/day (prices effective 22 June 2026); Edinburgh £60 + £40/day; Bristol Silver 3d £100 + £35/day; Glasgow Long Stay 3d £80 + £15/day; Newcastle Long Stay 24h £50 / 3d £120 / 4d £160 + £40; Leeds Bradford £57 + £18/day (read from the RSC payload); Liverpool 3d £120 / 7d £160 / 8d £170 + £30; Teesside standard 3d £82 / 7d £105 / 11d £165 + £15; Prestwick Car Park Two 3d £66.50 / 7d £103.50 / 8d £112 + £8; Aberdeen 3d £80 / 7d £125 + £10, pre-book from £49.99; Belfast Intl 3d £55 + £10; Exeter P2 £40/day. Not re-seen: Glasgow pre-book 'from £49.99' (snapshotDate left at 2026-06-10).

**Lounges changed:** Gatwick North No1 Lounge £40 (was £38); Birmingham Aspire Lounge (South) £42.99 on the official airport page (was £20.99 on an operator one-day-admission basis) — see PR NEEDS-HUMAN; Birmingham No1 Lounge now published from £38 (was null).
**Lounges reconfirmed:** Heathrow Club Aspire £40; Gatwick South Club Aspire £34; Manchester T2 £39.99 / T3 £29.99; Stansted Essence £28.99; Luton MyLounge £37.99; Edinburgh £36.99; Glasgow UpperDeck from £27; Bristol Escape £39.99 / Essence £35; Newcastle Aspire £46. Not verifiable: Heathrow Plaza Premium T5 £47.50 (plazapremiumlounge.com 403 on every rung) — Heathrow lounge record verifiedAt NOT bumped.

## 2026-10-17 — targeted check `parking:glasgow`

Triggered by the 2026-10-17 full site check: the Glasgow pre-book "from £49.99" (snapshot 2026-06-10) could no longer be found on the official page, though it still drives the site's gate-vs-pre-book saving.

- **Long Stay page** (https://www.glasgowairport.com/at-the-airport/airport-services/parking/long-stay/), read in a full browser (the site blocks plain fetches):
  - The turn-up table is unchanged: up to 1 hour £0.00; up to 2 hours £15.00; 1 day £50.00; 2 days £65.00; 3 days £80.00; each additional day £15.00. So 3/7/14 days stay £80 / £140 / £245.
  - The page **no longer publishes a pre-book "from" price**. It says only "Book in advance and save up to 60% on turn-up prices for a duration greater than 24 hours", plus a date-entry booking widget.
  - The one Wayback Machine snapshot in range (2026-07-16) returned an empty body, so it can't show when the "from £49.99" line went.
- **Official online quote**, with Mike's OK, on Glasgow Airport's own booking site (https://book.glasgowairport.com/). Dates only were entered; no personal details, no booking. Non-essential cookies were declined.
  - **Stay:** 16 Nov 2026 11:00 to 23 Nov 2026 11:00 (7 days), sorted by price, high to low.
  - **Long Stay Car Park** (7-minute electric bus, "fully flexible booking"): **£55.99**.
  - Same dates, other products: Mid Stay £68.99, Valet £76.00, Terminal Multi-Storey £102.00, Priority Parking £121.00.
- **Dataset change:** the prebook product is renamed from "published 'from' price" to "official online quote", price 4999 → **5599**, snapshotDate 2026-06-10 → **2026-10-17**. Record verifiedAt → 2026-10-17; dataset version 1.3.1 → 1.3.2.
- **Effect on the site:** the 7-day saving vs the £140 gate price goes from £90.01 to **£84.01**. This is a dated sample; re-quote on each sweep, as for Stansted's date-dependent "from" point.

## 2026-11-20 — daily ParkMath sweep (parking v1.3.3, lounges v1.1.2)

- **`parking:newcastle`** — https://www.newcastleairport.com/car-parking/car-parking-options/ (jina
  `X-Engine: browser`). Long Stay turn-up table: up to 24 hours £50.00, 2 days £80.00, 3 days
  £120.00, 4 days £160.00, "Per day or part thereafter £40.00". Stored 3/7/14-day totals
  (12000/28000/56000) unchanged. The stale "Verified 2026-06-27" inside `notes` corrected;
  `verifiedAt` → 2026-11-20.
- **`lounges:heathrow`** (record was 99 days old on the rolling branch):
  - **Club Aspire Lounge (Terminal 5) is closed.** Old sourceUrl
    https://no1lounges.com/lounges-by-location/club-aspire-at-heathrow-t5/ returns HTTP 404. The
    operator's Heathrow page https://no1lounges.com/locations/london-heathrow/ reads "No1 Lounges
    formerly known as Club Aspire coming soon at Heathrow Terminal 5"; its T5 page
    (/lounges-by-location/no1-lounge-at-heathrow-t5/) says "This lounge is currently closed while we
    create a brand-new flagship No1 Lounge experience at Heathrow Terminal 5", and the operator news
    post gives "opening in early Spring 2027". `walkInPence` 4000 → null, `priorityPass` true →
    false, name suffixed, notes rewritten. Entry kept so the page says it is closed.
  - **Plaza Premium Lounge (Terminal 5): "from GBP 49.00"** on
    https://www.plazapremiumlounge.com/en-uk/find/europe/united-kingdom/london/london-heathrow-airport
    (Departures, Terminal 5 card), read in the in-app browser (headless fetches 403). 4750 → 4900.
  - `sourceUrl` → https://no1lounges.com/locations/london-heathrow/; watchlist regenerated.

## 2026-11-21 — daily ParkMath check, `lounges:glasgow` (lounges v1.1.3)

Re-covers open PR #99 inside the rolling cycle. Glasgow Airport's site-wide alert banner still carries "UpperDeck Lounge Refurbishments" (no dates or closure stated, so no news item).

- **UpperDeck Lounge, official page** https://www.glasgowairport.com/at-the-airport/airport-services/upperdeck-lounge/ (read via r.jina.ai with the browser engine; direct fetches 403). The top PRICING block reads "Adult (18+): From £30 / Children (4-17) : From £17 / Infants (0-3) : Free". On 2026-10-07 it read "From £27".
  - Dataset: `walkInPence` 2700 → **3000**; record `verifiedAt` → 2026-11-21.
  - **Inconsistency on the official page (unchanged since #99 saw it on 2026-11-19):** the lower "Useful Information → Pricing" block still reads "Adult: From £27 / Children: From £17". The top, age-banded block is treated as current. Flagged NEEDS-HUMAN.
- Opening times (Monday–Sunday 04:45–20:30) and maximum stay (up to 3 hours) unchanged.
- Also read today, unchanged and not re-stamped (verified yesterday in this cycle): Newcastle Long Stay turn-up-and-park £50 / £80 / £120 / £160, then £40 per day (https://www.newcastleairport.com/car-parking/car-parking-options/). London City drop-off page returned the Cloudflare "Performing security verification" page; value kept from 2026-11-20.

## 2026-11-23 — daily ParkMath sweep, 2026-10-07 batch (parking v1.3.4, lounges v1.1.4)

Scope: every parking and lounge record still stamped 2026-10-07 (15 parking, 8 lounges), plus the
standing target `parking:newcastle` (read-only, stamped 2026-11-20). Transport: browser-UA curl for
most pages; jina `X-Engine: browser` for Bristol, Belfast International, Newcastle; in-app Browser
pane for Birmingham (turn-up prices + lounges) and the Teesside retry.

**Changed**

- **parking:heathrow** — https://www.heathrow.com/transport-and-directions/heathrow-parking/heathrow-park-and-ride
  Table: "First day £50.00", "Additional 24-hour periods £40.00"; prose: "On the day, pricing for
  Park & Ride parking starts at £50.00 for the first day, with further 24-hour periods starting at
  £40.00 per day." Was £46.80 + £37.40. Totals recomputed: 3d 50+2×40 = £130 (13000), 7d 50+6×40 =
  £290 (29000), 14d 50+13×40 = £570 (57000).
- **lounges:manchester** — https://escapelounges.com/uk/airport-lounges/
  "Manchester Terminal 2 - Escape Lounges From £36.99 per person" (3999 → 3699);
  "Manchester Terminal 3 – Escape Lounges From £31.99 per person" (2999 → 3199). From-price basis
  unchanged. The listing also shows "The Executive by Escape Lounges From £57.99" at T2 (not in the
  dataset).

**Re-verified unchanged (verifiedAt → 2026-11-23)**

- Parking: gatwick, manchester (incl. JetParks pre-book £54.99), stansted (Mid Stay £48 is on
  /parking/turn-up-and-park/, not the record's Long Stay URL), luton, edinburgh, birmingham (Car Park 7
  "Up to 24 hours £51.00", "Per day thereafter* £44.00"), bristol, leeds-bradford, liverpool,
  prestwick, aberdeen (incl. pre-book £49.99), belfast-international, exeter (P2 unchanged; the page
  now also publishes a P3 drive-up tariff — 3 days £70, 5 days £130, then £30/day — which the record's
  notes call pre-book only; not added).
- Lounges: gatwick (South £34, North £40), stansted £28.99, luton MyLounge £37.99, edinburgh £36.99,
  birmingham (Aspire South "£42.99", No1 "£38"), bristol (£39.99 / £35), newcastle £46. Priority Pass
  flags rest on the prioritypass.com directory and were not re-fetched.
- Standing target parking:newcastle: £50 / £80 / £120 / £160, then £40/day — matches; not re-stamped
  (verified 2026-11-20 this cycle).

**Unverifiable — parking:teesside (kept, NOT re-stamped).** The official parking page no longer
carries the "Standard turn-up and park rates" table that the 8200/10500/21000 values come from. Read
via browser-UA curl, jina browser and the in-app Browser pane: the page now shows only the drop-off
tariff (0–10 min £2.50, 10–60 min £5.00, £7 per hour after) and "Free parking for up to 2 hours when
you spend minimum of £5 in the terminal". Values kept; verifiedAt stays 2026-10-07 (60-day warning
on 2026-12-06). Needs a human decision.

## 2026-11-27 — daily ParkMath check (parking v1.3.4, lounges v1.1.4, no change)

Scope: ParkMath records older than 46 days on the rolling branch (only `parking:teesside`,
verifiedAt 2026-10-07), the standing target `parking:newcastle`, and nothing price-relevant from the
news sweep. ParkMath has no `pendingSince` entries in `tools/freshness/hashes.json` (the three that are
pending are RoamMath baggage pages, out of scope for the daily run).

- **parking:teesside: still unverifiable (kept, NOT re-stamped).** Re-read
  https://www.teessideinternational.com/teesside-airport-parking/ with browser-UA curl and jina. The
  page still has no "Standard turn-up and park rates" table. Its only tariff is the drop-off one, plus
  "Free parking for up to 2 hours when you spend minimum of £5 in the terminal". The only fees PDF
  the page links to, `TIA_Fees-and-Charges_26.27-1st-edition-updated.pdf`, lists aeronautical
  charges only (aircraft parking, passes), not car parking. verifiedAt stays 2026-10-07, and the
  60-day warning fires on **2026-12-06**. Needs a human decision.
- **Standing target parking:newcastle**, at https://www.newcastleairport.com/car-parking/car-parking-options/
  (read with jina `X-Engine: browser`). The Long Stay turn-up table reads: up to 24 hours £50.00,
  2 days £80.00, 3 days £120.00, 4 days £160.00, then "Per day or part thereafter £40.00". This matches
  the stored record. Not re-stamped, because it was verified on 2026-11-20 in this cycle.
- **Incidental: lounges:glasgow.** The official UpperDeck page still reads "Adult (18+): From £30",
  matching the stored record. Its site-wide alert, "UpperDeck Lounge Refurbishments", is a toilet
  refurbishment ("there may be some disruption"). It changes neither price nor access. Not re-stamped,
  because it was verified on 2026-11-21.

## 2026-12-02 — daily ParkMath check (parking v1.3.4 → v1.3.5, 1 record changed)

Scope: ParkMath records at or past 46 days on the rolling branch (`parking:glasgow`, verifiedAt
2026-10-17, 46 days today; `parking:teesside`, verifiedAt 2026-10-07), the standing targets
`drop-off:london-city` and `parking:newcastle`, and nothing price-relevant from the news sweep.
ParkMath has no `pendingSince` entries in `tools/freshness/hashes.json`.

- **parking:glasgow: re-verified, pre-book sample changed.**
  - Gate product, https://www.glasgowairport.com/at-the-airport/airport-services/parking/long-stay/
    read in the in-app browser: the "TURN UP PRICES" table reads up to 1 hour £0.00, up to 2 hours
    £15.00, 1 day £50.00, 2 days £65.00, 3 days £80.00, each additional day or part £15.00. Matches
    the stored 3d £80 / 7d £140 / 14d £245 (7d = 80 + 4×15, 14d = 80 + 11×15). Unchanged.
  - Pre-book product, official booking site https://book.glasgowairport.com/ (Book your parking →
    entry 06/01/2027 11:00, exit 13/01/2027 11:00, 7 days), results page read 2026-12-02:
    Long Stay Car Park **£48.44**, Mid Stay £63.99, Valet £70.00, Terminal Multi-Storey £95.00,
    Priority Parking £113.00. Stored 7-day Long Stay sample changes 5599 → **4844** pence and
    `snapshotDate` 2026-10-17 → 2026-12-02. The previous sample was for 16–23 Nov 2026 dates; pre-book
    prices vary by date and demand, so this is a new dated sample, not a tariff change.
  - verifiedAt → 2026-12-02; dataset version 1.3.4 → 1.3.5.
- **parking:teesside: still unverifiable (kept, NOT re-stamped).** In the in-app browser the page's
  only `<table>` is the drop-off tariff (0–10 min £2.50, 10–60 min £5.00, £7 per hour after); no
  turn-up/drive-up parking rates. verifiedAt stays 2026-10-07; the 60-day warning fires on
  **2026-12-06** (4 days). Needs a human decision.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/,
  in-app browser): Long Stay turn-up table £50 / £80 / £120 / £160, then £40 per day or part. Matches.
  Not re-stamped (verified 2026-11-20 this cycle).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, in-app
  browser): 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes. Matches. Not re-stamped
  (verified 2026-11-20 this cycle).

## 2026-12-04 — daily ParkMath check (parking v1.3.5, lounges v1.1.4, drop-off v1.4.5, no change)

Scope: ParkMath records at or past 46 days on the rolling branch (only `parking:teesside`, verifiedAt
2026-10-07), the standing targets `drop-off:london-city` and `parking:newcastle`, and nothing
price-relevant from the news sweep. The only `pendingSince` entries in `tools/freshness/hashes.json`
are the British Airways and Emirates baggage pages (RoamMath, out of daily scope).

- **parking:teesside: still unverifiable (kept, NOT re-stamped).** Re-read
  https://www.teessideinternational.com/teesside-airport-parking/ via jina (plain and `X-Engine: browser`).
  The page's only tariff table is drop-off: 0–10 minutes £2.50, 10–60 minutes £5.00, £7 per hour after.
  The "Standard turn-up and park rates" table (the source of 8200 / 10500 / 21000) is still absent.
  New attempt this run: the site's WordPress search API
  (`/wp-json/wp/v2/pages?search=turn up` and `?search=parking`) returns no other page with parking
  rates; the only parking page is the one above. verifiedAt stays 2026-10-07, and the **60-day warning
  fires on 2026-12-06**. After that the old verifiedAt no longer stands, so a human decision is due.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/,
  jina `X-Engine: browser`): the Long Stay turn-up table reads up to 24 hours £50.00, 2 days £80.00,
  3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches the stored record. Not re-stamped
  (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, jina
  `X-Engine: browser`): 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes; £100 enforcement
  charge, reduced to £60 within 14 days. Matches. Not re-stamped (verified 2026-11-20).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind), with the Gatwick drop-off page
  erroring as a block page. Newsrooms read directly showed no fee, parking-tariff or drop-off change:
  Belfast City (latest 25 Nov), Newcastle (latest 26 Nov, read in the in-app browser), East Midlands
  (latest 3 Dec), Southend, Teesside, Bournemouth, Exeter, Norwich, Bristol and Belfast International.
  The Heathrow drop-off page still states £7 per entry. Not readable today: Edinburgh, Glasgow and Gatwick
  (Cloudflare verification wall, also in the in-app browser) and Birmingham (the newsroom URL in
  `tools/freshness/news-sources.json`, https://www.birminghamairport.co.uk/news/, now returns 404). Their
  drop-off records were verified on 2026-11-23 and are not due.

## 2026-12-05 — daily ParkMath check (parking v1.3.5, lounges v1.1.4, drop-off v1.4.5, no change)

Scope: ParkMath records at or past 46 days on the rolling branch (still only `parking:teesside`,
verifiedAt 2026-10-07), the standing targets `drop-off:london-city` and `parking:newcastle`, and nothing
price-relevant from the news sweep. `pendingSince` in `tools/freshness/hashes.json`: only the British
Airways and Emirates baggage pages (RoamMath, out of daily scope).

- **parking:teesside: still unverifiable (kept, NOT re-stamped).** Re-read
  https://www.teessideinternational.com/teesside-airport-parking/ by direct fetch (HTTP 200). Its only
  tariff table is still drop-off: 0–10 minutes £2.50, 10–60 minutes £5.00, £7 per hour after. That
  matches `drop-off:teesside`, which isn't due (verified 2026-11-23). The "Standard turn-up and park
  rates" table behind 8200 / 10500 / 21000 is still absent. **The record crosses 60 days tomorrow
  (2026-12-06).** A human decision is due.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/,
  in-app browser, since direct fetch returns 403): the Long Stay "Turn up & park price" table reads up to
  24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part thereafter.
  Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, in-app
  browser): 0–5 minutes £8.00, then £1 per minute thereafter, maximum stay 10 minutes. Matches. Not
  re-stamped (verified 2026-11-20).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind), with the Gatwick drop-off page
  erroring as a block page. Newsrooms read directly showed no fee, parking-tariff or drop-off change:
  - Bristol (latest 2 Dec)
  - Belfast City (latest 25 Nov)
  - Belfast International (latest 3 Dec: a Translink bus launch, which is third-party and out of scope)
  - Newcastle (latest 4 Dec, in-app browser)
  - Bournemouth (latest 18 Nov)
  - Leeds Bradford (latest 3 Dec)
  - Teesside (latest 17 Nov)
  - Exeter (only an M5 closure notice for 24–26 Dec, highway works, out of scope)
  - Norwich (only A47 Thickthorn works, highway, out of scope)
  - East Midlands (the 23 Sep drop-off rise is already in `news.json`)
  - Southend, Southampton, Aberdeen, Liverpool, Inverness, Manchester and Cardiff

  The Heathrow page still states £7 per entry. Not readable today: Edinburgh, Glasgow and Gatwick
  (Cloudflare wall) and Birmingham (the configured newsroom URL is dead). Their drop-off records were
  verified on 2026-11-23 and are not due.

## 2026-12-06: daily ParkMath check (parking v1.3.5, lounges v1.1.4, drop-off v1.4.5, no change)

Scope, judged on the rolling branch:
- ParkMath records at or past 46 days: still only `parking:teesside` (verifiedAt 2026-10-07).
- The standing targets, `drop-off:london-city` and `parking:newcastle`.
- No refs from the news sweep.
- `pendingSince` in `tools/freshness/hashes.json`: only the British Airways and Emirates baggage pages, which are RoamMath and out of daily scope.
- `priority-pass` was verified 2026-11-20 and is not due.

- **parking:teesside: still unverifiable (kept, NOT re-stamped). 60 days old today.**
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ by direct fetch (HTTP 200).
  - The page's only tariff table is still drop-off: 0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour.
  - The "Standard turn-up and park rates" table that 8200 / 10500 / 21000 came from is still absent.
  - The airport's "Fees & Charges FY 26/27" PDF (linked from the newsroom) covers aeronautical charges only. Its only "parking" rows are aircraft parking, so it is not a source for car-park tariffs.
  - A human decision is due (see the rolling PR's NEEDS-HUMAN).
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/): direct fetch returns 403, so it was read via r.jina.ai.
  - The Long Stay "Turn up & park price" table reads: up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part thereafter.
  - Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off): direct fetch returns 403, so it was read via r.jina.ai.
  - The page reads: 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes, £100 enforcement charge (£60 within 14 days).
  - Matches. Not re-stamped (verified 2026-11-20).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind), with the Gatwick drop-off page erroring as a block page.
  - Newsrooms read directly showed no fee, parking-tariff or drop-off change:
    - Bristol (latest 2 Dec)
    - Belfast City (latest 25 Nov)
    - Belfast International (latest 3 Dec, the Translink bus launch: third-party, out of scope)
    - Newcastle (latest 4 Dec)
    - Bournemouth (latest 18 Nov)
    - Leeds Bradford (latest 3 Dec)
    - Teesside (latest 17 Nov, cargo)
    - Southend (latest 4 Dec, routes)
    - Southampton and Aberdeen (latest 26 Nov and 2 Dec, routes and tax)
    - Exeter (M5 closure 24–26 Dec, highway works, out of scope)
    - Norwich (A47 Thickthorn works, out of scope)
    - East Midlands (the drop-off rise is already in `news.json`)
    - Liverpool, Inverness, Manchester, Stansted, Luton and Cardiff
  - The Heathrow page still states £7 per entry.
  - Not readable today:
    - Edinburgh and Glasgow: Cloudflare wall.
    - Gatwick: block page.
    - Birmingham: the configured newsroom URL is dead.
  - The drop-off records for those four airports were verified on 2026-11-23 and are not due.

## 2026-12-08: daily ParkMath data check (read-only, 0 changed)

Scope, judged on the rolling branch:
- ParkMath records at or past 46 days: still only `parking:teesside` (verifiedAt 2026-10-07, 62 days).
- The standing targets, `drop-off:london-city` and `parking:newcastle`.
- No refs from the news sweep.
- `pendingSince` in `tools/freshness/hashes.json`: only the British Airways and Emirates baggage pages (RoamMath, out of daily scope).
- Every other drop-off, parking and lounges record, and `priority-pass` (verified 2026-11-20), is under 46 days.

- **parking:teesside: still unverifiable (kept, NOT re-stamped). 62 days old.**
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ by direct fetch (HTTP 200).
  - The only prices on the page are still the drop-off table: 0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour (plus the £5-spend free-parking offer).
  - The "Standard turn-up and park rates" table behind 8200 / 10500 / 21000 is still absent. A human decision is still due.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, read via r.jina.ai because direct fetch returns 403):
  - Long Stay: up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part thereafter.
  - Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, read via r.jina.ai):
  - 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes, £100 enforcement charge (£60 within 14 days).
  - Matches. Not re-stamped (verified 2026-11-20).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind); the Gatwick drop-off page errored as a block page.
  - Newsrooms read directly, none with a fee, parking-tariff or drop-off change:
    - Bristol (latest 2 Dec, AeroConnect business network)
    - Belfast City (latest 25 Nov, route)
    - Belfast International (latest 3 Dec, Translink buses: third-party)
    - Bournemouth (latest 18 Nov, route)
    - Leeds Bradford (latest 3 Dec, charity)
    - East Midlands (latest 4 Dec, travel/cargo)
    - Manchester (latest 3 Dec)
    - Southampton (latest 26 Nov, route)
    - Southend (route news), Teesside (latest 17 Nov, cargo)
    - Exeter (M5 closure 24–26 Dec: highway works, out of scope)
    - Norwich (A47 works, out of scope)
    - Liverpool (A561 Speke Boulevard night roadworks: highway works, out of scope)
    - Aberdeen, Inverness, Cardiff, Luton, Stansted
  - The Heathrow page still states £7 per entry, matching `drop-off:heathrow`.
  - Not readable today:
    - Newcastle newsroom, Edinburgh and Gatwick: Cloudflare/403 walls.
    - Glasgow: the cookie banner only, no headlines.
    - Birmingham: the configured newsroom URL is dead.
  - The drop-off records for those airports are not due.

## 2026-12-09: daily ParkMath data check (read-only, 0 changed)

Scope, judged on the rolling branch:
- ParkMath records at or past 46 days: still only `parking:teesside` (verifiedAt 2026-10-07, 63 days).
- The standing targets, `drop-off:london-city` and `parking:newcastle`.
- No refs from the news sweep.
- `pendingSince` in `tools/freshness/hashes.json`: only the British Airways and Emirates baggage pages (RoamMath, out of daily scope).
- Every other drop-off, parking and lounges record, and `priority-pass` (verified 2026-11-20), is under 46 days.

- **parking:teesside: still unverifiable (kept, NOT re-stamped). 63 days old.**
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ by direct fetch (HTTP 200) and via r.jina.ai.
  - The only prices are still the drop-off table: 0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour (plus the £5-spend free-parking offer). The "Standard turn-up and park rates" table behind 8200 / 10500 / 21000 is still absent.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes, £100 enforcement charge (£60 within 14 days). Matches. Not re-stamped (verified 2026-11-20).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind); Gatwick drop-off page errored as a block page.
  - Newsrooms read directly, none with a fee, parking-tariff or drop-off change:
    - Belfast City (new 8 Dec: Christmas-period advice, security liquids; out of scope)
    - Bournemouth (Ryanair bag-drop/check-in desks now close 60 min before departure: airline desk policy, out of scope)
    - Bristol, Belfast International, Leeds Bradford (Lapland flights), East Midlands (Christmas items), Manchester (Christmas/airline items)
    - Southend (route launches: Lyon, Corfu, Zurich, Belfast; Aviation Academy), Teesside (latest 17 Nov, cargo), Inverness (routes/charity)
    - Exeter (M5 closures 24–26 Dec) and Norwich (A47 works): highway works, out of scope
    - Aberdeen, Southampton, Glasgow, Cardiff, Liverpool, Luton, Stansted, Heathrow: no fee item found
  - Not readable today: Newcastle newsroom, Edinburgh, Gatwick (Cloudflare/403); Birmingham (configured newsroom URL dead).

## 2026-12-10: daily ParkMath data check (read-only, 0 changed)

Scope, judged on the rolling branch:
- ParkMath records at or past 46 days: still only `parking:teesside` (verifiedAt 2026-10-07, 64 days).
- The standing targets, `drop-off:london-city` and `parking:newcastle`.
- No refs from the news sweep.
- `pendingSince` in `tools/freshness/hashes.json`: only the British Airways and Emirates baggage pages (RoamMath, out of daily scope).
- Every other drop-off, parking and lounges record, and `priority-pass`, is under 46 days.

- **parking:teesside: still unverifiable (kept, NOT re-stamped). 64 days old.**
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ and https://www.teessideinternational.com/parking/ via r.jina.ai.
  - Both show only the drop-off table (0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour) and the £5-spend free-parking offer. The "Standard turn-up and park rates" table behind 8200 / 10500 / 21000 is still absent.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, £100 enforcement charge past 10 minutes (reduced to £60 within 14 days). Matches. Not re-stamped (verified 2026-11-20).
- **News sweep:** `watchdog:news` returned `changed: []`, errors `[]` (known blind).
  - Newsrooms read directly, none with a fee, parking-tariff or drop-off change:
    - Belfast International (new 9 Dec: ACA Level 4 carbon accreditation; out of scope)
    - Belfast City (new 9 Dec: aviation development team; out of scope)
    - Bristol (new 9 Dec: charity runway run; out of scope)
    - Leeds Bradford (new 9 Dec: Ryanair 20 million passengers; out of scope)
    - East Midlands (8 Dec Christmas items), Manchester (3 Dec), Bournemouth, Southend, Southampton, Aberdeen, Inverness, Cardiff, Teesside
    - Exeter (M5 closures 24–26 Dec), Norwich (A47 works) and Liverpool (A561 Speke Boulevard night roadworks): highway works, out of scope
    - Heathrow drop-off page still states £7 per entry, matching `drop-off:heathrow`.
    - The Stansted drop-off page renders only the Short Stay pick-up/drop-off table (£13 for 30 min up to £38 for 4 h), not the Express Set Down tab. That is not evidence of a change, and `drop-off:stansted` is not due.
  - Not readable today: Glasgow, Newcastle newsroom, Edinburgh, Gatwick and Birmingham (Cloudflare challenge/403 pages via r.jina.ai; Birmingham's configured newsroom URL was previously reported dead).

## 2026-12-11: daily ParkMath data check (read-only, 0 changed)

Judged on the rolling branch `freshness/rolling-2026-12-04`. No dataset value changed and no `verifiedAt` was bumped.

- **Staleness (46-day threshold):** only `parking:teesside` (verified 2026-10-07, now 65 days).
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ and https://www.teessideinternational.com/parking/ via r.jina.ai.
  - Both still show only the drop-off table (0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour) and the £5-spend free-parking offer. The standard turn-up-and-park table behind 8200 / 10500 / 21000 is still absent. Value kept, not re-stamped.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, £100 enforcement charge past 10 minutes (reduced to £60 within 14 days). Matches. Not re-stamped (verified 2026-11-20).
- **Incidental check drop-off:stansted** (https://www.stanstedairport.com/parking/pick-up-and-drop-off/, jina `X-Return-Format: html`): the Express Set Down table "Up to 15 minutes £10", "Over 15 minutes £28" is present in the page payload. Matches; not due (verified 2026-11-20), not re-stamped.
- **Heathrow** drop-off page still states "£7 charge applies each time your vehicle enters a terminal drop-off zone", PCN £80 / £40. Matches `drop-off:heathrow`.
- **pendingSince:** only the BA and Emirates baggage pages (RoamMath, out of daily scope).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind); error: Gatwick drop-off page "block page".
  - Newsrooms read directly; new items since 10 Dec, none with a fee, parking-tariff or drop-off change:
    - Manchester (11 Dec: 1.6m Christmas passengers; 10 Dec: Search for Santa flight)
    - East Midlands (10 Dec: November passenger numbers)
    - Leeds Bradford (10 Dec: in-house legal team)
    - Aberdeen (9 Dec: easyJet Summer 2027 routes)
    - Belfast City (8 Dec: Christmas preparation), Southend (easyJet Lyon)
  - Highway works (out of scope): Exeter M5 24–26 Dec, Liverpool A561 night closures.
  - Not readable today: Glasgow, Newcastle newsroom, Edinburgh, Gatwick and Birmingham (Cloudflare/403 pages via r.jina.ai).

## 2026-12-12: daily ParkMath data check (read-only, 0 changed)

Judged on the rolling branch `freshness/rolling-2026-12-04`. No dataset value changed and no `verifiedAt` was bumped.

- **Staleness (46-day threshold):** only `parking:teesside` (verified 2026-10-07, now 66 days).
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ via r.jina.ai. It still shows only the drop-off table (0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour) and the £5-spend free-parking offer. There is still no turn-up-and-park table to check 8200 / 10500 / 21000 against. Value kept, not re-stamped.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay "Turn up & park price" up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes. Matches. Not re-stamped (verified 2026-11-20).
- **Incidental check drop-off:stansted** (https://www.stanstedairport.com/parking/pick-up-and-drop-off/, jina `X-Return-Format: html`): Express Set Down "Up to 15 minutes £10", "Over 15 minutes £28", maximum stay 30 minutes. Matches; not due, not re-stamped.
- **Heathrow** drop-off page still states the £7 charge per entry to a terminal drop-off zone, PCN £80 / £40. Matches `drop-off:heathrow`.
- **pendingSince:** only the BA and Emirates baggage pages (RoamMath, out of daily scope).
- **News sweep:** `watchdog:news` returned `changed: []` (known blind); error: Gatwick drop-off page "block page".
  - Newsrooms read directly. New items since 11 Dec, none with a fee, parking-tariff or drop-off change:
    - Stansted (11 Dec: record November passengers; 7 Dec: Skylink walkway)
    - Gatwick (10 Dec: £7bn transformation programme, headline only, no fee content)
    - Bristol (9 Dec: Run the Runway charity event)
    - Belfast City (9 Dec: aviation development team)
    - Manchester and East Midlands (10–11 Dec items, already noted)
  - Not readable today: Glasgow, Edinburgh, Birmingham, Luton and London City newsrooms (error or near-empty pages via r.jina.ai). Their fee pages were not due.

## 2026-12-14: daily ParkMath data check (read-only, 0 changed)

Judged on the rolling branch `freshness/rolling-2026-12-04`. No dataset value changed and no `verifiedAt` was bumped.

- **Staleness (46-day threshold):** only `parking:teesside` (verified 2026-10-07, now 68 days). Every other ParkMath drop-off, parking, lounge and Priority Pass record is 24 days old or newer (oldest 2026-11-20).
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ via r.jina.ai. It still shows only the drop-off table (0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour) and the £5-spend free-parking offer. There is still no turn-up-and-park table to check 8200 / 10500 / 21000 against. Value kept, not re-stamped.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes, £100 enforcement charge. Matches. Not re-stamped (verified 2026-11-20).
- **Heathrow** drop-off page still states £7 per entry to a terminal drop-off zone, PCN £80 / £40. Matches `drop-off:heathrow`.
- **Gatwick** drop-off page (read today, no block page) still states "£10 for 10 minutes". Matches `drop-off:gatwick`.
- **Stansted** pick-up/drop-off page: today's plain r.jina.ai render did not include the Express Set Down price table (only the separate Short Stay pick-up/drop-off car-park table, £13 for 30 minutes up to £38 for 4 hours, which is not the `drop-off:stansted` record). Set Down last confirmed 2026-12-12; not due; no change.
- **pendingSince:** only the BA and Emirates baggage pages (RoamMath, out of daily scope).
- **News sweep:** `watchdog:news` returned `changed: [], errors: []` (known blind).
  - Newsrooms read directly. No fee, parking-tariff or drop-off change in any item new since 12 Dec:
    - Leeds Bradford (10 Dec: legal-team award)
    - Belfast International (9 Dec: ACA Level 4 accreditation; 3 Dec: Translink Air Xpress buses)
    - Belfast City (8–9 Dec: Christmas readiness, aviation development team)
    - East Midlands and Manchester (8–11 Dec passenger/festive items, already noted)
  - Highway works (out of scope, unchanged): Exeter M5 closure 24–26 Dec, Liverpool A561 night closures.
  - Not readable today: Glasgow, Edinburgh and Birmingham newsrooms (near-empty pages via r.jina.ai); Luton's dropping-off page rendered only its cookie banner. None of their fee records is due.

## 2026-12-15: daily ParkMath data check (read-only, 0 changed)

Judged on the rolling branch `freshness/rolling-2026-12-04`, after merging `origin/main` (PRs #109–#111: pick-up guidance, penalty triggers, price bands in `drop-off-fees.json` 1.6.0). No dataset value changed and no `verifiedAt` was bumped by this run.

- **Staleness (46-day threshold):** only `parking:teesside` (verified 2026-10-07, now 69 days). Every other ParkMath drop-off, parking, lounge and Priority Pass record is from 2026-11-20 or later.
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ via r.jina.ai. It still shows only the drop-off table (0–10 minutes £2.50, 10–60 minutes £5.00, then £7 per hour) and the £5-spend free-parking offer. No turn-up-and-park table to check 8200 / 10500 / 21000 against. Value kept, not re-stamped.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay "Turn up & park price" up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, £100 enforcement charge past 10 minutes (£60 within 14 days). Matches. Its `verifiedAt` on this branch is now 2026-12-14 (carried in from main); not re-stamped by this run.
- **Heathrow** drop-off page still states £7 each time a vehicle enters a terminal drop-off zone, PCN £80 / £40. Matches `drop-off:heathrow`.
- **Gatwick** drop-off page: today's r.jina.ai render carried only the navigation (premium-services prices), not the drop-off fee. Last confirmed 2026-12-14; not due; no change.
- **Stansted** pick-up/drop-off page: the render again showed only the Short Stay pick-up table (£13 up to 30 minutes, £21 up to 1 hour, £25 up to 2 hours, £38 up to 4 hours), which matches the record's `pickUp.summary`, and the £100 / £60 PCN. The Express Set Down price table was not in the render. Not due; no change.
- **pendingSince:** only the BA and Emirates baggage pages (RoamMath, out of daily scope).
- **News sweep:** `watchdog:news` returned `changed: [], errors: []` (known blind).
  - Newsrooms read directly. The only item new since 14 Dec is Aberdeen (14 Dec: ABZ Propeller Fund final 2026 grants), which is out of scope. No fee, parking-tariff or drop-off change anywhere.
  - Highway works (out of scope, unchanged): Exeter M5 closure 24–26 Dec, Liverpool A561 night closures.
  - Not readable today: Glasgow, Edinburgh, Birmingham and Newcastle newsrooms (near-empty pages via r.jina.ai); London City, Southampton and Southend newsroom renders had no dated headlines. None of their fee records is due.

## 2026-12-16: daily ParkMath data check (read-only, 0 changed)

Judged on the rolling branch `freshness/rolling-2026-12-04` (already up to date with `origin/main`). No dataset value changed and no `verifiedAt` was bumped.

- **Staleness (46-day threshold):** only `parking:teesside` (verified 2026-10-07, now 70 days). Every other ParkMath drop-off, parking, lounge and Priority Pass record is from 2026-11-20 or later.
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ via r.jina.ai. Still only the drop-off table (£2.50 / £5.00 / £7 per hour) and the £5-spend free-parking offer; no turn-up-and-park table to check 8200 / 10500 / 21000 against. Value kept, not re-stamped.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay £50.00 / £80.00 / £120.00 / £160.00, then £40.00 per day. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, £100 enforcement charge past 10 minutes (£60 within 14 days). Matches. (The page's "£7.00 for 0-5 minutes" line applies to black-taxi drivers only.) Not re-stamped (verifiedAt 2026-12-14).
- **Heathrow** drop-off page: £7 each time a vehicle enters a terminal drop-off zone, PCN £80 / £40. Matches.
- **Gatwick** drop-off page: "£10 for 10 minutes", £1 per additional minute up to 20 minutes, £30 daily maximum. Matches. (An older image alt text on the page still mentions "£7"; the body text is current.)
- **Stansted**: render showed the Short Stay pick-up table (£13 / £21 / £25 / £38) and £100 / £60 PCN, matching the record's `pickUp`; Set Down table not in render. Not due.
- **pendingSince:** only the BA and Emirates baggage pages (RoamMath, out of daily scope).
- **News sweep:** `watchdog:news` returned `changed: [], errors: []` (known blind). Newsrooms read directly; items new since 15 Dec are all out of scope:
  - Bristol (15 Dec: Christmas passenger numbers)
  - East Midlands (15 Dec: air cargo at Christmas)
  - Manchester (15 Dec: new T3 Italian restaurant)
  - Highway works unchanged (Exeter M5 24–26 Dec, Liverpool A561 nights).
  - Not readable today: Glasgow, Edinburgh, Birmingham and Newcastle newsrooms (near-empty pages). None of their fee records is due.

## 2026-12-17: daily ParkMath data check (read-only, 0 changed)

Judged on the rolling branch `freshness/rolling-2026-12-04` (already up to date with `origin/main`). No dataset value changed and no `verifiedAt` was bumped.

- **Staleness (46-day threshold):** only `parking:teesside` (verified 2026-10-07, now 71 days). Every other ParkMath drop-off, parking, lounge and Priority Pass record is from 2026-11-20 or later.
  - Re-read https://www.teessideinternational.com/teesside-airport-parking/ via r.jina.ai. Still only the drop-off table (0–10 minutes £2.50, 10 to 60 minutes £5.00, £7 per hour thereafter) and the £5-spend free-parking offer; no turn-up-and-park table to check 8200 / 10500 / 21000 against. Value kept, not re-stamped.
- **Standing target parking:newcastle** (https://www.newcastleairport.com/car-parking/car-parking-options/, via r.jina.ai): Long Stay up to 24 hours £50.00, 2 days £80.00, 3 days £120.00, 4 days £160.00, then £40.00 per day or part. Matches. Not re-stamped (verified 2026-11-20).
- **Standing target drop-off:london-city** (https://www.londoncityairport.com/parking/drop-off, via r.jina.ai): 0–5 minutes £8.00, then £1 per minute, maximum stay 10 minutes, £100 enforcement charge past 10 minutes (£60 within 14 days). Matches. (The "£7.00 for 0-5 minutes" line applies to black-taxi drivers only.) Not re-stamped (verifiedAt 2026-12-14).
- **Heathrow** drop-off page: £7 each time a vehicle enters a terminal drop-off zone, PCN £80 / £40. Matches.
- **Gatwick** drop-off page: "£10 for 10 minutes", £1 per additional minute up to 20 minutes, £30 daily maximum. Matches.
- **Stansted**: render showed the Short Stay pick-up table (£13 / £21 / £25 / £38) and £100 / £60 PCN, matching the record's `pickUp`; Set Down table not in render. Not due.
- **pendingSince:** only the BA and Emirates baggage pages (RoamMath, out of daily scope).
- **News sweep:** `watchdog:news` returned `changed: [], errors: []` (known blind). Newsrooms read directly; items new since 16 Dec are all out of scope:
  - Aberdeen (16 Dec: Christmas passenger numbers)
  - Manchester (16 Dec: winter-sun fares)
  - Southampton (16 Dec: festive destinations)
  - Teesside (16 Dec: destination blog posts)
  - Highway works unchanged (Exeter M5 24–26 Dec, Liverpool A561 nights).
  - Newcastle's newsroom was readable today (r.jina.ai browser engine): latest item 4 Dec, nothing in scope.
  - Not readable today: Edinburgh and Birmingham (bot wall), Glasgow, Luton, Cardiff and Liverpool (render carried no headlines). None of their fee records is due.

## 2026-12-27 freshness sweep (rolling PR cycle from 2026-12-04)

Three pre-book snapshots dated 2026-10-07 had passed 46 days. parking-tariffs.json 1.3.6 -> 1.3.7.

- **Manchester** (https://www.manchesterairport.co.uk/parking/turn-up-and-park/, direct curl): "JetParks From £57.99 (8 days)", was £54.99. Gate tariff unchanged: £63.40 up to 24 hours and each 24 hours after.
- **Stansted** (https://www.stanstedairport.com/parking/long-stay/, direct curl): "Prices from £59.99 (8 day stay in March 2027)", was £49.99 for a January 2027 sample. Mid Stay gate tariff unchanged at £48 (https://www.stanstedairport.com/parking/turn-up-and-park/).
- **Aberdeen** (in-app browser): "1-week Long Stay parking starts at £49.99". Turn-up table £80 / £125 for 3 / 7 days, then £10 per day. Both unchanged.
- **Newcastle** (standing target, jina browser): Long Stay £50 / £80 / £120 / £160, then £40 per day. Unchanged and re-stamped.
- **London City drop-off** (standing target, in-app browser; jina returned a Cloudflare page): "0 - 5 minutes £8.00", "£1 per minute thereafter", "Maximum stay 10 minutes". Matches. Not re-stamped (verified 2026-12-14; the penalty amount was not in today's read).
- **Teesside parking** is no longer in the dataset (main, #112), so it is no longer flagged.

## 2026-12-29 — daily ParkMath check (parking-tariffs v1.3.8, Birmingham only)

- **birmingham** (https://www.birminghamairport.co.uk/parking/turn-up-prices/, in-app browser): Car Park 7
  up to 24 hours £51.00, then £44.00 per day. Stored 3/7/14-day totals (£139 / £315 / £623) still follow.
  Unchanged, re-stamped 2026-12-29.

## 2026-12-30 — daily ParkMath check (parking-tariffs v1.3.9, Bristol and Leeds Bradford)

- **bristol** (https://www.bristolairport.co.uk/parking/parking-prices/, jina browser): Silver Zone gate £100 / £135 /
  £170 for 3 / 4 / 5 days, then £35 per day. Unchanged, with no January change listed. Re-stamped 2026-12-30.
  Short Stay, not in the dataset, rises on 4 January 2027 for stays up to 12 hours (0–15 min £8.50 to £10).
- **leeds-bradford** (https://www.leedsbradfordairport.co.uk/parking, in-app browser): Long Stay £57 first day, then
  £18 per additional day. Stored totals (£93 / £165 / £291) still follow. Unchanged, re-stamped 2026-12-30.
- **Newcastle** (standing target; jina): Long Stay £50 / £80 / £120 / £160, then £40 per day. Matches. Not
  re-stamped (verified 2026-12-27).

## 2027-01-01 — daily ParkMath check (lounges v1.1.5, Manchester; Belfast International parking found changed, not stored)

- **lounges:manchester** (https://escapelounges.com/uk/airport-lounges/, direct curl, read twice): "Manchester Terminal 2 -
  Escape Lounges From £32.99 per person" (was £36.99) and "Manchester Terminal 3 – Escape Lounges From £27.99 per person"
  (was £31.99). Stored and re-stamped 2027-01-01. Priority Pass flags were not re-checked. The same page still shows
  Stansted £28.99, Edinburgh £36.99 and Bristol £39.99 / £35, all as stored (not re-stamped).
- **parking:belfast-international — CHANGED, NOT STORED** (https://www.belfastairport.com/parking/long-stay-car-park, jina
  browser, read twice, once uncached). "Long Stay Pricing", gate rate: one to eight days £32 / £48 / £60 / £70 / £80 / £90 /
  £100 / £112, then + £10.00 per day. Was £30 / £45 / £55, then + £10. New totals: 3 days £60, 7 days £100 (both published),
  14 days £172 (112 + 6x10). `apps/parkmath/tests/parking-vs-drop-off-content.test.ts:275` asserts the old 7-day figure
  (9500), so storing the new one fails the gate, and that test is outside this routine's bounds. Record left as it was,
  including its 2026-11-23 stamp.
- **Newcastle** (standing target; jina browser, car-parking-options page): Long Stay £50 / £80 / £120 / £160, then £40 per
  day. Matches. Not re-stamped (verified 2026-12-27). The pick-up/drop-off page's £50 / £90 / £130 / £170 table is Short
  Stay 2, a different car park.
- Lounges listed but not stored: "No1 Lounge at Heathrow T2, Prices from: £42" (no1lounges.com/locations/london-heathrow/)
  and a No1 Lounge from £38.00 on Luton's lounge page. Priority Pass acceptance not checked, so neither was added.
- Parking prices not read: Edinburgh, Glasgow, Birmingham, Leeds Bradford.
- Gate prices that also match, not re-stamped: Heathrow, Gatwick, Manchester, Stansted pre-book, Luton, Liverpool,
  Prestwick, Aberdeen, Exeter P2.
