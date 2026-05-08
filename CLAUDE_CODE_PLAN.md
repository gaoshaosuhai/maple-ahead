# Goal

Build an English tool site for MapleStory GMS players, modeled on the same thesis as the Where Winds Meet tracker:

`MapleAhead — KMS→GMS roadmap, Hexa Matrix planner, weekly bossing ROI`

The opportunity:

- KMS (Korea) leads GMS (Global) by ~5–7 months on every major content drop. Players want to know what's coming so they can save mesos, NX, sol erda, fragments, and exp boosts for the right moment.
- The 6th Job / HEXA Matrix system is deep (Origin, Mastery 1–4, Boost Nodes, Common, Ascent, HEXA Stat) and class-specific. No clean cross-class planner exists.
- Reboot weekly bossing has compounding power-per-week. A ranked, mule-aware checklist beats flat reset lists.
- Existing tools (MapleHub, MathBro, Whackybeanz, Maplemaps) are calculator-first. Orange Mushroom is the KMS news feed, but it is chronological, not structured. The gap is "what is in KMS that GMS still doesn't have, when does it land, and what should I save for it."

## Three V1 surfaces

1. **KMS→GMS Roadmap** — patch-by-patch list of what shipped in KMS, what GMS already has, what's queued, with prep hints.
2. **Hexa Matrix planner** — pick a class, see Origin / Mastery 1–4 / Boost recommendations + sol erda fragment cost order.
3. **Weekly bossing checklist** — Reboot-tuned weekly bosses + symbol dailies, ranked by long-term ROI per minute (not flat reset lists), Sunday 12am UTC reset, mule-friendly.

## Constraints

- Static site. Astro + Tailwind v4 + a couple of React islands. No backend, no login.
- LocalStorage only for user state (weekly checks, mule progress).
- No automation, no macro/cheat content, no botting tools, no NX/meso trading affiliation.
- Brand stays neutral toward Nexon. We are an independent fan tool.

## Monetization (deferred)

Same as WWM plan: free first, display ads after meaningful traffic, sponsorships and premium features only after retention is proven.

## Snapshot state on launch (2026-05-08)

- GMS on **Assemble** content rollout (Spring 2026 cycle). Behind KMS by ~6 months.
- KMS on **Crown** (Kinesis Remaster, Challenge World seas).
- Confirmed for GMS Summer 2026: Cash Inventory unification.
- Forecast cadence: 6-month lag, with Bean Bri's Q3/Q4 GMS roadmap as a calibration point.

Update `src/consts.ts` and `src/data/patches.ts` each time GMS ships a new patch or KMS pushes new content past Crown.
