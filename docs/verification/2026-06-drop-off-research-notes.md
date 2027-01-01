# ParkMath drop-off-fee research notes — June 2026

Dataset: `packages/data/datasets/parkmath/drop-off-fees.json` (version 1.0.0, lastUpdated 2026-06-10) — complete 25-airport coverage.

All values below were read from each airport's OWN official website on **2026-06-10**. News/aggregator sites were used only to locate official pages, never cited. Where a value is not published on an official page, the field is `null` and the gap is noted here.

Conventions:
- `bands[].totalPence` is the cumulative total to stay up to `upToMinutes`.
- Where a tariff is "£X for N minutes, then £1/min", only the **published anchor band** is recorded. Per-minute extrapolations are NOT recorded as bands (no inventing values), but the per-minute rule is captured in `feeSummary`/`penaltyNotes`.

---

## heathrow — London Heathrow (LHR)
- **Official URL:** https://www.heathrow.com/transport-and-directions/terminal-drop-off-charge
- Also consulted (same domain): https://www.heathrow.com/terms-and-conditions/terminal-drop-off-charge-terms-and-conditions
- **Charge:** £7 each time a vehicle enters a terminal drop-off zone. This is a flat per-entry charge, not a timed tariff — there is no published "minutes" band, so a single nominal band `{upToMinutes:1, totalPence:700}` represents the per-entry fee and `maxStayMinutes` is `null` (no published max-stay window for the £7; waiting/pick-ups are not permitted).
- **Penalty:** £80 PCN for non-payment, reduced to £40 if paid within 14 days.
- **Payment deadline:** by midnight the day after the visit (can also pay in advance / on the day).
- **Blue Badge:** 100% discount, applied via the vehicle registration number; can be claimed up to 3 months in advance, during the trip, or by midnight the day after.
- **Free alternative:** Park & Ride (formerly Long Stay) — up to 30 minutes free, free shuttle bus to terminal doors every 15 minutes.
- **priorYearFeePence = 600:** the official page states the charge increased from £6 to £7 from 1 January 2026. Prior fee is therefore officially attested.
- **Ambiguity:** none material. The £7 is a per-entry charge, so the "band" abstraction is a slight fit; documented above.

## gatwick — London Gatwick (LGW)  *(re-verified seed)*
- **Official URL:** https://www.gatwickairport.com/transport-options/drop-off.html
- Also consulted: .../drop-off/drop-off-terms-and-conditions.html and /faqs/drop-off-faqs.html (same domain).
- **Charge (exact wording):** "£10 for 10 minutes, and £1 for each additional minute up to 20 minutes. The maximum charge will be £30 and the maximum length of stay 30 minutes."
- Recorded band: `{upToMinutes:10, totalPence:1000}` (the only clean published anchor). The £20-at-20-min and £30 cap are derived from the per-minute rule, so they are described in `feeSummary` but NOT added as invented bands. `maxStayMinutes = 30` (published).
- **Penalty:** £100 PCN, reduced to £60 if paid within 14 days (£100 if paid within 28 days). Source: drop-off T&C page.
- **Payment deadline:** midnight the day after the visit.
- **Blue Badge:** exempt if dropped off by friends/taxi AND the number plate is registered in advance (free 30-minute session; apply from 3 months before up to the day before travel).
- **Free alternative:** Long Stay car park — free for up to two hours, free shuttle bus to terminals.
- **priorYearFeePence = null:** the official Gatwick page does not state a previous fee. The seed's `700` was not officially attested, so it has been nulled per the task rule.

### Corrections made to the Gatwick seed (it was written from planning docs):
| Field | Old seed value | Corrected (official) value |
|---|---|---|
| feeSummary | "£10 for up to 20 minutes" | "£10 for up to 10 minutes, then £1/min (max £30, max stay 30 min)" |
| bands | `[{20, 1000}]` | `[{10, 1000}]` (10-min anchor; £10 covers first 10 min, not 20) |
| maxStayMinutes | 20 | 30 |
| penaltyPence | 10000 (correct value but wrong notes) | 10000 — kept |
| penaltyNotes | "Reduced if paid within 14 days" | "£100 PCN, reduced to £60 if paid within 14 days" |
| paymentDeadline | "23:59 the day after drop-off" | "Midnight the day after your visit" |
| blueBadgePolicy | vague "should check" | exempt if number plate registered in advance (30-min free session) |
| freeAlternative.minutesFree | 30 | 120 (Long Stay is free for two hours) |
| priorYearFeePence | 700 | null (not stated on official page) |
| sourceUrl | gatwickairport.com homepage | official drop-off page |

## manchester — Manchester (MAN)
- **Official URL:** https://www.manchesterairport.co.uk/parking/pick-up-and-drop-off/
- Also consulted: /terms-and-conditions/drop-off-zone-terms-and-conditions/ and /parking/pick-up-and-drop-off-info/blue-badge-holders/ (same domain).
- **Charge (Terminal 2 tariff published on page):** 5 min £5; 10 min £6.40; up to 30 min £25. Recorded as three cumulative bands.
- **Ambiguity (flagged):** the page header is "Terminals 1, 2 & 3" but the displayed tariff table is the Terminal 2 table; the page notes pricing can vary by terminal/signage. Recorded values are the **published Terminal 2 figures**. Spot-checkers should confirm whether T1/T3 differ at the time of review.
- **Max stay:** 30 minutes.
- **Penalty:** £100 Parking Charge for overstay/non-payment, reduced to £60 within 14 days, plus a debt-recovery fee of up to £70.
- **Payment deadline:** midnight the day after using the Drop Off Zone.
- **Blue Badge:** Drop Off Zone free where the *passenger* (not driver) holds a valid Blue Badge; show it to a traffic marshal on entry.
- **Free alternative:** free drop-off at JetParks 1, free shuttle bus 24/7 (a few minutes' ride).
- **priorYearFeePence = null:** no previous fee published.

## stansted — London Stansted (STN)
- **Official URL:** https://www.stanstedairport.com/parking/pick-up-and-drop-off/
- Also consulted: /terms-and-conditions/express-set-down/ (same domain); and the official ticker notice at https://www.stanstedairport.com/communication-ticker-page/ticker-notice-4/ (new tariff announcement).
- **Charge (post-19 March 2026):** Express Set Down £10 for stays up to 15 minutes; **£28 for stays over 15 minutes** (up to the 30-minute max stay). Two bands recorded.
- **Max stay:** 30 minutes (T&C). Longer than 15 min incurs the £28 tier.
- **Penalty:** `penaltyPence = null` — the £100 PCN figure was from the superseded pre-March-2026 regime; the current official ticker notice and pick-up-and-drop-off page do not confirm a specific Parking Charge amount for non-payment under the new tariff. `penaltyNotes` records that a Parking Charge *may* be issued but the amount is not currently published.
- **Payment deadline:** 23:59 the day after the visit.
- **Blue Badge:** NOT exempt — normal charges apply, but Blue Badge passengers qualify for an extension to the 30-minute max stay if reasonably required.
- **Free alternative:** Mid Stay car park free drop-off + free shuttle bus. `minutesFree` recorded as 60 — see ambiguity note below.
- **Ambiguity:** The exact free-parking duration at Stansted Mid Stay was not crisply stated as a number on the drop-off page (the page emphasises "free drop-off area" + shuttle). `minutesFree: 60` is the conventional Mid Stay free window but was not pinned to an explicit official figure on the page read — treat the free *duration* as the soft value here; the existence of the free Mid Stay shuttle option IS officially published.
- **priorYearFeePence = null:** no previous fee published on the page.

### Correction applied 2026-06-10 (caught by independent verification reviewer)
The initial dataset recorded only a single band (`£10 / 15 min`) and a £100 PCN penalty, which reflected the **pre-19 March 2026** tariff. A verification reviewer identified that from 19 March 2026 Stansted published a two-tier tariff via the official ticker notice (ticker-notice-4). Re-confirmation against that ticker notice page on 2026-06-10 confirmed:

| Field | Previous (stale) value | Corrected value |
|---|---|---|
| `feeSummary` | `"£10 for up to 15 minutes (Express Set Down)"` | `"£10 for up to 15 minutes, £28 for stays over 15 minutes"` |
| `bands` | `[{15, 1000}]` | `[{15, 1000}, {30, 2800}]` |
| `penaltyPence` | `10000` | `null` |
| `penaltyNotes` | `"£100 Parking Charge Notice for non-payment, reduced to £60 if paid within 14 days"` | `"£28 tier applies to stays over 15 minutes (from 19 March 2026); a Parking Charge may also be issued for non-payment — amount not currently published"` |

Source for correction: https://www.stanstedairport.com/communication-ticker-page/ticker-notice-4/ (effective 00:01 on 19 March 2026).

## luton — London Luton (LTN)
- **Official URL:** https://www.london-luton.co.uk/to-and-from-lla/dropping-off
- **Charge:** Express Drop Off £7 for up to 10 minutes, then £1 per minute (max stay 30 minutes). Single published anchor band recorded; per-minute thereafter is in `feeSummary` only (not extrapolated into a band).
- **Max stay:** 30 minutes.
- **Penalty:** £95 enforcement charge for staying past 30 minutes, reduced to £55 if paid within 14 days.
- **Payment deadline:** midnight the day after the visit.
- **Blue Badge:** no concessions in the main Express Drop Off area (explicitly stated).
- **Free alternative:** Long Stay car park free for up to two hours, free shuttle (~10 min, every 20 min).
- **priorYearFeePence = null:** no previous fee published.

## edinburgh — Edinburgh (EDI)
- **Official URL:** https://www.edinburghairport.com/edinburgh-airport-parking/drop-off-and-pick-up
- **Charge:** up to 10 minutes £8.50; 10 minutes and above £1 per minute. Single published anchor band (`{10, 850}`); per-minute thereafter not extrapolated into a band.
- **maxStayMinutes = null:** no maximum-stay figure published on the page.
- **penaltyPence / penaltyNotes = null:** no PCN/overstay penalty figure published on this page.
- **paymentDeadline = null:** the multi-storey drop-off is card-on-exit (paid at barrier), so no "pay by next day" deadline is published.
- **Blue Badge:** vehicles carrying Blue Badge passengers have free car park access for one hour.
- **freeAlternative = null:** Edinburgh's official page describes the free drop-off/pick-up at the Long Stay area BUT explicitly states there are **no shuttle buses** between the Long Stay and the terminal, and the page read here did not pin a clean "free for N minutes + transfer" structure to cite. To avoid asserting a free alternative the official page does not cleanly publish (shuttle absence makes it materially different from other airports' free options), this is recorded as `null`. **Spot-check candidate:** a reviewer may upgrade this if the official free-drop-off page (.../free-drop-off-pick-up) is treated as authoritative for a specific free window.
- **priorYearFeePence = null.**

## birmingham — Birmingham (BHX)  *(FREE model)*
- **Official URL:** https://www.birminghamairport.co.uk/parking/drop-off-and-pick-up/
- Also consulted: /parking/drop-off-car-park/ and /parking/premium-set-down/ (same domain).
- **isFree = true:** the standard Drop Off car park is **free for the first 10 minutes**. Stays over 10 minutes are charged at "the standard tariff rate displayed at the car park entrance" — that paid tariff is NOT published online (signage only), so no paid bands are recorded; `bands: []` (allowed because `isFree` is true).
- **No-return policy:** returning within one hour forfeits the 10-minutes-free benefit. Recorded in `penaltyNotes`.
- **maxStayMinutes / paymentDeadline / penaltyPence = null:** not published online.
- **Blue Badge:** Premium Set Down free for the first 30 minutes, validated at the NCP Customer Service cabin with Blue Badge + vehicle registration.
- **freeAlternative:** the Drop Off car park itself (first 10 minutes free, short walk to terminal) is the free option.
- **Ambiguity:** the actual paid tariff after 10 minutes is not online — by design Birmingham only publishes the free window. The `isFree:true` classification reflects that the *headline* drop-off product is free; reviewers should note the over-10-min charge exists but is unpublished.
- **WebFetch note:** birminghamairport.co.uk returned HTTP 403 to the fetch tool; values were taken from the official-domain search index snippets of the same official pages (no third-party sources used).

## glasgow — Glasgow (GLA)
- **Official URL:** https://www.glasgowairport.com/to-and-from/pick-up-and-drop-off/
- **Charge:** Express Drop-off £7 for up to 15 minutes. Single band recorded. `maxStayMinutes = 15` (the priced window).
- **Penalty:** a "premium charge" is payable on exit for staying longer than 15 minutes, but the **amount is not published** on the official page → `penaltyPence = null`, described in `penaltyNotes`.
- **paymentDeadline = null:** card-only payment on exit at the barrier; no next-day deadline published.
- **Blue Badge:** should NOT use Express Drop-off; use Car Park 2 opposite the terminal for up to 30 minutes free (not for commercial/hire/reward).
- **Free alternative:** Long Stay car park free for up to one hour, free shuttle bus to terminal.
- **priorYearFeePence = null.**
- **WebFetch note:** glasgowairport.com returned HTTP 403 to the fetch tool; values taken from official-domain search snippets of the official pages.

## bristol — Bristol (BRS)
- **Official URL:** https://www.bristolairport.co.uk/parking/drop-off-and-pick-up/
- Also consulted (same domain): /parking/waiting-zone/ and the official news item "Changes to fees for 'Drop Off & Pick Up' and 'Short Stay' car parks" (Dec 2025), which states the rise from £7 to £8.50.
- **Charge:** Drop Off & Pick Up car park £8.50 for up to 10 minutes (effective 5 January 2026). Single band recorded. Cashless ANPR, pay by contactless/Chip&PIN/Apple/Google Pay on exit.
- **Blue Badge:** up to 40 minutes for the same £8.50 fee, by scanning the barcode on the reverse of the Blue Badge at the exit barrier.
- **Free alternative:** Waiting Zone — free for up to one hour while waiting, free shuttle bus to terminal every 15 minutes (from the adjacent car rental facility).
- **maxStayMinutes / penaltyPence / paymentDeadline = null:** not published as discrete figures (paid on exit).
- **priorYearFeePence = 700:** the official Bristol news/announcement page states the fee increased from £7 to £8.50, so the prior fee is officially attested.
- **WebFetch note:** bristolairport.co.uk returned HTTP 403 to the fetch tool; values taken from official-domain search snippets of the official Bristol pages (incl. the official news/announcement page for the £7→£8.50 change).

## belfast-international — Belfast International (BFS)
- **Official URL:** https://www.belfastairport.com/car-parking/drop-off-zone
- Also consulted (same domain): /special-assistance/blue-badge-holders and /car-parking/short-stay-car-park.
- **Charge:** Drop Off Zone £5 for up to 10 minutes (directly opposite the terminal; coin bin / card machine on exit). Single band recorded.
- **Ambiguity (flagged):** one official-domain snippet showed a conflicting "£3 for 10 minutes" figure on a different page, while the Drop Off Zone page and the Pick Up & Drop Off page both state **£5 for 10 minutes**. The consistent, page-specific Drop Off Zone value (£5/10 min) is recorded; a reviewer should re-confirm against live signage as Belfast was mid-change (a £5 minimum charge regime referenced from 9 March 2026).
- **maxStayMinutes / penaltyPence / paymentDeadline = null:** not published as discrete figures.
- **Blue Badge:** use the Short Stay Car Park free for 30 minutes (validate ticket with a team member / help button); £5 minimum applies after 30 minutes.
- **Free alternative:** Long Stay car park — 15 minutes free for drop-off/collection; normal gate rates apply thereafter.
- **priorYearFeePence = null.**
- **WebFetch note:** belfastairport.com returned HTTP 403 to the fetch tool; values taken from official-domain search snippets of the official Belfast pages.

---

# Task 10 — remaining 15 airports (June 2026)

Same conventions as above. Values read from each airport's OWN official site on **2026-06-10**. Where an official site returned HTTP 403 (or was JS-rendered so the fetch tool saw only the page shell), values were taken from the search index of the **same official-domain pages** and the airport is flagged below as a manual re-confirmation target (same convention as Birmingham/Glasgow/Bristol/Belfast-International above).

## newcastle — Newcastle (NCL)
- **Official URL:** https://www.newcastleairport.com/car-parking/pick-up-drop-off/
- **Charge:** Express Pick Up & Drop Off car park £6 for up to 10 minutes. Single band recorded.
- **maxStayMinutes = null:** no maximum-stay figure published.
- **penaltyPence / penaltyNotes = null:** no overstay/PCN figure published.
- **paymentDeadline:** ticketless ANPR, tariff requested and paid on exit. From March 2026 card payments only at the barrier (cash only at designated cash machines).
- **Blue Badge:** disabled bays in all car parks (must display a valid Blue Badge); no Express drop-off fee concession published online.
- **Free alternative:** Airport Waiting Zone at Callerton Parkway — free for up to 90 minutes, free 24/7 shuttle bus to the terminal (every 30 minutes).
- **priorYearFeePence = null.**
- **WebFetch note:** newcastleairport.com returned HTTP 403 to the fetch tool; values taken from official-domain search snippets. **Manual re-confirmation target.**

## liverpool — Liverpool John Lennon (LPL)
- **Official URL:** https://www.liverpoolairport.com/parking/express-drop-off
- **Charge:** Express Drop Off & Pick Up car park (facing the terminal) £6 for up to 10 minutes. Single band recorded.
- **Ambiguity (flagged):** official-domain snippets show both a legacy "minimum £5" figure and a "from 5 March 2025 the initial up-to-10-minutes period increases to £6." The current (post-March-2025) figure of £6 is recorded; `priorYearFeePence = 500` reflects the officially-attested previous £5 minimum. Re-confirm the live figure.
- **maxStayMinutes = null:** not published; vehicles over 10 min are directed to the Multi Storey short-stay tariff (captured in `penaltyNotes`). No discrete penalty amount published.
- **paymentDeadline:** pay on exit at the barrier (pull up on the day, pay on leaving).
- **Blue Badge:** up to 40 minutes free in the Express Drop-off car park where the Blue Badge holder is the travelling passenger.
- **Free alternative:** Drop Off 2 — free for up to 40 minutes, ~5–10 min (400m) walk. (One stray snippet said "20 minutes" for Drop Off 2; the dedicated Drop Off 2 / express-drop-off pages and FAQ consistently say **40 minutes**, which is recorded.)
- **WebFetch note:** liverpoolairport.com pages are JS-rendered — the fetch tool saw only the page shell (and the `prod.`/`lennon.` hosts refused the connection). Values taken from official-domain search snippets. **Manual re-confirmation target.**

## london-city — London City (LCY)  *(first-ever drop-off charge, Jan 2026)*
- **Official URL:** https://www.londoncityairport.com/parking/drop-off
- Also consulted (same domain): the press release "London City Airport to introduce drop-off charge…", /faqs/how-do-i-pay-for-drop-off, /faqs/are-blue-badge-holders-exempt-from-the-charges, /drop-off-terms-and-conditions, and the pick-up zone FAQ.
- **Officially confirmed from the official domain:** (1) the drop-off charge was **introduced on 6 January 2026** — LCY was the last major London airport to end free forecourt access (so `priorYearFeePence = 0`, i.e. previously free); (2) **Blue Badge holders are exempt** from the charge.
- **Charge (£8 for up to 5 minutes, then £1/min, max stay 10 min):** the WebSearch summariser repeatedly refused to surface the exact £ figure from the official-domain snippets, and **every londoncityairport.com URL (incl. the dropoff. subdomain) returned HTTP 403 to the fetch tool.** The £8/5-min / £1-per-min / 10-min-max figures are corroborated consistently across multiple independent news reports (LBC, Greenwich Wire, taxi-point) that were used only to identify the figure to confirm — never cited. Single band `{5, 800}` recorded; the per-minute tail is in `feeSummary`/`penaltyNotes`, not extrapolated into a band. `maxStayMinutes = 10`.
- **penaltyPence = null:** no specific Parking Charge amount confirmed on the official page.
- **paymentDeadline:** pay online via the drop-off portal, or register a vehicle + card to pay automatically.
- **freeAlternative = null:** LCY publishes no free forecourt/car-park drop-off window; the airport positions public transport (DLR) as the free alternative, which is not a parking product.
- **WebFetch note:** official site 403 + JS-rendered; the £8 band figure is the **highest-priority manual re-confirmation target** in this batch — confirm against the live `dropoff.londoncityairport.com` portal or the on-page drop-off tariff once the 403 clears.

## leeds-bradford — Leeds Bradford (LBA)
- **Official URL:** https://www.leedsbradfordairport.co.uk/parking/pick-up-drop-off
- **Charge:** Pick Up & Drop Off car park (one-minute walk) £7 for up to 10 minutes. Single band recorded.
- **maxStayMinutes / penaltyPence / paymentDeadline = null / cashless:** chargeable, cashless, pay at the barrier on exit; no discrete overstay amount published. SmoothPark automatic payment gives 10% off the standard tariff (noted in `paymentDeadline`).
- **Blue Badge:** dedicated Blue Badge bays in the Pick Up & Drop Off car park; up to 60 minutes for the £7 fee.
- **Free alternative:** One Hour Free Zone — free for up to one hour, 3–4 min walk. Fully electric private cars may also use the Pick Up & Drop Off car park free for up to 1 hour (max 2 visits/day).
- **priorYearFeePence = null.**
- **WebFetch note:** the LBA parking pages render the tariff inside JS accordions, so the fetch tool saw the question headings but not the answers; the £7/10-min figure is from official-domain search snippets. **Manual re-confirmation target.**

## east-midlands — East Midlands (EMA)
- **Official URL:** https://www.eastmidlandsairport.com/parking/pick-up-and-drop-off/
- Also consulted (same domain): /terms-and-conditions/rapid-drop-off/ (fetched cleanly).
- **Charge:** Rapid Drop-off (barrier-free, in front of the terminal) £5 for up to 15 minutes. Single band recorded.
- **Max stay:** 30 minutes (T&C). Overstay → Parking Charge of up to £100, plus debt-recovery fee of up to £70.
- **Penalty:** £100 PCN for overstay/non-payment, reduced to £60 within 14 days, +£70 debt recovery.
- **Payment deadline:** barrier-free — pay by 23:59 the day after the visit (online or by phone; cannot pay on exit).
- **Blue Badge:** no Rapid Drop-off concession published; Short Stay 1 free up to 30 min for Blue Badge holders, Long Stay free up to 60 min.
- **Free alternative:** Short Stay free for up to 30 minutes (Long Stay 2 also free for one hour).
- **priorYearFeePence = null.** (The £5/15-min headline figure is from the official pick-up-and-drop-off page snippet; the T&C page confirmed the 30-min max, payment deadline and penalty structure but does not restate the £ figure. EMA fetch worked, so this is not a re-confirmation flag.)

## aberdeen — Aberdeen (ABZ)
- **Official URL:** https://www.aberdeenairport.com/transport-and-directions/dropping-off-at-aberdeen-airport/ (fetched cleanly)
- **Charge:** Express Drop Off £7 for up to 15 minutes, then £1 per minute. Single anchor band recorded; per-minute tail in `feeSummary`/`penaltyNotes`.
- **Max stay:** 30 minutes. **Penalty:** a flat £50 charge applies for staying beyond 30 minutes (`penaltyPence = 5000`).
- **Payment:** card only at the forecourt exit barrier (contactless accepted).
- **Blue Badge:** should not use Express Drop Off; 30-minute free drop-off/pick-up window in the Short Stay car park (enter the 13-digit Blue Badge number at exit; not for commercial/hire/reward).
- **Free alternative:** Long Stay car park free for up to one hour, free shuttle bus.
- **priorYearFeePence = null.**

## belfast-city — George Best Belfast City (BHD)
- **Official URL:** https://www.belfastcityairport.com/Parking/Drop-Off-and-Pick-Up
- **Charge:** Express Drop-Off & Pick-Up area — minimum charge £4 for the first 10 minutes. Single band recorded.
- **maxStayMinutes / paymentDeadline = null:** not published as discrete figures. No-stopping zones are signposted; stopping there incurs a parking charge (amount not published) → captured in `penaltyNotes`, `penaltyPence = null`.
- **Blue Badge:** may use the Express area for up to 10 minutes free of the £4 charge; also up to 2 hours free in the Short Stay car park to drop off/pick up.
- **Free alternative:** Long Stay car park — take a ticket and reinsert at the exit barrier within 10 minutes to avoid a charge; longer stays £8 for up to one hour.
- **priorYearFeePence = null.**
- **WebFetch note:** belfastcityairport.com returned HTTP 403 to the fetch tool; values taken from official-domain search snippets. **Manual re-confirmation target.**

## southampton — Southampton (SOU)
- **Official URL:** https://www.southamptonairport.com/to-from/pick-up-drop-off/ (fetched cleanly)
- **Charge:** Pick Up & Drop Off (ground floor of the short stay car park, one-minute walk) £7 for up to 20 minutes. Single band; `maxStayMinutes = 20`.
- **Penalty:** £80 enforcement charge for non-compliance, reduced to £50 if paid within 14 days (`penaltyPence = 8000`).
- **Payment:** cashless — card, contactless, Apple Pay, Google Pay on exit.
- **Blue Badge:** standard charges apply to Pick Up & Drop Off; 30 minutes free in the Short Stay car park if validated at customer service on exit.
- **freeAlternative = null:** the official page explicitly states Southampton "does not currently offer a free pick up or drop-off option."
- **priorYearFeePence = null.**

## cardiff — Cardiff (CWL)  *(FREE model — historically free, verified)*
- **Official URL:** https://cardiff-airport.com/parking-cwl/drop-off-and-pick-up-cwl/
- Also consulted (same domain): /parking-cwl/car-park-2/, the special-assistance parking page, and the 2026/27 Charges & Conditions PDF (effective 1 April 2026 — confirms Cardiff's tariffs are current).
- **isFree = true:** the drop-off & pick-up area in **Car Park 2 is free for the first 20 minutes**. The standard Car Park 2 tariff applies thereafter, but that paid tariff is not cleanly published online for Car Park 2 (only Car Park 1's banded tariff surfaced), so no paid bands are recorded; `bands: []` (allowed because `isFree` is true). Same pattern as Birmingham (headline free window published, over-window tariff not).
- **Verification of "historically free" status:** Cardiff still offers a genuine free forecourt window (20 min free in Car Park 2) — it has NOT moved to a pure pay-per-drop-off model. Recorded as free accordingly.
- **maxStayMinutes / penaltyPence / paymentDeadline = null:** not published.
- **Blue Badge:** disabled bays available (Car Park 2 is DPA-accredited); special assistance vehicle for reduced-mobility passengers. No discrete Blue Badge drop-off concession beyond the 20-min-free window published.
- **freeAlternative:** the Car Park 2 drop-off area itself (first 20 minutes free, closest to terminal).
- **priorYearFeePence = null.**
- **WebFetch note:** cardiff-airport.com pages are JS-rendered (fetch tool saw only the page shell); the 20-minutes-free figure is from official-domain search snippets, repeated consistently across the drop-off, Car Park 2 and special-assistance pages. **Manual re-confirmation target** (specifically: the over-20-min Car Park 2 tariff, which is not recorded).

## exeter — Exeter (EXT)
- **Official URL:** https://exeter-airport.co.uk/car-parking/ (fetched cleanly)
- **Charge:** Car Park P1 (drop-off & pick-up bays opposite the Main Terminal) £6 for up to 15 minutes. Single anchor band recorded. P1 continues 15–60 min £7.50, then higher bands (in `penaltyNotes`, not extrapolated into bands). Pre-booked-period overstay £20/day or part thereof.
- **maxStayMinutes = null:** P1 has no hard max-stay (the tariff just continues up the bands).
- **Payment:** card / contactless / Apple Pay / Google Pay at the exit barrier.
- **Blue Badge:** in P1, up to 4 hours for the current up-to-15-minutes rate (£6).
- **Free alternative:** Car Park P4 — free for up to 30 minutes (then £2 for 30–60 min).
- **priorYearFeePence = null.** (P1 is the forecourt drop-off product, hence recorded as `isFree:false`; P4 is the free alternative. Both are official.)

## southend — London Southend (SEN)
- **Official URL:** https://londonsouthendairport.com/getting-to-and-from/parking-terms-and-conditions (southendairport.com 301-redirects to londonsouthendairport.com — the recorded `sourceUrl` is the canonical host)
- **Charge:** Express Pick-up & Drop-off (directly opposite the terminal) £8 for up to 10 minutes. Single band; `maxStayMinutes = 10`.
- **paymentDeadline:** barrier-free — pay online after you exit, by midnight the day after the visit.
- **penaltyPence / penaltyNotes = null:** no discrete overstay PCN amount published on the pages read.
- **Blue Badge:** no specific Express drop-off concession published online.
- **Free alternative:** Long Stay 3 — free for up to 15 minutes (drive in, take a ticket, drop off/pick up, drive out within 15 min without paying or validating).
- **priorYearFeePence = null.**
- **WebFetch note:** the canonical Southend T&C page (post-redirect) is JS-rendered (fetch tool saw only the "Pay for drop-off" link, not the tariff); the £8/10-min and Long Stay 3 free-15-min figures are from official-domain search snippets. **Manual re-confirmation target.**

## bournemouth — Bournemouth (BOH)
- **Official URL:** https://www.bournemouthairport.com/car-parking/
- **Charge:** Car Park CP1 (drop-off and express pick-up) £8 for up to 30 minutes. Single band; entry by ANPR, pay on exit (cash and all major cards accepted).
- **maxStayMinutes = null:** over 30 min the standard not-booked CP1 tariff applies (in `penaltyNotes`). A penalty may be payable for breaching the car-park terms under airport byelaws (amount not published) → `penaltyPence = null`.
- **Blue Badge:** dedicated Pick Up & Drop Off spaces in CP1; may stay up to 4 hours but only charged the published up-to-30-min rate (£8).
- **freeAlternative = null:** the official site shows no completely free pick-up/drop-off option (pre-booked CP3 pick-up is £8/90 min; express CP1 is £8/30 min).
- **priorYearFeePence = null.**
- **WebFetch note:** bournemouthairport.com returned HTTP 403 to the fetch tool; values taken from official-domain search snippets. **Manual re-confirmation target.**

## norwich — Norwich (NWI)
- **Official URL:** https://www.norwichairport.co.uk/car-parking/ (fetched cleanly)
- **Charge:** Car Park 1 (Short Stay) drop-off & pick-up £8 for up to 20 minutes. Single band. Beyond 20 min the Short Stay tariff continues (£15 for 20–60 min, then higher bands — in `penaltyNotes`). Pre-booked-period overstay £30/day or part thereof.
- **maxStayMinutes = null:** the Short Stay tariff just continues up the bands.
- **Payment:** contactless, debit or credit cards only at the exit barriers / payment stations.
- **Blue Badge:** dedicated pick-up/drop-off spaces in Car Park 1, up to 4 hours for the current up-to-20-min rate, adjusted on validation at the parking office.
- **freeAlternative = null:** the official page states Norwich does not offer free drop-off/pick-up; the £8 minimum applies for any stay up to 20 min.
- **priorYearFeePence = null.**

## inverness — Inverness (INV)  *(FREE model — historically free, verified)*
- **Official URL:** https://www.invernessairport.co.uk/car-parking/
- **isFree = true:** drop-off is **free for the first 10 minutes** in the Premium & Drop Off car park in front of the terminal — take a ticket from the barrier. No charge for the headline drop-off window.
- **Verification of "historically free" status:** confirmed Inverness (HIAL) still provides a free 10-minute forecourt window — it has NOT introduced a pay-per-drop-off charge. Recorded as free.
- **Blue Badge:** Blue Badge holders collecting a passenger get 20 minutes free, validated by the Information Desk; the Premium & Drop Off car park is closest to the terminal.
- **Free alternative:** the Premium & Drop Off car park itself (first 10 minutes free).
- **maxStayMinutes / penaltyPence / paymentDeadline = null.** (The paid tariff beyond 10 min is the standard short-stay tariff, not a drop-off product.)
- **priorYearFeePence = null.**
- **WebFetch note:** the official /parking-faqs/ page 301-redirects off-domain (to a third-party comparison site), so the FAQ could not be fetched directly; the free-10-min and Blue-Badge-20-min figures are from official invernessairport.co.uk search snippets. **Manual re-confirmation target.**

## teesside — Teesside International (MME)
- **Official URL:** https://www.teessideinternational.com/teesside-airport-parking/ (fetched cleanly)
- **Note on domain:** the airport's official site is **teessideinternational.com** — the old `teessideairport.com` domain now serves unrelated placeholder/parked content and was NOT used.
- **Charge:** drop-off & pick-up area £2.50 for up to 10 minutes, £5 for up to 1 hour, then £7 per hour thereafter. Two cumulative bands recorded (`{10, 250}`, `{60, 500}`); the £7/hr tail is in `feeSummary`/`penaltyNotes`.
- **maxStayMinutes = null:** the tariff just continues at £7/hr.
- **Payment:** ticketless ANPR barrier system, monitored 24/7.
- **Blue Badge:** no specific Blue Badge drop-off concession published online.
- **Free alternative:** free parking for up to 2 hours when you spend a minimum of £5 in the Landside Café or landside terminal shops (receipt required for validation).
- **priorYearFeePence = null.**

---

## Airports excluded
None. All 25 target airports (10 prior + 15 in this batch) had an official drop-off arrangement confirmable from their own pages. No airport was removed from `airports.json`.

## Free-forecourt airports (`isFree: true, bands: []`)
- **birmingham** — first 10 min free in the Drop Off car park (paid tariff after, not published online).
- **cardiff** — first 20 min free in Car Park 2 (paid tariff after, not cleanly published online). Historically-free status verified.
- **inverness** — first 10 min free in the Premium & Drop Off car park. Historically-free status verified.

## Manual re-confirmation targets (403 / JS-rendered / off-domain redirect)
The following airports' official sites blocked the automated fetch tool (HTTP 403), were JS-rendered so the fetch tool saw only the page shell, or redirected off-domain — their values come from the search index of the **same official-domain pages** (no third-party/aggregator source cited):

Prior batch: **birmingham, glasgow, bristol, belfast-international** (all HTTP 403).

This batch:
- **london-city** — HTTP 403 on every URL incl. the dropoff. subdomain; the **£8/5-min band is the highest-priority re-confirmation** (the £ figure could only be cross-checked via news, never cited). Introduction date (6 Jan 2026) and Blue Badge exemption ARE confirmed from the official domain.
- **newcastle** — HTTP 403.
- **liverpool** — JS-rendered shell; `prod.`/`lennon.` hosts refused connection.
- **leeds-bradford** — tariff hidden inside JS accordions.
- **belfast-city** — HTTP 403.
- **cardiff** — JS-rendered shell (re-confirm the over-20-min Car Park 2 tariff, which is not recorded).
- **southend** — JS-rendered shell on the canonical (post-redirect) host.
- **bournemouth** — HTTP 403.
- **inverness** — official FAQ page 301-redirects off-domain; figures from invernessairport.co.uk snippets.

Cleanly fetched (NOT re-confirmation flags): **east-midlands, aberdeen, southampton, exeter, norwich, teesside.**

## Cross-cutting notes for spot-checkers
- The four MAG/AGS-group sites (Birmingham, Glasgow, Bristol, Belfast International) blocked the automated fetch tool with HTTP 403. Their values come from the search index of the **same official-domain pages** — no third-party/aggregator source was used. These four are high-priority manual re-confirmation targets (see the consolidated list above).
- "Per-minute thereafter" rates (Gatwick, Luton, Edinburgh, London City, Aberdeen) are deliberately NOT expanded into bands to avoid recording extrapolated (non-published) totals. Only the published anchor amount is a band.
- Heathrow's £7 is a flat per-entry charge with no timed band; represented as a 1-minute nominal band with `maxStayMinutes: null`.
- `priorYearFeePence` is recorded as `0` for **london-city** (forecourt was free before the 6 Jan 2026 charge) and `500` for **liverpool** (officially-attested previous £5 minimum). It stays `null` for airports where no prior fee is officially attested.

---

# Full re-verification — 10 June 2026 (rendered official pages)

All 25 airports re-verified using rendered official-page content (reader-proxy transport
for WAF-blocked sites, Wayback Machine snapshots of official pages, and the official
HIAL tariff PDF). Dataset bumped to **v1.2.0**. Corrections applied:

| Airport | What changed | Evidence |
|---|---|---|
| **cardiff** | **No longer free.** Drop Off Zone now £3/10 min; full tariff to £20/2h. isFree → false; freeAlternative removed | cardiff-airport.com drop-off page (rendered 10 Jun 2026) |
| **glasgow** | Fee corrected **£7 → £6**/15 min; + £1/min thereafter; £50 rate beyond 30 min; Blue Badge 30-min window in Multi Storey | Official page via Wayback snapshot 2 Feb 2026 (post-January pricing) |
| **belfast-international** | Full tariff added (£5/10, £8/20, £13/60, £60 over 1h); freeAlternative removed (none published) | belfastairport.com drop-off zone page (rendered) — resolves the earlier £3-vs-£5 conflict in favour of £5 |
| **liverpool** | Bands added (£10/20 min, £25/1h); the "40 min free" is a **Blue Badge concession**, not a general free alternative — freeAlternative removed | liverpoolairport.com express drop-off page (rendered) |
| **newcastle** | Full Express tariff added (£12/30, £16/45, £20/1h, £28/2h) | newcastleairport.com picking-up-dropping-off page (rendered) |
| **southend** | sourceUrl corrected to the pick-up-drop-off page (old URL was T&Cs with no pricing); £8/10 min confirmed; payment by midnight next day; freeAlternative removed (not published) | londonsouthendairport.com pick-up-drop-off page (rendered) |
| **inverness** | **Source corrected**: invernessairport.co.uk is NOT the official site (it says so itself). Official: hial.co.uk. Free period is **15 min** (was recorded 10) in Short Stay drop-off; Blue Badge 20 min free in Premium | HIAL airport-information page + official tariff PDF effective 1 June 2026 |
| **bristol** | Full tariff added (£10.50/20, £13/40, £30/1h, £60/2h, max stay 2h); £100/£60 Red Route penalty; Blue Badge 40 min for £8.50; Waiting Zone (1h free + shuttle) re-confirmed | Official page via Wayback snapshot 25 Apr 2026 |
| **bournemouth** | Band added (£15/30–60 min); £8/30 min confirmed | bournemouthairport.com car-parking page (rendered HTML) |
| **belfast-city** | £4/10 min confirmed; Blue Badge 2h free in Short Stay; Long Stay re-entry rule added | belfastcityairport.com drop-off page (rendered) |
| **birmingham** | Free 10 min confirmed; added: no return within 1h, standard tariff after, pay within 24h | Official-domain search-index content (multiple pages) |
| **leeds-bradford** | £7/10 min + One Hour Free Zone confirmed, no change | Official-domain search-index content |
| **london-city** | £8/5 min + £1/min to 10-min max re-corroborated; payment-by-midnight-next-day added. Official pages remain hard-blocked (Cloudflare) — figures corroborated via official-domain index + multiple independent reports of the official press release | Strongest available evidence short of a human visit |

**Evidence-dating note:** verifiedAt reflects the date values were verified against the
best available official evidence. For glasgow and bristol that evidence is an archived
copy of the official page (2 Feb / 25 Apr 2026 — both post-date the January 2026
pricing round); a live-page glance at those two plus London City is still worthwhile
whenever a human visits.

**Remaining manual targets (downgraded):** london-city (hard-blocked), glasgow +
bristol (archive-dated). All other airports: fully verified against rendered official content.

---

# Targeted re-check — 18 June 2026 (east-midlands free alternative)

**Trigger:** a member of the public flagged on the r/InternetIsBeautiful launch thread
that EMA's "free 30 minutes at the short stay car park is only if you are a blue badge
holder." Re-verified live against the official pages (WebFetch + reader-proxy raw text).
Dataset bumped to **v1.2.1**.

**Official wording confirmed today** (https://www.eastmidlandsairport.com/parking/pick-up-and-drop-off/):
- Short Stay 1 general tariff: **£6** up to 30 min, **£8** up to 1 h, £12 / £16 for 2 h / 3 h.
- "Up to 30 minutes for Blue Badge holders (Short Stay 1 only): **Free**" — i.e. the 30-min
  free period is **Blue Badge only**; general drivers pay £6.
- The pick-up/drop-off page calls the **Long Stay car park a "free" alternative** for
  drop-off (links to /parking/long-stay/) and there is a **free 24/7 shuttle** (every
  20 min, 3–5 min ride), but that page does not state the free duration.
- **General free Long Stay window confirmed** via the official EMA car-parking FAQ /
  parking content (the JS accordion that won't render for a fetcher, surfaced via a
  domain-restricted search of eastmidlandsairport.com): "**60 minutes FREE parking is
  provided in the Long Stay 2 car park for the purposes of drop off and pick up … a
  shuttle bus service is available. If you need additional time beyond the 60 minutes,
  charges are £1 per every minute.**" The £1-per-minute overage is a general consumer
  tariff (Blue-Badge concessions don't carry per-minute overage), so this 60-min free
  window is **open to all drivers**, not a Blue-Badge-only perk. This matches the
  public commenter ("the one hour free at long stay is correct").

**Correction made (two passes):**
1. First set `freeAlternative` → **null**, because the only free durations visible on the
   rendered pick-up/drop-off page (Short Stay 30 min, Long Stay 2 60 min) appeared in the
   Blue-Badge / Assisted-Travel framing — the same error class as Liverpool's "40 min
   free" (10 Jun).
2. Then, after confirming the **general** 60-min Long Stay 2 window from the official FAQ
   content, **restored** `freeAlternative` to `{name: "Long Stay 2 car park",
   minutesFree: 60, details: "Free for up to 60 minutes for drop-off and pick-up, then
   £1 per minute. A 15-20 minute walk from the terminal, or take the free shuttle bus"}`.

`blueBadgePolicy` rewritten to make clear the **Short Stay 1 30-min free is Blue-Badge
only** (general drivers pay £6), while the **Long Stay 2 60-min free is open to all**.
`verifiedAt` → 2026-06-18.

**Retained (not re-fetched today):** the **£5 / 15-min Rapid Drop-off** headline fee.
It is no longer shown on the pick-up-drop-off page (now "pay by midnight the day after",
no £ figure), but it was officially sourced on 10 Jun from
/terms-and-conditions/rapid-drop-off/ and is unchanged. The £100→£60 penalty, 30-min
max stay and payment deadline were re-confirmed today.

> ## NEEDS-HUMAN
> The general 60-min Long Stay 2 free window is sourced from the official EMA FAQ/parking
> content (the JS accordion won't render for an automated fetcher, so it was captured via
> a domain-restricted search of eastmidlandsairport.com rather than a direct page read) and
> corroborated by the public commenter + the airport's own "free Long Stay alternative"
> language. **A human glance at the EMA car-parking FAQ accordion would pin the exact
> wording** if you want belt-and-braces before merging. Separately, the £5/15-min Rapid
> Drop-off fee should be re-sourced from the official Rapid Drop-off T&C page on the next
> sweep, since the main page no longer lists it.

## 2026-08-13 — daily ParkMath sweep (drop-off)

Transport: direct curl (browser UA) → `r.jina.ai` plain → `r.jina.ai` with `X-Engine: browser`
→ in-app Chromium (for the client-rendered MAG/Cardiff/Birmingham tariff widgets).

**Confirmed unchanged against the official page today (verifiedAt bumped, no value edits):**
Heathrow (£7/visit), Gatwick (£10/10min, £1/min to 20 min, max £30, max stay 30),
Manchester (£5.50/5min, £6.50/10min, £25/30min, max stay 30), Luton (£7/10min then £1/min,
£95 enforcement), Edinburgh (£8.50/10min then £1/min), Birmingham (Drop Off free for up to
10 minutes), Glasgow (£7/15min, £1/min, £50 after 30 min), Bristol (£8.50 / £10.50 / £13.00 /
£30.00 / £60.00, max stay 2h, Red Route £100→£60, Blue Badge 40 min for £8.50),
Belfast International (£5 / £8 / £13, over 1 hour £60), Newcastle Express (£6 / £12 / £16 /
£20 / £28 — all five bands), Liverpool (£6/10min), London City (£8/5min, £1/min, max stay
10 min), Aberdeen (£7/15min, £1/min, £50 flat after 30 min), Belfast City (£4 minimum first
10 min; £8 minimum on re-entry within 15 min), Southampton (£7 for 20 min), Exeter (£6/15min
in P1; P4 free 30 min; £20/day overstay), Southend (£8/10min), Bournemouth (£8/30min),
Norwich (£8/20min in CP1; £30/day overstay), Inverness (free 15 min, no return within 1 hour;
Blue Badge/Special Assistance 20 min free in Premium), Teesside (£2.50/10min, £5/1h, £7 per
hour thereafter), Prestwick (£4.50/60min in Car Park 1).

**Changed — Cardiff (drop-off:cardiff).** The official tariff rose across the lower bands:

| Duration | Old | New |
| --- | --- | --- |
| Up to 10 mins | £3.00 | **£4.50** |
| 10–20 minutes | £4.00 | **£6.00** |
| Up to 1 hour | £8.00 | **£9.00** |
| Up to 2 hours | £20.00 | £20.00 (unchanged) |

Verbatim from the page: "This facility is £4.50 for the first 10 minutes", "It costs £4.50 for
every 10 minutes thereafter", and the DURATION/TARIFF table "Up to 10 mins £4.50 / 10 – 20
minutes £6.00 / Up to 1 hour £9.00 / Up to 2 hours £20.00 / 2 – 24 hours £50.00 / All
subsequent days – £50.00 per day". Car Park 2 "first 20 minutes are FREE" — free alternative
unchanged. `penaltyNotes` updated from "3–24 hours costs £50" to the published "2–24 hours".
`priorYearFeePence` deliberately left null — the £3.00 we held was a 2026 figure, not a
prior-year figure, so populating it would fabricate a trend.

**Source URL moved — Cardiff.** The recorded `sourceUrl`
`cardiff-airport.com/parking-cwl/drop-off-and-pick-up-cwl/` now serves an empty shell (page
title renders as "Careers"). The live page is
`cardiff-airport.com/car-parking-options/drop-off-and-pick-up-cwl/`; `sourceUrl` updated and
the watchlist regenerated.

**Refined — London City blue-badge policy.** Values unchanged. The official page now states
the concession precisely: "Blue Badge holders may register to get 10 minutes free parking in
the Drop-off area. Please use the Main Stay if you need more time and get 1 hour free
parking." Replaced our looser "exempt from the drop-off charge" wording.

**Stansted — penalty now published, fee bands NO LONGER published.** `penaltyPence` set to
10000: "If payment is not received by the deadline, a £100.00 Parking Charge Notice will be
issued to the registered vehicle holder. This will be reduced to £60.00 if paid within 14
days." Also confirmed: "Maximum stay is 30 minutes" and "There is a £28 charge for re-entering
within 30 minutes of first entering the car park" — i.e. the £28 is a **re-entry** charge on
today's page, not the "over 15 minutes" tier our `penaltyNotes` described. The Express Set
Down "Pick Up & Drop Off charges" table is now rendered empty (`<p class="_y78g06"></p>`,
`aria-hidden="true"`) in the live DOM, so the £10/15-minute and £28/30-minute bands could not
be re-confirmed. Bands left untouched and `verifiedAt` deliberately NOT bumped (still
2026-06-26); flagged for human decision.

**East Midlands — same MAG pattern.** Confirmed "Maximum stay is 30 minutes. Payments must be
made online by midnight the following day", the £100→£60 charge, Short Stay 1 £6/30min and
the Blue Badge concessions (Short Stay 1 free 30 min, Long Stay 2 free 60 min). The Rapid
Drop-Off charge table is likewise empty in the live DOM, so the £5/15-minute headline could
not be re-confirmed. Value kept, `verifiedAt` not bumped (still 2026-06-26).

**Leeds Bradford — unverifiable today.** `leedsbradfordairport.co.uk/parking` is an SPA that
returned no priced content on any rung (direct 200 but empty, jina plain and jina browser both
~3.3 KB of chrome, in-app browser navigation timed out at 300 s). Value kept, `verifiedAt` not
bumped (still 2026-06-22).

**Southampton — on-page conflict, flagged.** Prose confirms our figure: "Passengers who choose
this option will be charged a £7 fee for 20 minutes." The same page also carries an unlabelled
tariff table "Up to 20 minutes £10.00 / Up to 60 minutes £18.00 / Up to 90 minutes £30.00 /
Up to 4 hours £60.00". The 60/90-minute and 4-hour bands make that table look like the Short
Stay roll-up tariff (the page links out to "Short Stay parking page for roll-up pricing"), not
the ≤20-minute drop-off product, so £7 was kept and `verifiedAt` bumped on the strength of the
explicit prose. Flagged for human confirmation. Enforcement charge £80 → £50 within 14 days
re-confirmed.

**Birmingham — blue-badge policy no longer on the page.** The drop-off fee (free for up to 10
minutes) was re-confirmed, so `verifiedAt` was bumped, but the page no longer carries any Blue
Badge text; the existing `blueBadgePolicy` (Premium Set Down, 30 minutes free, validated at the
NCP Customer Service cabin) is retained unverified from 2026-06-10.

**Standing hard-blocked targets — both cleared this run.** London City drop-off and the
Newcastle drop-off page were both read successfully via `r.jina.ai` with `X-Engine: browser`,
and both matched our held values exactly. Newcastle's page also publishes the full Express /
Short Stay 1 / Short Stay 2 / Minibus tariff grid.

---

## 2026-09-03 — Stansted targeted re-verification (`drop-off:stansted`)

Prompted by a backlink-campaign prerequisite: the Stansted row was stamped
`2026-06-26` (10 weeks stale) and the 2026-08-29 automated sweep left it
NEEDS-HUMAN, believing the barrierless page "no longer publishes the per-visit
forecourt charge".

**All figures re-confirmed against official Stansted sources today; nothing changed.**

- Source page: `https://www.stanstedairport.com/getting-to-and-from/pick-up-and-drop-off/`
  (the no-trailing-slash form 301s to this one — the stored `sourceUrl` is already
  canonical, unchanged).
- The Express Set Down price table IS still on the official page — it lives in a
  JS radio-tab component ("Short Stay / Mid Stay / Express Set Down") and only the
  default Short Stay tab renders in reader/though-fetch mode, which is why the
  jina-reader rungs the automated sweep uses came back empty. Fetched the raw served
  HTML with a browser UA: the embedded Storyblok payload contains
  `"Up to 15 minutes" → "£10"` and `"Over 15 minutes" → "£28"`, plus
  "There is a £28 charge for re-entering within 30 minutes of first entering" and
  "Non-payment will result in a £100 Parking Charge, reduced to £60 if paid within 14 days".
- Cross-checked against the official T&C page
  `https://www.stanstedairport.com/terms-and-conditions/express-set-down/`
  (§2.2 "must be paid by 23:59 on the day after your visit"; §2.3 "maximum 30-minute
  stay period"; §4.1 Blue Badge max-stay extension; §6.2 reduced amount if paid within
  14 days). All match the stored record.
- Free alternative re-confirmed: official page states "up to 60 minutes free pick up
  or drop off" at the Mid Stay car park with a free shuttle bus.

Changes made: `verifiedAt` 2026-06-26 → 2026-09-03; stale "verified 2026-06-10"
string in `blueBadgeSeoDescription` → 2026-09-03; dataset `version` 1.4.0 → 1.4.1,
`lastUpdated` → 2026-09-03. No price/policy/band/penalty field changed.

Not re-verified this run (still WARN-stale, out of scope): `drop-off:leeds-bradford`
(2026-06-22), `drop-off:east-midlands` (2026-06-26).

---

## 2026-09-04 — Daily ParkMath sweep (drop-off)

News-watch sweep first: no changed refs, no price-relevant airport news, so no
STEP 2 refs. Freshness sweep then covered the WARN-stale drop-off records plus the
standing hard-blocked London City target.

### `drop-off:london-city` — verified, penalty amount now published

Fetched via `r.jina.ai` (direct still 403s). Official page
`https://www.londoncityairport.com/parking/drop-off`:

- "| 0 - 5 minutes | £8.00 |", "| 5 minutes and above | £1 per minute thereafter |",
  "_Maximum stay 10 minutes._" — matches stored bands / `perMinuteAfterPence` / `maxStayMinutes`.
- NEW on the page: "A £100.00 enforcement charge is payable by drivers who stay past
  10 minutes. This charge is reduced to £60.00 if paid within 14 days. This will be
  strictly enforced with CCTV cameras." The stored record previously said "no amount
  is confirmed on the official page".
- Payment deadline re-confirmed: "settle the charge by midnight the day after".
- Blue Badge re-confirmed: 10 min free in the Drop-off area on registration; Main
  Stay 1 hour free.

Changes: `penaltyPence` null → 10000; `penaltyNotes` rewritten to state the £100/£60
enforcement charge; `verifiedAt` 2026-08-13 → 2026-09-04.

### `drop-off:east-midlands` — verified, per-minute rate added

`https://www.eastmidlandsairport.com/parking/pick-up-and-drop-off/` renders the
Rapid Drop-Off price in a JS radio-tab component; read the embedded Storyblok payload
from the raw served HTML (browser UA). "Drop Off charges" table:
"Up to 15 minutes → £5", "Every minute after the first 15 minutes → £1", and body
copy "Maximum stay is 30 minutes. Payments must be made online by midnight the
following day." Non-payment: "£100 Parking Charge … reduced to £60 if paid within 14
days." Blue Badge (Assisted Travel block): "Short Stay 1 for up to 30 minutes and
Long Stay 2 for up to 60 minutes free of charge, for both pick-up and drop-off."
Long Stay 2 "Pick Up & Drop Off charges" table: "Up to 60 minutes → Free", "Every
minute after the first 60 minutes → £1"; "Long Stay 2 is a 15 - 20 minute walk".

Changes: `perMinuteAfterPence` null → 100 (£1/min, was missing); `penaltyNotes` and
`blueBadgePolicy` tightened to the current wording; dropped the unconfirmed "£70
debt-recovery fee" (not on the page today); `verifiedAt` 2026-06-26 → 2026-09-04.
Headline £5/15min band unchanged.

### `drop-off:leeds-bradford` — verified, stale SmoothPark & EV claims removed

`https://www.leedsbradfordairport.co.uk/parking` — FAQ accordion answers are in the
Next.js RSC payload of the raw HTML. Pick Up & Drop Off car park (cars):
"0-10 minutes £8.00 / 10-20 minutes £10.00 / 20-30 minutes £13.50 / 30-60 minutes
£16.50". Blue Badge: "The standard fee is £8 for 10 minutes, while Blue Badge
holders who are travelling can stay for up to 60 minutes for the same £8 fee."
One Hour Free Parking Zone: "located within the Mid Stay car park … approximately a
five-minute walk to the terminal, including a slight incline … Parking is free for
up to one hour." Car park "operates a ticketless system … cameras automatically
record your vehicle's entry and exit times."

No "SmoothPark" and no "10% off" anywhere on the page any more, and no electric-vehicle
free-drop-off concession — both were in the stored record and are now removed as
unverifiable. Changes: `paymentDeadline` rewritten (ticketless ANPR, no SmoothPark
discount); `freeAlternative` name/details corrected (Mid Stay location, ~5-min walk,
EV clause removed); `blueBadgePolicy` reworded; SEO description date bumped;
`verifiedAt` 2026-06-22 → 2026-09-04. Headline £8/10min band unchanged.

Dataset `version` 1.4.1 → 1.4.2, `lastUpdated` → 2026-09-04.

### Priority Pass (`priority-pass:tiers`) — verified, no change

`https://www.prioritypass.com/en-GB/join-prioritypass` (UK): Standard £69/yr, £24
visit fee, 0 free visits; Standard Plus £229/yr, 10 free visits then £24; Prestige
£419/yr, all member visits free, £24 guest fee. All match stored pence values.
`verifiedAt` 2026-06-10 → 2026-09-04 only.

### Not reached this run (still WARN-stale, deferred to the weekly sweep)

`parking:{gatwick,stansted,birmingham}` (2026-06-10), `parking:{newcastle,leeds-bradford,
liverpool,teesside}` (2026-06-27), `parking:{prestwick,aberdeen,belfast-international,exeter}`
(2026-07-03), `lounges:birmingham` (2026-06-10). Newcastle parking remains excluded
from the dataset (no official prices obtained).

## Freshness sweep 2026-10-07 (ParkMath drop-off, dataset v1.4.3)

Scope: 22 records with verifiedAt 2026-08-13 plus the standing target london-city. Transport: jina `X-Engine: browser` (text), plain browser-UA curl for Luton/Gatwick/Exeter/Norwich/Teesside/Prestwick, in-app Browser pane for Birmingham, Cardiff, London City, Bournemouth. All values read from each airport's own page on 2026-10-07; verifiedAt bumped on all 23.

Changed (3):
- **Luton** — now £9 for up to 12 minutes, then £1/min, max stay 30 min (was £7 / 10 min). Enforcement charge £95 (£55 if paid in 14 days) unchanged. Source: london-luton.co.uk/to-and-from-lla/dropping-off.
- **Liverpool** — Express Drop-off up to 10 min now £7.00 (was £6.00); the page states the increase applies from 1 September 2026. 20 min £10, up to 1 hour £25 unchanged. priorYearFeePence stays 500 (the £5 -> £7 trend is real). SEO title/description updated.
- **Exeter** — Car Park P1 0-15 min now £8.00 (was £6.00); 15-60 min is £15 (the old penaltyNotes said £7.50). SEO title/description + Blue Badge text updated.

Reconfirmed unchanged (20): heathrow £7 (PCN £80/£40), gatwick £10 / 10 min + £1/min to 20 min, £30 daily max, 30 min max stay, manchester £5.50/£6.50/£25, edinburgh £8.50 + £1/min, birmingham free first 10 min (Premium Set Down £7/15 min), glasgow £7/15 min + £1/min, bristol 8.50/10.50/13/30/60, belfast-international 5/8/13, newcastle Express 6/12/16/20/28, london-city £8/5 min + £1/min, max 10 min (the page does not restate the penalty amount; penaltyPence 10000 not re-read), aberdeen £7/15 min + £1/min, belfast-city £4/10 min, southampton £7/20 min (enforcement £80), cardiff 4.50/6/9/20, southend £8/10 min, bournemouth £8 up to 30 min (60-min £15 band not re-read: tariff table not exposed to the browser pane), norwich £8/20 min, inverness free 15 min, teesside £2.50/£5/£7 per hour, prestwick 4.50/8.50/14.50/21/33.

## 2026-11-20 — daily ParkMath sweep (drop-off v1.4.4)

Scope: records with `verifiedAt` older than 46 days on the rolling branch (stansted, leeds-bradford,
east-midlands, priority-pass), the standing target london-city, and the `pendingSince` Cardiff
drop-off page. Transport: plain browser-UA curl (Stansted, East Midlands and Leeds Bradford tariffs
read from the CMS JSON / Next.js RSC payload in the raw HTML; Cardiff's new HubSpot page), jina
`X-Engine: browser` (London City).

Changed (2):

- **East Midlands** (`drop-off:east-midlands`). https://www.eastmidlandsairport.com/parking/pick-up-and-drop-off/
  Rapid Drop-off table: "Up to 10 minutes | £8" and "Every minute after the first 10 minutes | £1".
  Site ticker (timePosted 2026-09-28): "From Tuesday 29th September 2026, charges for the Rapid Drop
  Off area at East Midlands Airport have changed: £8 for stays up to 10 minutes." Max stay 30 min and
  the £100 / £60-in-14-days charge are unchanged. Short Stay 1 is now "Up to 30 minutes | £12",
  "Up to 1 hour | £14" (was £6 / £8 in the Blue Badge text). Long Stay 2 still free for 60 min then
  £1/min; "the shuttle service is currently unavailable and is expected to resume in spring 2027".
  Bands `[{15,500}]` → `[{10,800}]`; feeSummary, penaltyNotes, blueBadgePolicy and
  freeAlternative.details rewritten. `priorYearFeePence` left null: £5/15 min vs £8/10 min is not a
  like-for-like prior-year figure.
- **Cardiff** (`drop-off:cardiff`). The old page (cardiff-airport.com/car-parking-options/drop-off-and-pick-up-cwl/)
  now lands on the info.cardiff-airport.com holding homepage. The official tariff is on
  https://info.cardiff-airport.com/parking: "Drop Off Zone … Up to 10 minutes £4.50 Every additional
  10 minutes £4.50"; "Pick Up Zone … Up to 10 minutes £4.50 10-20 minutes £6.00 20-60 minutes £9.00
  Up to 2 hours £20.00 2-24 hours £50.00". The stored 450/600/900/2000 ladder is the **Pick Up**
  ladder. Drop-off bands are now the published £4.50-per-10-minutes rate written out cumulatively
  (10→450, 20→900, 30→1350, 40→1800, 50→2250, 60→2700; arithmetic = 450 × blocks). penaltyNotes
  (Pick Up's 2–24h £50 text) → null. **freeAlternative → null**: the new page describes Car Park 2
  only as "Formerly Long Stay … 6-7 minutes' walk" and states no free period; the "first 20 minutes
  free" claim is no longer published anywhere on the site. sourceUrl repointed; watchlist
  regenerated; the orphaned `pendingSince` hash entry for the dead `/parking-cwl/…` URL removed.

Re-verified unchanged (verifiedAt → 2026-11-20):

- **Stansted** — "Up to 15 minutes | £10", "Over 15 minutes | £28", "Maximum stay is 30 minutes",
  £100 PCN reduced to £60 within 14 days, Mid Stay "Up to 60 minutes | Free". Blue Badge text
  reworded to match the page: "All vehicles using the Express Set Down area must pay for their
  visit. However, if you require longer than the allocated 15-minute period, please speak to one of
  our traffic marshals" (the stored "extension to the 30-minute maximum stay" was not on the page).
- **Leeds Bradford** — "0-10 minutes £8.00", 10-20 £10.00, 20-30 £13.50, 30-60 £16.50; Blue Badge
  60 min for the same £8; One Hour Free Parking Zone in Mid Stay.
- **London City** — "0 - 5 minutes | £8.00", "£1 per minute thereafter", "Maximum stay 10 minutes",
  "£100.00 enforcement charge … reduced to £60.00 if paid within 14 days", Blue Badge 10 min free on
  registration.
- **Priority Pass** (UK egress, ipinfo = GB, "United Kingdom" residence selector): Standard "£69
  Annual fee", "£24 Member visit fee"; Standard Plus "£229", "10 FREE visits, then £24"; Prestige
  "£419", "All Free Member visits".

Dataset `version` 1.4.3 → 1.4.4, `lastUpdated` → 2026-11-20.

## 2026-11-23 — daily ParkMath sweep, 2026-10-07 batch (drop-off v1.4.5)

Scope: the 21 drop-off records stamped 2026-10-07, plus the standing target london-city (read-only,
stamped 2026-11-20). Transport: browser-UA curl; jina `X-Engine: browser` for Bristol, Belfast
International, Newcastle, Belfast City, Bournemouth, London City; in-app Browser pane for Birmingham
and Glasgow (both block every headless rung). verifiedAt → 2026-11-23 on all 21.

**Changed**

- **drop-off:belfast-city** `freeAlternative.details` — https://www.belfastcityairport.com/Parking/Drop-Off-and-Pick-Up
  "You can avail of ten minutes free Drop off & Pick up in our Long Stay Car Park … Staying a little
  longer? Parking is just £7.00 for up to 1 hour." (was £8). Express "minimum charge of £4.00 applies
  for the first ten minutes" and the "minimum of £8.00" re-entry-within-15-minutes charge unchanged.
- **drop-off:manchester** `sourceUrl` — the old /parking/pick-up-and-drop-off/ now 301s to
  https://www.manchesterairport.co.uk/getting-to-and-from/pick-up-and-drop-off/ ; repointed, watchlist
  regenerated. Prices unchanged.

**Re-verified unchanged:** heathrow £7 (PCN £80/£40; Park & Ride "0 - 29 mins Free"), gatwick £10 /
10 min + £1/min, £30 max, 30-min max stay (penalty amount not restated on page), manchester, luton,
edinburgh £8.50 + £1/min, birmingham free 10 min + no return within one hour (Premium Set Down £7 /
15 min; Blue Badge text still absent, policy retained from 2026-06-10), glasgow "Pick up & Drop Off -
15 minutes £7.00", "Per minute thereafter £1.00", "After 30 mins £50.00", bristol 8.50/10.50/13/30/60,
belfast-international 5/8/13, newcastle Express bands, liverpool £7/£10/£25, aberdeen, southampton £7
(Blue Badge line not on page), exeter, southend £8/10 min (Red Route / station notes not on page),
bournemouth, norwich, inverness (free 15 min, £3.90 to 30 min per HIAL PDF), teesside £2.50/£5/£7 per
hour, prestwick. Prior-year fees are historic and not re-read.

**Standing target london-city:** "0 - 5 minutes £8.00", £1 per minute after, 10-min max, £100 → £60
within 14 days — matches; not re-stamped (verified 2026-11-20).

## 2026-11-27 — daily ParkMath check (drop-off v1.4.5, no change)

Scope: no drop-off record is older than 46 days on the rolling branch; the daily news sweep found
no announced drop-off fee change, so the only drop-off target was the standing hard-blocked one.

- **Standing target london-city** — https://www.londoncityairport.com/parking/drop-off (jina
  `X-Engine: browser`): "0 - 5 minutes £8.00", "5 minutes and above £1 per minute thereafter",
  "Maximum stay 10 minutes", "£100.00 enforcement charge … reduced to £60.00 if paid within 14 days".
  Matches the stored record; not re-stamped (verified 2026-11-20 this cycle).
- Incidental: Teesside parking page still shows the drop-off tariff 0–10 min £2.50, 10–60 min £5.00,
  £7 per hour thereafter (unchanged).

## 2026-12-28 — daily ParkMath check (drop-off v1.6.1, Bristol only)

Scope: no ParkMath price record is past 46 days (oldest: 2026-11-20) and nothing is `pendingSince`.
The news sweep found Bristol's Waiting Zone reopening, which made two sentences in the record stale.

- **bristol** — re-verified in full, re-stamped 2026-12-28 (record and `pickUp`). No price changed.
  - https://www.bristolairport.co.uk/parking/drop-off-and-pick-up/ (jina): up to 10 min £8.50, 10–20
    £10.50, 20–40 £13.00, 40–60 £30.00, 1–2 hours £60.00, maximum stay two hours; Blue Badge 40 min
    for £8.50; Red Route charge £100 (£60 within 14 days). All match.
  - https://www.bristolairport.co.uk/parking/waiting-zone/ (jina): 0–60 min free, 1–2 hours £20, each
    further hour or part £20, no return within 30 minutes. All match. The temporary-site notice is gone;
    directions are now "follow signs to Silver Zone parking, at the mini roundabout, take the third exit".
  - Reopening: official newsroom, 21 Dec 2026 (…/2026/12/new-waiting-zone-opens/).
  - `freeAlternative.details` and `pickUp.freeOption.details` updated. The second keeps the dated
    "temporary site" sentence as history because `apps/parkmath/tests/drop-off-separation.test.ts`
    asserts it and that test is outside this routine's bounds (flagged NEEDS-HUMAN).
- **london-city** (standing target; in-app browser): 0–5 min £8.00, then £1 per minute, maximum stay
  10 minutes. Matches. Not re-stamped (verified 2026-12-14; penalty amount not in today's read).
- **Newcastle parking** (standing target; jina browser): Long Stay £50 / £80 / £120 / £160, then £40 per
  day. Matches. Not re-stamped (verified 2026-12-27).
- Spot reads that matched on headline price, none re-stamped: Heathrow, Gatwick, Manchester, Stansted,
  Luton, Birmingham, Glasgow, Aberdeen, Belfast City, Belfast International, Newcastle, Liverpool,
  East Midlands, Southampton, Cardiff, Exeter, Southend, Bournemouth, Norwich, Teesside, Prestwick.

## 2026-12-29 — daily ParkMath check (drop-off v1.6.2, Birmingham only)

Scope: no ParkMath price record is past 46 days (oldest: 2026-11-20) and nothing is `pendingSince`.
Birmingham was re-read in full because its Premium Set Down price had moved.

- **birmingham** — re-verified in full with the in-app browser, re-stamped 2026-12-29 (record and `pickUp`).
  No stored value changed.
  - https://www.birminghamairport.co.uk/parking/drop-off-and-pick-up/: Drop Off "free for up to 10 minutes",
    no return within one hour; pick-up in Car Park 1, 2 or 3 from £12 for up to an hour; Red Route charge
    £100 (£50 within 14 days). Premium Set Down "costs £8 for the first 15 minutes".
  - https://www.birminghamairport.co.uk/parking/premium-set-down/ and /parking/turn-up-prices/: Premium Set
    Down 0–15 min £8, 15–20 £13, 20–25 £19, 25–30 £25, rising to £61 at 55–60 min. The 2026-11-23 reading
    was £7 for 15 minutes. This price is not a field in the record, so it is a news item only.
  - https://www.birminghamairport.co.uk/parking/drop-off-car-park/: 0–10 min free, 10–15 £7, 15–20 £8,
    20–25 £14, rising to £56 at 1 hour. Returning within the hour loses the free 10 minutes. Also advises
    Car Park 5 for collecting.
  - Blue Badge: the free first 30 minutes in Premium Set Down, validated at the Customer Service Cabin, is
    stated on both car park pages. The 2026-11-23 run had found it absent and carried it over.
- **london-city** (standing target; jina): 0–5 min £8.00, then £1 per minute, £100 charge past 10 minutes
  (£60 within 14 days). Matches. Not re-stamped (verified 2026-12-14).
- **Newcastle parking** (standing target; jina): Long Stay £50 / £80 / £120 / £160, then £40 per day.
  Matches. Not re-stamped (verified 2026-12-27).
- Spot reads that matched on headline price, none re-stamped: Heathrow, Gatwick, Manchester (including
  £6.60 pick-up), Stansted, Luton, Glasgow, Bristol, Belfast International, Belfast City, Newcastle,
  Liverpool, East Midlands, Aberdeen, Southampton, Cardiff, Exeter, Southend, Bournemouth, Norwich,
  Teesside, Prestwick.
- Prices not readable today: Edinburgh (bot wall), Leeds Bradford (no tariff in the page). Inverness's page
  was fetched but shows no price.

## 2026-12-30 — daily ParkMath check (drop-off v1.6.3, Bristol and Leeds Bradford)

Scope: no ParkMath price record is past 46 days (oldest: 2026-11-20) and nothing is `pendingSince`.

- **bristol** — a tariff rise is published for **4 January 2027**. Today's prices are unchanged, so `bands`
  stay as they are and the rise is added to the text fields only. Re-stamped 2026-12-30 (record and `pickUp`).
  - https://www.bristolairport.co.uk/parking/drop-off-and-pick-up/ and /parking/parking-prices/ (jina browser):
    "Prices up to 4 January 2027" £8.50 / £10.50 / £13 / £30 / £60; "Prices from 4 January 2027"
    £10 / £12 / £15 / £35 / £65 (up to 10, 20, 40, 60 minutes and 1–2 hours, maximum two hours).
    Blue Badge, 40 minutes: £8.50, "£10.00 from 4 January 2027". Red Route charge £100 (£60 within 14 days).
  - Newsroom, 29 Dec 2026 (…/2026/12/travel-options/): "stays of up to 10 minutes, which costs £10.
    (price effective from 4 January 2027)".
  - /parking/waiting-zone/: 0–60 min free, 1–2 hours £20, each further hour £20, no return within 30 minutes.
  - `seoDescription` said "£100 penalty if unpaid". The £100 is for stopping on Red Routes, so that was removed.
  - **TO DO on or after 2027-01-04:** re-read the page, then set bands to 1000 / 1200 / 1500 / 3500 / 6500,
    `priorYearFeePence` to 850, and update `feeSummary`, `blueBadgePolicy`, `pickUp.summary`, `seoTitle` and
    `seoDescription`. The fresh stamp means the staleness check will not raise this by itself.
- **leeds-bradford** (in-app browser, all three accordions opened) — £8 / £10 / £13.50 / £16.50, then £16.50 per
  further hour; Blue Badge 60 minutes for £8; One Hour Free Parking Zone in Mid Stay, about five minutes' walk.
  All match. Re-stamped 2026-12-30 (record and `pickUp`).
- **london-city** (standing target; jina) — 0–5 min £8.00, then £1 per minute, £100 charge past 10 minutes
  (£60 within 14 days). Matches. Not re-stamped (verified 2026-12-14).
- Spot reads that matched on headline price, none re-stamped: Heathrow, Gatwick, Manchester, Stansted, Luton,
  Glasgow, Belfast International, Belfast City, Newcastle, Liverpool, East Midlands, Aberdeen, Southampton,
  Cardiff, Exeter, Southend, Bournemouth, Norwich, Teesside, Prestwick.
- Not read today: Edinburgh (bot wall), Birmingham (blocked to the fetcher; verified 2026-12-29). Inverness's
  page was fetched but shows no price.

## 2027-01-01 — daily ParkMath check (drop-off, read-only, 0 changed)

- **london-city** (standing target; jina): 0–5 min £8.00, then £1 per minute, £100 charge past 10 minutes (£60 within 14
  days). Matches. Not re-stamped (verified 2026-12-14).
- **bristol**: still £8.50, with £10 from 4 January 2027. The 2026-12-30 TO DO still stands.
- Headline prices that match, none re-stamped: Heathrow, Gatwick, Manchester, Stansted, Luton, Belfast International,
  Belfast City, Newcastle, Liverpool, East Midlands, Aberdeen, Southampton, Cardiff, Exeter, Southend, Bournemouth,
  Norwich, Teesside, Prestwick.
- Southampton's page still carries an unlabelled table with "Up to 20 minutes £10.00" beside the "£7 fee for 20 minutes"
  text (the conflict flagged earlier in these notes). £7 kept.
- Not read: Edinburgh, Birmingham, Glasgow, Leeds Bradford (no priced content). Inverness's page shows no drop-off price.
