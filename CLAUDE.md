# Mo's Co-Work — project memory

Single-file training and money app for the team at Mo's A Place for Steaks (Greenwood, Indiana).
Built with Evan (back server there) in a Claude Cowork session, Aug 2–4 2026. This file is the
handoff so any Claude session can pick up where that one left off.

The one golden rule: **the newest thing Evan tells you always wins** over anything in the data
files, this doc, the original training vault, his old photos, or the restaurant's website.
Evan is the PRIMARY source — he works there and knows more than any document. The photo
archive ("Mo's Picture total from phone", 187 files) is MOSTLY OUTDATED — mine it for
things he has not spoken about (Points of Passion, side work posts, spec sheets), but
anything conflicting with what he said in chat LOSES to the chat. When unsure if a photo
is old, ask him. Only use the web when he asks. He updates the app by talking. You edit the
data files, rebuild, retest, and hand the file back.

## Two-way sync — whoever edits second pulls first

This app now has TWO editors: this Claude Code session (Evan's Mac) and Evan's Cowork
session (cloud container). Each has silently clobbered the other's work before. The loop
that stops it:

- **Claude Code: run `git pull` at the START of every session**, before any edit.
- **Cowork: before any edit round, fetch current repo HEAD** from
  https://github.com/aasenevan-dot/mos-app (public — read-only clone needs no
  credentials) and adopt any files that differ; the Mac side ships its own features
  (fuzzy search, jump bar, drink fixes). Never blind-extract a sync zip over mos-app/.
- **Before extracting any Cowork sync zip into mos-app/**, snapshot first:
  `git add -A && git commit -m "pre-Cowork-sync snapshot"` — then nothing is ever
  silently lost, only diffed.
- After merging a Cowork sync, re-run `python3 build.py && python3 test.py && python3
  test-sched.py` before pushing.

## Build and test

```
python3 build.py     # assembles index.html from the build/ parts (byte-stable)
python3 test.py      # Playwright smoke + golden math test (must pass before delivering)
```

`build.py` concatenates `build/1-head.html` + the five js parts, injects the logo/icon base64
and today's date, and closes the tags. `test.py` needs `pip install playwright` plus Chromium.
Never edit `index.html` directly — it is generated. Edit the parts:

| file | what lives there |
|---|---|
| build/1-head.html | all CSS, header, noscript + bootMsg fallbacks, nav skeleton |
| build/2-data-wine.js | wine list with Evan's verbatim table pitches |
| build/3-data-drinks.js | cocktails (verified against spec sheets), spirits, beer |
| build/4-data-food.js | menu, allergens (87 rows), specials + soups living lists |
| build/5-data-quiz.js | quiz banks, SALES constants (every tip-math number) |
| build/5b-data-sched.js | posted weekly SCHEDULE + 37-week SCHEDULE_HISTORY |
| build/6-app.js | every screen: tabs, search, quiz, all calculators |

## The money math (proven to the dollar against real graded checkouts)

All constants live in `SALES` in 5-data-quiz.js. The pipeline (`pipeMath` in 6-app.js):

- Credit tips = real Toast tips if entered, else 20.8% of team net sales. Banquets run a
  23% auto-grat (guests can add more on top) — confirmed 8/4.
- Toast withholds 2% of credit tips.
- Tip-outs are percentages of TEAM NET SALES, each line rounded UP to a whole dollar:
  bar 1% (briefly flipped to 0.1% on 8/5, then Evan corrected it back — it IS 1%, matching the graded sheet), busser 1.5%, expo 0.5%. Banquets add 3% — that 3% is Lillian's cut as banquet
  coordinator, so the team effectively keeps 20 points of the 23% before normal tip-outs.
- Polisher is flat: $10 for a front/back team, $5 for a solo (solo = cocktailer job).
  Most nights there is NO polisher — busiest nights only, usually just one (confirmed 8/4).
- No expo scheduled = no expo tip-out line that night (confirmed 8/4; the Sales Calculator
  has an Expo working? toggle). Bussers are essentially always on. Banquet sales tip out
  bar/busser/expo like all other sales, plus Lillian's 3%.
- Earned = pool minus tip-outs, cents dropped (floor).
- Split 50/50 front/back, whole dollars, the BACK takes the greater dollar when odd.
- A banquet is its own checkout sheet and envelope, same math, then the night combines.
- Reverse formula: team net sales ≈ (2 × one person's take) / 0.17384.
- Floor model: slices = teams + 0.7 per cocktailer. Avg $115 per person (Greenwood).
- Evan's cut line is $175/person (was $200; he moved it 8/6 — "more generous"): under it, taking the cut is fine; over it, work.
- Greenwood tax 8.96% ≈ 9% (7% Indiana + 1% Johnson County + 1% Greenwood food & beverage).
- Banquet reference block: $3,366 sales derived from a real $774.18 auto-grat ÷ 23%.

`test.py` carries two golden checkouts asserting this math. If Evan changes a rule on purpose,
recompute the goldens by hand before touching them.

## Standing rules from Evan (do not re-ask, do not undo)

- Weeks start WEDNESDAY. Any day-of-week list runs Wed → Tue.
- Normal fonts only. No cursive, ever. Brand: maroon #59201C, cream #F7EFE4. ROUNDED corners as of 8/6 (Evan: "Apple aesthetics") — cards/tools 16px, kpis/notes 14, chips stay pills; the old squared-corners flattener in 1-head.html is deliberately gone. Round it, don't restyle it.
- Ticket times: starters 5–12 min (15 max). Entrées 22–27 min. Soups, salads, desserts 5–7 min, 10 max. Home grid order: Starters first (Evan, 8/5). The old Manager-alert tile is gone — the $250+/Bordeaux fact lives in the wine-move card.
- Spelling: "Pittsburghed" (with the h). Books come from SevenRooms, not OpenTable.
- Leadership, off the restaurant's public team page (8/6): Head Chef **Miguel Garatachea**
  (was written as "Chef Miguel G"), GM **Mike Pavey**, AGM **Craig DeVaney**, plus Lillian
  Speedy on HR/banquets. They live in HOUSE.facts "Who runs the building" and are searchable.
- Cocktailer control is a plain dropdown None/1/2/3 — no employee names on it.
- Say "Avg $ per person" (with its plain definition), never "average check".
- Tip multiplier is numeric only — no occasion names attached.
- One self-contained HTML file. Everything inline. No localStorage (the Claude artifact
  viewer blocks it, and the file gets opened there).
- Test mobile first: 393×852, watch for sideways overflow (wrap wide tables in `.tw`),
  fixed bottom bar breaks if any element stretches the layout viewport.
- Evan dictates by voice. Decode phonetically before taking anything literally —
  real examples: "Robot Scooters" was Heart of Ribeye Skewers, "Jimmy Chury" was
  Chimichurri, "fagi-ano" was Pasta e Fagioli. When unsure, ask.

## Style rule (8/5): no provenance stamps in app text

Evan does not want "confirmed 8/4", "photo-confirmed", "per Evan", "confirmed by Evan",
or dated update banners ("July 11 update") anywhere in the app's visible text. Keep the
FACT, drop the stamp. Open questions may keep a plain VERIFY flag. Provenance lives in
this file and the chat, not in the app. Archive entries (Specials past) may keep their
dates — those are event history, which he okayed.

Current-week schedule display rules (8/5): Jeremiah and Gavin never show on the grid;
anyone whose whole week is blank/OFF is hidden too (the note that listed them was removed
8/6 on Evan's ask — they're just silently off the grid); an all-RO week
still shows. Applies ONLY to the current week — history renders exactly as posted. The
Fronts numbers render as their own "Covers · Sun M/D" row (the Sunday-night booked-covers
count from three days before the week starts, when the sheet prints); BQTs bar numbers
are banquet headcounts.

## Money tab (rebuilt 8/5 on Evan's ask)

The Forecasting Lab UI is REMOVED from the app — Evan doesn't want people seeing it. All
its knowledge stays in 5-data-quiz.js (SALES.read/rows/occasions/impliedChecks/log,
CONFLICTS, WALKINS) as back-knowledge for us. Do not delete it and do not resurface it
in the UI unless he asks. The old fc* forecast accordion merged into one NIGHT FORECAST
section (id sec-income): day picker over the posted week, books prefill from the
schedule's covers row, teams = min(fronts, backs) scheduled that day, cocktailers from
the schedule, who's-on roster names, and a staffLadder() staffing table (model vs
scheduled, "room to cut N"). ipTake() cut math is UNCHANGED — do not touch it without
recomputing goldens. staffLadder bands are v1 guesses anchored to real nights (3 teams
~$4.1k, 4+banquet ~$8.9k) — Evan will dictate acceptable staffing per night type; tune
the bands from his words, not from theory. Banquet quick math auto-grat defaults 23.

**Night Forecast MERGED (8/6, Evan's direct ask in Cowork — supersedes the 8/5
"simplified accordion" note, this is NOT a clobber):** Evan asked to combine the
forecast and the Everybody's Night accordion into ONE tool — "one big grid view",
tip % instead of the multiplier (multiplier deleted, he never used it), and the
busser/expo/bar money visible right off the take-the-cut decision. So: calcEX() and
the accordion are GONE ON PURPOSE, replaced by a single calcIP() + nightFor() engine
in 6-app.js. One input chain: day (prefills covers/teams/cktail/bussers/expo/bar from
the schedule) → books + walk-ins → avg $pp → Tip % (default 20.8) → optional REAL NET
override (ipNet — when typed it beats covers × spend) → counts. One output: verdict
banner, then People/Net/Team sales/Team earned/Front/Back/Bussers/Expo/Bar as one kpi
grid, then the staffing-model table. The 8/5 simplification survives inside it: no
hours, no wages, no polisher payout row (WAGES stays parked in 5-data-quiz.js), pools
split evenly per role, expo 0 = no expo line. The verified numbers still hold: net
8000 / 20.8% / 7 teams + 2 cktail / 2-2-3 counts → team 952, earned 164, 82/82,
busser 63, expo 22, bar 28 — test-sched.py asserts every one. Tripwire: if ipNet or
the merged grid vanish, THAT is the clobber — check calcIP()/nightFor(). The mobile
More-sheet control proxies (#shSzDn/#shSzUp/#shDark → header buttons) are untouched
and still the law.

## Handbook + Vocabulary (added 8/5)

Evan transcribed the official Employee Handbook; it lives as `HANDBOOK` (14 accordion
sections, faithful but readable) at the end of the How We Work tab, and the vocabulary
sheets as `VOCAB` in their own More tab (key: vocab). Both are in 5-data-quiz.js and in
global search. Known conflict handled in-text: handbook says 18% big-party grat, floor
runs 20% today — newest word wins, the handbook section says so. HR update 8/5: Darla McKnight is gone —
Lillian Speedy took HR (she's also Director of Sales/banquets). Say "Lillian" casually
in app text. The old HR phone/email (817-889-1155 / darlarmc@yahoo.com) STAYS in the
grievance section on Evan's call — both forward to Lillian. The handbook calls itself confidential
— the repo is public; Evan decides whether it pushes.

## Display + exact-night (added 8/5 evening)

Header controls: A− / A+ step body zoom through [0.85, 0.925, 1, 1.075, 1.15]; the Dark
button toggles `html.dark`, which remaps the CSS vars to a dark warm palette on the same
brand hues (oxblood/cream/gold — do NOT introduce new hues). No storage APIs allowed, so
both reset on each open — that's by design, don't "fix" it with localStorage. The
"Mined from the real Greenwood training handouts" note is deliberately removed — don't
reintroduce provenance notes. Night Forecast gained an "Exact night" accordion: floor
net (teams + cocktailers combined) + tip % → slices (cocktailer = 0.7) → pipeMath per
slice with real tips. Evan loves the private-room capacities line in Banquet quick math
(Smockton 70/125, Curry 72/125, Lounge 25, Vault 15, book through Lillian) — keep it.

## Everybody's-night rules (Evan, 8/5 late)

Wages: busser $5/hr, expo $10/hr, food runner $10/hr (WAGES const). Bar = tipped-minimum
wage ($2.13 placeholder — VERIFY real rate) + the 1% tip-out pool + their own bar-top
tips (not modeled — bar shown as a floor). COCKTAILER PAY = 50% of one team = same as
one server (T.earned/2). CKTAIL_WEIGHT .7 is ONLY how floor sales slice up — don't mix
the two. Polisher income = $10/team + $5/cocktailer when scheduled. Expo count 0 = no
expo pool, teams keep the line. The Everybody's Night accordion in Night Forecast takes
floor net + tip % + hours and prints every position; busser/expo/bar counts prefill from
the posted schedule day. Also 8/5: the porterhouse was NEVER wagyu — "Australian Wagyu
Porterhouse" renamed USDA Choice Porterhouse everywhere, old name archived in Specials
past ($150, not $180).

## Home grid + wine types (Evan, 8/5 late)

Before-you-walk-up grid: STARTERS FIRST (5-12 min, 15 max), then soups/salads/desserts,
entrees, checkback. The Manager-alert tile is gone — he hated the square; the $250+/
Bordeaux-glasses fact lives in "The wine move" card. Wine tab: every wine carries `v`
(varietal, WINE_V map in 2-data-wine.js) and `btg`. The category chip row is replaced by
a Serve row (all/glass/bottle) + a Type row (Cabernet, Red Blends, Pinot Noir, Merlot,
Other Reds, Chardonnay, Sauv Blanc, Pinot Grigio, Riesling & Moscato, Rosé, Bubbles) —
type filters cross bottles AND by-the-glass, which was the whole point. Pomerols count
as Merlot, white Burgundy as Chardonnay. New wines added later MUST get a WINE_V entry
(they'll fail the test if the type is missing).

## Locked 8/6 + distribution state

Comps come OFF team net before tip-outs; promos do NOT; gift cards DO hit net sales;
voids still open. Banquet 3% is ONLY for banquets booked through Lillian (23 = 20 + her
3) — walk-in big parties are NOT banquets. Esso Affo: FRONT server pours tableside.
Bartender wage $2.13 confirmed. At The Orchard (the 11/30 second draft line) was a fall cocktail and left with the winter swap (12/1); what pours off the second line now is OPEN. Espresso $8 and loaded-potato +$3 are BEST GUESSES — keep the verify tags until
Toast confirms. Events are dated in Specials (8/13 Sangria, 9/8 golf, 9/17 Prisoner
dinner, RSVP Lillian@mosgreenwood.com — her real email, used app-wide now). "About this
app" note lives at the end of How We Work. STILL OPEN for distribution: voids, 45-day
$120?, espresso/potato confirms, primavera add-on prices, La Marca/Mionetto bottles,
tequila-page photo, the 13 chef questions (printable PDF made for Chef Miguel), staffing
bands (Evan owes numbers), hosting decision (repo is public — Evan choosing between
keeping it, private+file-sharing, or private+Cloudflare Pages).

## Study tab build-out (8/6, for distribution)

MC bank is now 151 questions (was 65) across topics: steak, food, wine, cocktail,
allergen, service, money, house, ops. HARD RULE for new questions: locked facts only —
never quiz an unverified price (no 45-day $120, no espresso $8 guess). o[0] is always
the correct answer; engine shuffles. Topic chips filter the bank (QTOPIC); the engine
runs on a swappable QBANK so games feed it generated questions: vocabQuiz() (10 from
VOCAB, wrong answers are other real definitions) and priceBlitz() (10 from live
MENU/COCKTAILS/BTG prices — distractors are neighboring real prices, so the game stays
current automatically). orderGame() is a tap-in-order greet-flow game (GREET_STEPS).
Perfection round same day: length chips (10/25/whole bank, QLEN),
TODAY'S 10 (date-seeded via mulberry32 — the same ten for the whole team all day, order
still shuffled per person), a progress bar (.qprog), grade lines on the results screen,
a real 60-second countdown on Price Blitz (QTIME, cleared by startQuiz/finish), two more
auto-games (garnishMatch from live garnishes, nameBottle from live wine pitches with
same-varietal distractors), and orderGame is generic (ORDER_SEQS: greet 5 steps,
allergy protocol 6 steps). Games are .qa cards under their own Games header. One dupe
removed (6+ grat — the original keeps it, now with the must-tell-the-guest clause).
test-sched.py validates bank shape, lane purity + lengths, daily determinism, every
generator, the armed blitz timer, both order games run perfect, and the progress bar.
Home tile says "Quiz & games."

## Oysters (Evan, 8/6) + what still needs asking

Menu answer is **Blue Point** — the classic East Coast oyster, historically from Blue
Point on Long Island, now used broadly across Long Island Sound / Connecticut. Mild,
balanced, clean salt, sweet finish, crisp. What actually shows up most nights is bigger
**New Jersey** stock out of **Cape May** — thicker, meatier, brinier. Evan also names
"Violet Skies" for the big Jersey ones; that is a purveyor/varietal brand and the exact
spelling has NOT been confirmed off a box or invoice — do not print it in the app until
it is. Current app text says Blue Point as the menu answer, Cape May New Jersey as the
reality, and tells the server to say what is actually in the box tonight.

**Oysters Rockefeller** added to Starters and the allergen matrix. Baked/broiled on the
half shell: butter, breadcrumbs, spinach-and-herb green puree (parsley, tarragon),
Parmesan, dash of hot sauce, on a pan over a bed of salt with lemon, oyster forks.
Allergens differ from the raw oysters — dairy, gluten, allium, capsaicin, plus alcohol.

ASK NEXT SHIFT (Evan's list):
1. **Rockefeller price** — app carries $45 as a placeholder, flagged VERIFY. Evan guessed
   $35 then $45; get the real number off Toast. Do NOT quiz this price until confirmed.
2. **Does our Rockefeller puree actually contain a liqueur?** The classic recipe does;
   ours is unconfirmed. This is an alcohol-allergy answer, so it matters.
3. **Exact oyster varietal names off the box** — confirm "Violet Skies" and Cape May, and
   whether the Blue Points really are Blue Points or just called that on the menu.

## Bottom-bar Food Menu icon — do not revert (Evan, 8/6 and again 8/7)

`BOTTOM`'s Food Menu slot uses `ICONS.menu` — the SAME fork-and-spoon SVG as
`QAICONS["menu|"]` on the Home tile. It must NOT be the star. Evan asked for this twice;
a Cowork round put the star back in between, which is how it got asked for twice. The
star stays defined in ICONS, unused, for a specials section inside the food menu later.
If you are syncing and see `["menu","Food Menu","star"]`, that is the regression.

## Privacy — this folder gets shared

The app is shared with coworkers and may sit in a PUBLIC repo. So:

- Evan's personal earnings, schedules, per-night history, and manager notes stay OUT of the
  app and out of this folder. That data lives in `../2026-08-04-mos-backtrace-worksheet.xlsx`
  (parent folder, gitignored pattern) — never copy it in here, never commit any xlsx.
- Everything about the Tequila Dinner was deliberately deleted. Do not reintroduce it.
- No dated "proof" references and no lounge-average claims — both were removed on request.

## Open items (Evan is chasing these at work)

- Big 8/4 verification round CLOSED: porterhouse ($150 USDA Choice, 15 oz strip + 8 oz
  filet + 25 oz bone), Australian Wagyu (32 oz $140), A5 $25/oz, PD on menu, Marsala build,
  banquet 23%/Lillian 3%, shared fryer, wonton egg, kung pao = treat as peanuts,
  Advice From John = Orin Swift (not Buehler). Australian Wagyu Tuesday + 14 oz bone-in filet +
  six printed cocktails retired to archives.
- STILL OPEN (see 2026-08-04-allergen-chef-check.md in the parent folder): ponzu and miso
  soy-sauce wheat, blue cheese/crab dip mayo, demi and au gratin flour, calamari breading
  egg, Chicken Parmesan $39 entree real or not, Marsala/salmon prices, 45-day dry-aged
  price + oz, banquet minimums (ask Lillian). Newer opens: do comps/voids come off team
  net sales before tip-outs (Evan wants this chased);
  wine decanting threshold ($250+ = Bordeaux glasses is known, decant rule is not);
  photos owed: wine BTG, dessert menu, straight tequila, cut specials board.
- Facts locked 8/4 round 4: every steak is buttered by default but CAN be made fully
  butter-free on request; soup of the day is COMP with entrees ($4 upcharge to bisque or
  French onion); chili is off the menu for now; kung pao has peanuts; ponzu = regular soy
  sauce (not GF); iced tower CAN go GF (crackers/brioche/wontons ride separate); crab cake
  95% crab with breadcrumbs; meatballs = steak trim + breadcrumbs; brussels = balsamic
  glaze now; Marsala $35 / Bourbon Salmon $45 / Cajun Salmon $35; Chicken Parm $39 entree
  is real; celebration drop = free Sundae or comp cookie; sorbets off-menu; banquet
  minimums negotiated per event by Lillian; two tap lines (Smoked Draft OF; the second was At The Orchard until the 12/1 winter swap, now OPEN).
- PHOTO ARCHIVE MINED 8/4 (all 187 read; catalog at ../archive/photo-catalog.md). New
  "How We Work" tab (key: house) under More holds: mission, 16 Points of Passion,
  Isaac's 11 Non-Negotiables, back + front server steps of service, expo side work,
  tableside mise en place master list, uniform + house facts. Enrichments: Farbuckle
  full show, tower pasta procedure, king crab setup, house salad build, ranch recipe
  flags, oyster warm/cold, Kristen trivia, Buffalo Trace
  Dinner archived, premium-wine selling lines, +8 quiz questions (65 MC total).
- Evan will dictate his back-server SIDE WORK list and the manager CLOSING TASKS —
  side work goes under the More group, not a main tab (his call, 8/4).
- Service facts locked 8/4: pre-shift 4:15 daily (MOD runs it); busser waters, front
  greets/drinks/apps, BACK drops soup-salad and introduces themselves; bread ALWAYS with
  soups and salads; offer cracked pepper every soup/salad drop; course order apps →
  soup/salad → entree; MANAGERS open and pour all wine bottles; only TWO draft lines;
  checkout is hand math (Toast only totals non-cash); Chef Miguel G runs the kitchen;
  A5 show = manager cut, Hanzo knife, butcher's block, torch + rosemary salt, Kobe Hanzo
  steak knife presets; staffing floats 2-7 teams by covers, most days 3-4.
- Calibration: he'll bring Toast screens with guest counts and teams-per-night.
- DONE 8/4/2026 — published from Claude Code. Public repo: https://github.com/aasenevan-dot/mos-app
  Live app: https://aasenevan-dot.github.io/mos-app/ (his GitHub account is **aasenevan-dot**).
  After any change: `python3 build.py && python3 test.py`, then
  `git add -A && git commit -m "update" && git push` — the live link refreshes itself.

## Schedule tab (added 8/5, history added same day)

All schedule data lives in build/5b-data-sched.js: `SCHEDULE` (current posted week) and
`SCHEDULE_HISTORY` (37 weeks, 11/19/2025 - 7/29/2026, no gaps — every sheet since opening,
transcribed from 44 photos in Evan's "Schedules 11:25-7:26" folder by an agent team).
Cells are verbatim: blank = not scheduled, OFF = blacked-out box, RO/ro = requested off,
numbers = start times as written (345 = 3:45), trailing ? = hard-to-read photo. History is
AS POSTED — trades/call-offs/cuts happened after, and the tab says so. Weeks that existed
as two photos (5/20, 5/6, 4/29, 4/1, 3/25) kept the revised/fuller printing, noted in the
entry. 12/17 was stitched from a torn two-page sheet.

The tab renders: today's roster (re-checks the clock every minute, flips at midnight),
the current grid, then a history week picker with tap-a-day rosters. When Evan sends a
new week's photo: transcribe into a new SCHEDULE object, push the old one onto the FRONT
of SCHEDULE_HISTORY, rebuild. `test-sched.py` covers the roster, the midnight flip (real
62s wait), the off-week message, and the history browser — run it after any schedule change.

The master Excel (../2026-08-05-mos-schedule-history.xlsx — parent folder, NEVER in this
repo) mirrors the same data: stacked grids, a filterable every-shift sheet, and a week
index. NOTE: real first names + shifts are in the app file and this repo is public —
Evan decides what gets pushed.

## Delivery ritual after any change

Build, run test.py, then give Evan the fresh `index.html` (it also replaces
`Restaurant/index.html` and the dated html in the parent folder, and the "mos-cowork"
desktop artifact when working through Cowork). If the GitHub Pages repo exists, commit
and push so the live link updates too.

## Menu-bible enrichment round (8/6)

Evan supplied a 61-page transcription of the old training "menu bible" (Prime 47-era —
same company, merged; leave the old branding in the past). We mined it for prep detail,
ingredient builds, pitch logic, and service cues and rewrote most food descriptions with
it. RULES USED, keep following them: chat-locked facts ALWAYS beat the manual (brussels =
balsamic, ponzu not GF, kung pao HAS peanuts, porterhouse = USDA Choice $150, miso cure
48-72h, A5 $25/oz, bisque $11, current prices beat manual prices everywhere); manual
allergens are UNRELIABLE (it missed egg on crab cake, fin fish on salmon, gluten on
primavera linguini) so allergen changes were ADD-ONLY (added: egg on crab dip + au gratin,
fin fish on shrimp-cocktail Worcestershire, nightshade on bisque tomato, capsaicin on goat
cheese cayenne, tree-nut caution on kung pao); never cite the manual in app text.
Evan verified the open items same day: kung pao = treat as BOTH peanut and tree nut
(which one exactly is a chef question); crab dip = corn tortilla chips with cajun dusting;
miso seabass keeps brussels + coconut risotto; Caesar anchovies are an OPTIONAL
no-upcharge side and bonito flakes are in the dressing (bonito = confirm with chef);
lava-cake tableside flambe is REAL (alcohol flag added); brown-butter dry-ice show is
REAL (hot water over dry ice in the bowl); goat-cheese tableside honey REAL;
Filet & Lobster $105 / Twin Tails $100 CORRECT as-is; green beans + seared blackened
scallops ARCHIVED (allergen rows marked, past-specials entries added); Steak 47 = 4 oz
filet base, upgrades price as filet price + the $25 topping (6 oz $79, 10 oz $104) —
the shrimp/scallop U-sizes are unconfirmed (old sheet U-10/U-12, Evan remembers U-5).
Still out from the bible on purpose: blackened-tuna starter, bone-in center-cut ribeye,
truffle mash as its own side — old dishes, not current.

## The Mo's Book — now IN the app (8/6 late)

Evan's ORIGINAL 3-page Mo's Training Itinerary (the opening-team plan, ~18 hrs) became
"The Mo's Book": a 12-chapter training book whose table of contents IS that itinerary
(Start Here, Day 1 Orientation → Day 10 Friends & Family, The Get List). It reads INSIDE
the app now — How We Work → the book card → contents → tap a chapter → Prev/Next.

**Editing workflow — book.md is the master, never edit 5c-data-book.js:**
`book.md` (repo root) → `python3 mkbook.py` → writes `build/5c-data-book.js` (`const BOOK`,
[{t,plan,h}]) → `python3 build.py`. mkbook.py splits chapters on `# `, converts `##`/`###`
to .bkh/.bkh2, `- ` to .steps lists, `**bold**` to <b>, and "STILL TO GET" lines to
.getline callouts. Chapter HTML is pre-escaped and injected RAW in 6-app.js — never esc() it.

Reader code lives at TOP LEVEL in 6-app.js (between build() and BOOT), not inside build(),
because the contents rows and nav buttons use inline onclick and need real globals:
`openBook(i)` (no arg = contents), `closeBook()`, `bkShort()`, `var BOOKCH` (no initializer).
The house tab wraps its old content in `#houseMain` and the reader renders into `#bkWrap`.
Book chapters are searchable (they route to the house tab).

**The book is DOWNSTREAM of app facts.** App data updates first; book text only on request.
Fine-dining verbiage layer is deliberate ("less tender," never "tough"; "my pleasure," never
"no problem"). Gaps are marked STILL TO GET in-text and collected in the Get List chapter —
floor plan with table+seat numbers, opening handouts, gift-card how-to, banquet count sheets,
tequila page, original handouts and tests, mock-serve checklist. PDF/markdown copies also
live on Evan's Mac (Restaurant/2026-08-06-mos-book.pdf and .md).

## Meals & Moments (8/6) — off-site community meals

`OFFSITE` + `OFFSITE_NOTE` in 5b-data-sched.js, rendered by `offsiteBlock()` in the Schedule
tab right under live music. Same pattern as LIVE_MUSIC: dates stored "M/D", year comes from
SCHEDULE.year, anything already past drops off by itself. It is a LIST not a map because two
events share 8/9. Current: 8/9 Heart & Soul Church (Fishers) 12–2, 8/9 Real Life Church
(Greenfield) 7–9, 8/23 Life Church (Fishers) 11:30–1. Volunteer contact is Yaris,
admin@prime47carmel.com / 317.703.4284. Searchable under "Meals & Moments".

## 8/7 round — menu corrections, mise en place, desktop header

- **45-Day ribeye renamed** to "45-Day 22 oz Dry-Aged Bone-In Ribeye" (ounces in the NAME,
  so the price column is just the price). Description now tells the dry-age story: moving
  air pulls moisture and concentrates the beef, enzymes break proteins into amino acids and
  soften connective tissue → deep nutty brown-butter richness. Price still VERIFY.
- **Seasonal oysters presentation:** bed of ice, dry-ice smoke out of the middle (hot water
  sets it off), Tabasco + Zesta crackers, cocktail forks already on the table before it lands.
- **Wagyu tacos:** light balsamic vinegar glaze over the top — that glaze IS the sauce.
- **NEW `HOUSE.mise`** (5-data-quiz.js) → "Mise en place — what goes down with what"
  accordion in How We Work, above the tableside list. 7 groups: preset-before-the-food,
  starters, soup/salad/bread, steaks and entrees, sides, desserts, tableside shows. Shape is
  [title, subtitle, [lines]] and lines carry HTML. Searchable under "Mise en place".
  Evan's locked rule: the COCKTAIL FORK is preset BEFORE the plate for shrimp cocktail, king
  crab legs, oysters, both towers, the 5 oz lobster tail add-on, and the twin tails entree.
  CSS gotcha: `.steps li b` is display:block by design (label-led lists) — for mid-sentence
  emphasis use `<b class="inl">`, which the new `.steps li b.inl` rule keeps inline.
- **Desktop header cleaned:** A−/A+/Dark are OUT of the tab row (they crowded it and the row
  scrolled). The buttons still exist inside `<div id="hdrCtl" hidden>` because the More sheet
  clicks #szDn/#szUp/#darkT by id — do NOT delete them. Desktop tab row now wraps+centers
  with 11.5px/8px sizing, mask fade off, hwrap max-width 1280: all 12 tabs visible on one row
  at ≥1280, a balanced two rows at 1024, never a sideways scroll.
  TWO CSS TRAPS hit here: (1) the `@media(min-width:769px)` block lost its closing brace and
  silently swallowed the dark-mode rules — always re-check brace balance after editing head
  CSS; (2) `@media(pointer:coarse)` sets big nav buttons and comes later in the sheet, so a
  touchscreen laptop/iPad-landscape wrapped the row — there is now a min-width:769px override
  placed AFTER the coarse block to win it back. Keep that ordering.

## The picture project (8/7) — dish photos in the app

Evan started a standing project: every new item gets a photo, and we keep a running
have/don't-have list. **Two hard rules from him: (1) NO photos in the Study & Quiz tab —
ever; test-sched.py guards this across all eight quiz/game modes. (2) Never write filler in
the app about missing photos ("more coming soon") — a missing photo just renders no image
slot, silently. Also do not put photo-project meta (sourcing, counts, the shot list) in the
app at all.**

Source folder is Evan's Mac: `Desktop/Mos-Dish-Photos` — "By dish name/" (37 originals),
"Web ready/" (slug names + 260px square thumbs), photo-index.csv, README.txt. They were
photographed out of the printed menu binder for the guest app, so they carry paper grain;
real plate photography is the eventual upgrade.

**Pipeline:** stage the square thumbs → `python3 mkphotos.py` → writes
`build/5d-data-photos.js` (`const PHOTOS`, keyed by the EXACT menu item name → 200px q70
jpeg data URI) → `python3 build.py`. Photos are embedded, not linked, because the app is one
self-contained file — that costs ~450KB and puts index.html a touch under 1MB. If it ever
needs to shrink, drop PX/Q in mkphotos.py; 180px q70 saves ~80KB. `ALSO` in that script lets
one photo serve a second item (Filet Mignon covers the kids 4 oz).

**UI:** 62px square thumb in the left of each Food Menu card (`.crow.hasimg` + `.dishimg`),
tap opens a lightbox (`#lb`/`#lbin`, `openPic(name)`/`closePic()`, top-level functions
because the thumbs use inline onclick; backdrop click and Escape both close). A dish with no
photo renders the plain header row — no placeholder, no note.

**The shot list:** `python3 mkshotlist.py` regenerates
`<date>-mos-picture-shot-list.md` from live app data — have / reshoot / never-shot /
not-a-plate, plus the cocktail list as the next wave. RESHOOT and SKIP are hand-maintained
dicts at the top of that script. Regenerate it whenever the menu or the photo set changes.
Status at creation: 38 of 91 menu items covered, 5 need reshoots, 47 never shot.

## 8/7 later — Food Menu absorbs Specials, compact rows, ranch recipe

- **The Specials tab is GONE.** All of it merged into the Food Menu tab, which now sits in
  the Specials slot on the bottom bar (`["menu","Food Menu","star"]`) and is titled
  "Food Menu & Specials" in the top nav. `#p-specials` no longer exists — every specials
  search hit routes to `"menu"`, and "specials" came out of the addJumps list.
  Order in the tab: Running right now (SPECIALS_ON minus events) → Coming up (the dated
  events) → rotating entree specials → steak temps → A5 pitch (now a collapsed accordion,
  it used to eat half the screen) → the menu sections → standing soups → SOTD archive →
  dressings → RECIPES → off-menu cuts → past specials → the living-list note.
- **Compact rows, borrowed from the guest app** (Evan likes that pattern). `mCard()` builds
  every food/special card: thumb + name + price always visible, description clamped to two
  lines with a chevron, `mToggle()` opens the full text and the tag. Only rows whose
  description runs past 105 characters get `.canopen` — short ones just read straight
  through with no chevron. Tapping the THUMB still opens the lightbox (stopPropagation on
  the image so it does not also toggle the row).
- **Sea Scallops photo REMOVED** — it was a different dish (corn, not butternut puree).
  Dropped from mkphotos.py DISHES; logged in mkshotlist.py RESHOOT so it stays on the list.
- **Short Rib Pasta and Stuffed Chicken Breast are ARCHIVED** — off the menu. Same treatment
  as Forest Mushrooms: entry stays with "ARCHIVED — off the menu" leading the description and
  an "Archived" tag, allergen row noted, and both added to mkshotlist.py SKIP.
- **NEW `RECIPES`** in 4-data-food.js — house spec cards, rendered as accordions near the
  dressings. First one is the fresh ranch. Card allergen lines are NOT gospel: the ranch card
  says dairy only, but it is built on mayo, so egg is flagged too and the note says why.
  Adding another card = one more object in RECIPES.
- Test note: the desktop tab-count check now reads `TABS` off the page instead of hardcoding
  12, so removing or adding a tab does not fail it.

## 8/7 round 2 — Food Menu redesigned guest-app style

**Layout, top to bottom:** "★ Specials running right now" → "Not running right now" (the two
rotating salmon, each tagged so nobody pitches one that is off) → the menu sections, each with
its own jump chip → Soups → Dressings → RECIPES → **Archives** (a set of CLOSED accordions:
the full SOTD archive, off-menu cuts, past specials) → the living-list note. Reference material
now lives where it belongs instead of at the top: steak temps are a closed accordion INSIDE
"Prime 47 Cuts & Wagyu" (via `SEC_EXTRA`), and the A5 pitch opens from the Japanese A5 dish
itself (via `DISH_EXTRA`). Do not put either back at the top of the tab.
The jump-bar chips come from `addJumps("menu")` — do NOT add a second chip row, that was tried
and duplicated. Note for tests: chip labels repeat the section names, so section ORDER must be
measured from `.sechead h2` elements, never from innerHTML indexOf.

**Dated events moved OUT of the food menu.** New `EVENTS` in 5b-data-sched.js + `eventsBlock()`
renders them on the Schedule tab above live music, same M/D + drop-off-when-past pattern.

**Data:** towers are now "Semi-Pro $98 / Baller $190" — Semi-Pro is 6 oysters, 3 shrimp, ~½ lb
crab plus the tuna salad and lobster salad (those two come with both sizes and are NOT portioned
in the copy); Baller doubles the counted items; the roasted tower's Semi-Pro is half the seafood.
Porterhouse (both the USDA Choice and the old Australian Wagyu archive entry) = roughly a 26 oz
strip, 12 oz filet, 10 oz bone, varies with the cut. Chili line leads with the $4 soup-course
upcharge. 10 soups added to SOTD (18 total) and Poblano → Roasted Poblano. Chicken Marsala moved
from rotation to SPECIALS_PAST. Ranch got `tip` (fries pairing), truffle fries and the Prime Beef
Burger both carry a ranch suggestion.

**Search audit (8/7)** — real gaps found and fixed, keep these: `RECIPES` is searched now;
three synthetic "Money tool" entries route plain-language money questions to the calculator;
day-of-week roster search answers "who works friday" (the sheet abbreviates to TWO letters —
"Fr" — so match on `slice(0,2)`, a three-letter compare silently matched nothing); `matchesNum()`
is a second matcher that IGNORES bare numbers, because "how much do i make on 4000" was being
killed by the 4000. Synonym map grew (percentages→percent, ounces→oz, works→schedule, etc).
Audit script pattern: run ~45 real server phrasings and assert none return zero.

**`mkquestions.py`** now generates the open-questions PDF AND appends the pictures-needed list,
both pulled from live app data so they cannot drift. RESHOOT/SKIP dicts are hand-maintained in
both mkquestions.py and mkshotlist.py — keep them in step.

**Open naming question:** Evan asked for a dinner listed beside the Buffalo Trace dinner that
sounded like "keelah". Not guessable — it is on the questions PDF for him to confirm, and
nothing was written into the app.

## 8/7 QC round — cleanup, previews, wine move, protocol

- **`qc.py` is NEW and should be run after any data edit** (`python3 qc.py`, before the test
  suites). It catches what a blanket find-and-replace breaks: empty prices/descriptions,
  duplicate dishes, PHOTOS/LEADS keys pointing at nothing, allergen flags outside
  ALLERGEN_LIST, provenance stamps leaking back into rendered data, WINE_MOVE naming a wine
  that is not on the list, an item both running and archived, duplicate soups. It earned its
  keep immediately — a blanket `"$35"` → `""` replace silently wiped the A5 Nigiri PRICE
  while cleaning a tag. Never blanket-replace a bare price/tag string again.
- **Tags cleaned.** "Menu marks GF" is gone everywhere — the tag is just **GF**, and a legend
  at the foot of the food menu explains it is the printed menu's mark, not a GF kitchen.
  Tags that merely repeated the allergen row (e.g. "Dairy, egg, gluten") were removed, and
  the risotto no longer says "NOT vegetarian" because the description already says chicken stock.
- **`LEADS`** (4-data-food.js) — the one line a collapsed menu row shows. Keyed by dish or
  special name; anything without an entry falls back to `firstLine()`, the item's own first
  sentence. Rule enforced by test: no preview over ~115 chars and none cut off mid-word.
  If a description gets longer, give the item a LEAD rather than letting it truncate.
- **Homepage:** the "Three answers people miss" tile is REMOVED. The wine move is now a real
  pre-table card built on `WINE_MOVE` in 2-data-wine.js — three by-the-glass pours (Post &
  Beam Chardonnay, Belle Glos Pinot, Caymus Cab) framed lighter-and-smoother vs
  bigger-and-richer, the bottle logic in Evan's words (two glasses with a refill coming = a
  bottle; three glasses = a bottle every time, and the rest gets corked to take home), three
  step-up bottles, and the rule that a MANAGER opens and pours every bottle with $250+ getting
  Bordeaux glasses. Training anchors stay at the bottom — Evan likes them there.
- **Allergy protocol reordered and shortened to 6:** ask → ring it in Toast → back server →
  expo → chef → manager. The old "never guarantee anything from a study sheet" step is
  DELETED (that caution still lives on the allergen tab's warning note). The allergy
  order-game recap was updated to match; it reads PROTOCOL directly so it stays in step.

## 8/7 round 3 — regions, Reference tab, drinks archive, Spinalis

- **`REGIONS` rewritten** (2-data-wine.js) — now [region, short why-it-matters, the longer
  explanation]. Column 2 is capped at ~46 chars ON PURPOSE so it can sit beside a wine name
  ("warm and dry", "fog-cooled", "thin soil, high up", "cool, volcanic soil"). A test enforces
  that length. Column 3 explains the CAUSE, not just the taste — that was Evan's ask: what the
  place actually does to the grape. Individual wine `r` fields carry the same idea in
  parentheses where useful. Removed the last "added on the 7/3 sheet" stamp (Dona Paula Malbec).
- **NEW tab: "Reference & Archive"** (`extra`, last in TABS, reached through More). Holds Wine
  of the Week (MOVED off the wine tab), the region cards, archived cocktails, the resolved
  conflicts table, and the private rooms. Everything is a CLOSED accordion — same feel as the
  food menu. This is where good-but-not-shift-critical material goes from now on; do not delete
  content to declutter a tab, move it here.
- **Archived cocktails no longer appear under "All drinks"** — `drinkFilter.grp==="all"` now
  excludes `grp==="verify"`, so they only show when the Archive chip is tapped. People were
  reading them as orderable.
- **The header logo is a home button** (`#brandHome` → `go("shift")`). It is a real `<button>`
  now, styled flat; keep it that way for keyboard and screen-reader users.
- **Spinalis is TWO entries:** "Spinalis / Ribeye Cap" at $14/oz as a cut special (runs six
  days) and "Spinalis Sunday" at $10/oz as a weekly feature, sitting next to Ladies Night.
  The porterhouse, the tomahawk, the spinalis and the A5 all say a MANAGER cuts them tableside.
- Both rotating salmon specials now carry "? VERIFY price".

## 8/7 round 4 — Claude Code merge, plus one archive cleanup

Evan did a round in Claude Code on his Mac and pushed it. Cowork cloned HEAD (`d7eb221`),
diffed 13 files, confirmed every marker from the previous Cowork round was already in the repo
(`brandHome`, `p-extra`, `WINE_MOVE`, `grp!=="verify"`, `LEADS`, `mlead`, `fog-cooled`,
`Spinalis Sunday`), and adopted Claude Code's five differing files wholesale. Nothing from
either side was lost.

**What came from Claude Code — do not revert any of this:**
- Caymus Napa Valley repriced $160 → $155 in both `WINES` and `WINE_MOVE`.
- "Ahi Tuna & Wagyu Beef" moved out of Surf & Turf into `SPECIALS_PAST`, tagged
  "off the current menu".
- `PROTOCOL` condensed from 6 steps to 3: ask what kind of allergy → ring it in Toast →
  tell your back server, expo, the chef and a manager.
- New `SPECIAL_DAYS` map + `SPX` render logic: specials are gated by weekday, and anything
  not running today drops below the Kids Menu under "Not running right now".
- **The Food Menu tab icon is a fork and spoon, NOT a star.** A previous Cowork round
  reverted this once already. Leave it alone.
- The "Chef Miguel Garatachea's kitchen" bullet was dropped from FLOW.
- `test-sched.py` made machine-portable with `pathlib` — no more hardcoded paths.

**What Cowork added this round — one consistency pass, nothing else:**
- Archived dishes no longer sit inside the live menu shouting "ARCHIVED". Short Rib Pasta,
  Stuffed Chicken Breast and Forest Mushrooms moved out of their menu sections into
  `SPECIALS_PAST` with the tag "off the current menu" — the same pattern Claude Code used for
  Ahi Tuna. They now live under the Archives dropdown at the bottom of the Food Menu.
  Menu items 94 → 91.
- Their allergen rows STAY (a server still has to answer for a dish someone remembers). The
  note now opens with a plain "Off the menu." instead of "ARCHIVED — off the menu."
  Ahi Tuna, Seared Blackened Scallops and Roasted Green Beans were normalized to match.
  The word ARCHIVED no longer appears anywhere in the food data.
- `LEADS` entries added for the three moved dishes so their collapsed previews stay under the
  115-char rule the test enforces.
- **Two tests were too strict and are now correct:** the PHOTOS-orphan check in both `qc.py`
  and `test-sched.py` only looked at `MENU`, so a photo of an archived dish read as an orphan.
  Both now accept `SPECIALS_ON` / `SPECIALS_ROTATION` / `SPECIALS_PAST` too, because
  `mCard()` renders those cards with `dishPic()` exactly like menu rows.

Green after the merge: qc.py CLEAN (91 menu items, 88 allergen rows, 37 photos, 44 leads,
18 soups, 3 protocol steps, 55 dishes still without a photo), build 1,036,813 bytes,
test.py ALL GOOD, test-sched.py ALL GOOD.

## 8/7 round 5 — Claude Code merge #2, the one drink list, flags, and the slideshow

Second Claude Code round adopted from repo HEAD `71f5fe6` ("Shorter section names, menu
restructure, flags out of the dropdowns"). The repo already had every Cowork round-4 marker,
so all four differing files were adopted wholesale.

**From Claude Code — do not revert:**
- **MENU restructured 10 sections → 7:** Starters (Seafood Towers folded in), Soup & Salad,
  Entrees (Prime Cuts + Surf & Turf + Exclusives merged), Accessories, Desserts, Lounge,
  Kids Menu. Section names are SHORT on purpose.
- **`ENHANCE` left MENU** and is now one table opened from the top of Entrees, the way the
  steak-temperature table rides with the cuts. Ten rows.
- **Flags ride beside the dish name** (`.mflag` chip) instead of hiding in the dropdown.
- The Spirits & Beer tab was removed; its content moved onto the Drinks tab.
- Section headings renamed: Every Bottle, Pairing Finder, Go-To Pitches, Regions, Garnishes,
  Flavors, Drink Menu, Checkout, Splits, Specials, Old Specials.
- The three standing soups lost their section heading and are a one-line footnote now.

**Cowork fixed a real CSS bug in the adopted head.** The flag comment was written INSIDE the
selector — `.mitem /* ... */\n.mflag{...}` — which CSS parses as the descendant selector
`.mitem .mflag`. Result: flag chips inside the Enhancements table got no chip styling at all
(transparent, no border, 13.2px instead of 10.5px), and `.mchev` lost its `.mitem` scope.
Comment moved above the rule. **Rule: never put a comment between a selector and its brace.**
The chip length cap is now the named constant `FLAGMAX` (33) in 6-app.js — one place, used by
both `mCard()` and the Enhancements table.

**The Drinks tab is ONE organizer now (Evan 8/7).** It was a cocktail grid followed by eleven
separate bottle tables — bourbon, Bardstown, high-end whiskey, Tennessee, scotch, cognac,
tequila, draft, cordials, coffee, beer. Evan: *"how do we have the wine organizer with every
bottle? We need every drink here... It needs to pretty much copy the layout of it."*
- `buildDrinkIndex()` flattens COCKTAILS + SPIRITS + BEER into one `DRINKS_ALL` array of
  uniform cards. 136 drinks.
- Filter chips (`DRINK_CATS`) plus a price row (`DRINK_BUDGETS`), mirroring the wine tab.
- `drinkCard()` takes the uniform shape and drops empty rows, so a bottle with only a
  descriptor and a cocktail with a full build render as the same object.
- `DRINK_NOTES` holds the four rows that POINT somewhere instead of naming something pourable
  (the two draft cocktails, which point back to their cards, the missing tequila page, the
  coffee-cocktail cross-reference). They render as notes under the grid, not as cards.
- Only three headings left on the tab: Garnishes, Flavors, Drink Menu. A test enforces that.

**Flags earn their place (Evan 8/7).** *"Flags need to be important."* GF stays. Removed:
U-6, 95% crab, trim + breadcrumbs, dry aged (the name says it), biggest side upsell,
celebration play, new on the menu, cold water, GF (base), the Moscato pairing, and the chili's
second "off menu". Rewritten: the 45-day ribeye says **Manager cuts tableside**; the white
cheddar mash says **GF · upsell truffle or wasabi $3**; the lava cake is plain **GF**.
Long sales notes moved into descriptions where they belong.

**Utensils live in the description now, not a dropdown.** Big spoon on the au gratin, lobster
mac, truffle cauliflower, risotto, creamed corn, creamed spinach, Mo's cookie, Mo's sundae,
creme brulee and the lava cake. Spatula on the celebration cake, cheesecake and carrot cake.
Big SERVING spoon on the white cheddar mash. The baked potato gets a **bread knife** and is
cut down the middle. Asparagus leads with hollandaise in a ramekin and comes with tongs.
Truffle fries and the burger come with **ketchup** (so does anything with fries). The ahi
bites and the A5 nigiri get two metal Japanese chopsticks **PER PERSON**.

Other menu changes: the lava cake has NO ice cream. "Celebration drop (free)" became its own
dessert, **Celebration Sundae** — caramel, dark rum caramel, hot milk chocolate, and it is NOT
the Mo's Sundae. Sorbets and pistachio gelato moved to the archive. The "Every side shares"
row is gone. "Accessories / Sides" is just **Accessories**.

**NEW: the training slideshow, and it shares ONE source with the PowerPoint.**
- `mkdeck.js` builds `2026-08-07-mos-training-regiment.pptx` — 79 slides following the original
  itinerary, with 13 PLACEHOLDER slides that say "PLACE PICTURE OF ___ HERE" and name the shot.
  Those are the shot list, not filler; Evan fills them as the material comes in.
- While it builds, it RECORDS every slide as structured content to `deck-content.json`.
- `mkslides.py` turns that into `build/5e-data-deck.js` (`const DECK`). **Never hand-edit it.**
  To change the slideshow, edit `mkdeck.js` → `node mkdeck.js` → `python3 mkslides.py` →
  `python3 build.py`.
- `openDeck(i)` / `closeDeck()` render it in How We Work, one slide at a time, with a contents
  list, a progress bar and prev/next. Same top-level-declaration rule as the book: inline
  onclick needs globals, and `var DECKI` has NO initializer.
- The entry card sits directly under The Mo's Book card, which is where Evan asked for it.
- The book's "Built on the original Mo's Training Itinerary…" blurb is DELETED. Do not add it back.

Green: qc.py CLEAN (78 menu items, 88 allergen rows, 37 photos, 44 leads, 3 protocol steps),
build 1,122,345 bytes, test.py ALL GOOD, test-sched.py ALL GOOD (now also covers the one drink
list, retired flags, utensil text and all 79 slides).

## Prices: the 8/10 pre-shift note supersedes the 8/4 round

Evan photographed the pre-shift note (IMG_5983) and confirmed every line of it. Three
prices on it CONTRADICT the 8/4 verification round, and the note wins — his newest word
beats any document:

| Item | 8/4 said | 8/10 note, confirmed |
|---|---|---|
| 48 oz USDA Choice Porterhouse | $150 | **$170** |
| Australian Wagyu | $140 | **$140** |
| 45-Day 22 oz Dry-Aged Bone-In Ribeye | $120 (VERIFY) | **$110** |

Also closed off that note: both rotating salmons are **$45** (the Cajun one had been
carrying "$35? VERIFY"). Bourbon salmon is Buffalo Trace glaze with "gb" and truffle
cauliflower; Cajun is squash, zucchini, shallots, cajun butter. The "gb" abbreviation is
NOT expanded anywhere — do not guess it.

The **Denver Cut** is CLOSED: Evan confirmed it runs at the same price as the Dry Aged
New York Strip (**$58**) and runs *in place of* it. Chuck cut, prime, fattier and
heartier through the belly, less marbling than the strip, served rare / medium-rare /
medium. The Dry Aged New York Strip is still on the printed menu in the app — ask Evan
whether it should come off while the Denver runs.

The archived Australian Wagyu Tuesday package stays at $180 — that was the package price when it
ran, and it is history, not a live price.

## Spanish mode — content changes need a dictionary update

`build/5g-data-es.js` maps English -> Spanish for every visible string. It is generated by
`mkes.py` but is hand-maintainable. **When you change an English string, update its ES
entry**, or that string silently reverts to English for Spanish users. A missing entry
never breaks anything, it just shows English — which is safe, but it is also invisible,
so nobody notices the drift.

## Menu photos, 8/10 — what the printed menu settled and what it did NOT

18 photos transcribed to `Floor plan + updated menus/transcribed/`, with a full
photo-vs-app diff in `CONFLICTS-vs-app.md`. The printed dinner menu is the authority.

FIXED from it:
- **Steak temperatures were shifted one whole step.** Every description belonged to the
  step below it — the app's "Medium: warm pink" is the menu's MEDIUM WELL. Names too:
  the menu's second step is **Center Rare**, not "Rare". Now matches the guide exactly.
- The porterhouse archive prose still said $150 in one sentence; now $170.
- The A5's printed **6 oz at a flat $150** is back in the price line.
- Both seafood towers now also teach the guest-facing names: **Little Tower (half
  platter) $98 / Big Tower $190**. We say Semi-Pro / Baller; the guest reads Little / Big.

STILL NEEDS EVAN OR A MANAGER — do not guess these:
1. **Molten Lava Cake.** Printed menu lists **ice cream and Hershey's syrup**. Evan said
   on 8/7 "we don't have ice cream on the molten lava cake, take that out". The app
   follows Evan. The printed menu may simply be older — but it is a direct conflict
   between his word and the menu in the guest's hand.
2. **Caesar Salad.** Printed lists **White Anchovies as a component**; the app says they
   are an optional side. This changes the allergen answer for a fish allergy.
3. **Dry Aged New York Strip.** Still on the printed menu at 14 oz $58; the app has it
   archived because the Denver Cut replaced it. Guests can still order it by name.
4. **Denver Cut $58 is an inference.** The shift note says only "same price"; Evan
   confirmed same as the strip. No photo shows a Denver price.
5. **Celebration Cake** — printed says chocolate mousse, app says white chocolate mousse.
6. **Halal** — the menu footer claims it broadly; the app says filet-family and chicken
   only, manager confirmation otherwise.
7. Not on any printed page, so unverified rather than gone: Oysters Rockefeller $45,
   A5 Nigiri $35, King Crab Legs MP, Australian Wagyu $140, Filet Duo $47, Filet &
   Lobster $105, Filet & Scallops $82, the Steak 47 **entree** $58 (the $25 topping IS
   printed), and Garlic Butter $6. No lounge or kids menu was photographed at all.

## 9/7 round — two schedule weeks and the September music poster

Posted week is now **9/9 – 9/15, 2026**. The 9/2 – 9/8 week and the old 8/26 – 9/1 week both
went onto the FRONT of `SCHEDULE_HISTORY` (42 weeks now, oldest still 11/19/2025).

**Roster changes off these two sheets.** Natalie (Host) and Bryson (Expo) appear for the first
time. Kalie is off the sheet. Victoria is back on it after a blank week — the test that asserted
she has no row was updated, not the data. Jeremiah is on the 9/2 manager block but gone from the
9/9 one, so he only exists on the earlier week.

**How these photos were read.** Both sheets were shot at an angle and the rows drift vertically
across the page — enough that reading straight across the image puts values on the wrong person.
Two of them were genuinely wrong on a first pass. The method that worked, and the one to use
next time:

1. Crop the name column and each date column into separate vertical strips.
2. Read each column top to bottom on its own, counting rows between the **yellow section bands**
   (Fronts, Backs, Bar, Cktail, Host, Expo, Busser). The bands are unmistakable in every column
   and the row counts between them are fixed, so they anchor the alignment.
3. Never trust a straight-across read of the right-hand columns on a skewed photo.

That method caught two real errors on the 9/9 sheet: **236 is the Fronts count for Tuesday, not
Alexis's cell** (it sits on the yellow band), and **"2 MGR" is Alexis, not Chad**. A flat read of
the photo put both one row low.

**Cells still marked uncertain** (`?` per this file's convention, verify against the paper):
Christian and Jennea's Sun/Mon/Tue cells on the 9/9 sheet and Jackson 9/13 are handwritten in
pen; Rodrigo's 9/11 and 9/13 are pen blobs that could not be read at all. On the 9/2 sheet,
Morgan W 9/6 and J Fox 9/3 are handwritten over the print. Bryson has no legible cell on 9/2.

**Fronts counts are verbatim and two of them look odd** — 0 on Sunday 9/13 and 236 on Tuesday
9/15, against 2/2/2 the week before. That is what is printed. Left as-is rather than "corrected".

**A good cross-check.** Nobody is scheduled Monday 9/7 on the 9/2 sheet, and 9/7 is the Mo's
Staff Labor Day Party in EVENTS. The two agree, which is a decent sign the transcription is right.

**LIVE_MUSIC replaced with the September poster** — 9/4 Shane Rodimel, 9/5 Christina & Frank,
9/11 Austin Johnson, 9/12 Christina & Frank, 9/18 Nick Lemmonti (poster says "The Nick Lemmonti
Show"; shortened to fit the column, same as August), 9/19 Tim & Cat, 9/24 Christina & Frank,
9/25 Steve Q & Bernie, 9/26 Austin Johnson. The 9/24 Thursday is the **Cowgirls & Cosmos** night,
which went into `EVENTS` — the music map only ever holds who is playing.

**Tests repinned, not weakened.** `test-sched.py` had the posted week's grid hard-coded
(8/26 header cell, "5 Busser", ">15<", "Covers · Sun 8/23"), Hunter's Mon/Tue, and an off-week
probe dated 9/2 that a history week now covers. All four moved to the new posted week; the
off-week probe is 9/16 now. **These four assertions move every time a sheet goes up** — they are
commented as such in the file.

## 9/7 round 2 — the Trainer Manual, and the app lost five arguments to it

Evan handed over **Mo's Trainer Manual & New Server Training Program** (15 pages, printed
trainer copy). This is the document the book's Get List has been asking for since day one, and
it is more than the steps-of-service handout we expected — it is a four-day certification
program with per-section sign-offs. **It is the official document. Where it disagreed with the
app, it won** (Evan's call).

**NEW: `build/5i-data-trainer.js` + the trainer reader.** Third card under the Book and the
Slideshow. 119 tappable checkboxes, trainer-initials and date fields, notes boxes, the 23-row
certification matrix with PASS/RETRAIN pills, the 13-category 1–5 rating grid, and the final
Certified / Conditional / Not Ready decision.
- State saves to `localStorage` **per trainee name** (`mos-trainer-v1:<name>`), so a trainer can
  run two people at once without the checkmarks colliding. Every read and write is wrapped —
  a locked-down browser degrades to "nothing saves", never to a blank screen.
- Same top-level-declaration rule as `openBook` and `openDeck`: every box uses inline onclick,
  so the functions must be global, and `var TRSTATE, TRWHO` have NO initializer.
- It says plainly on the gate screen that the signed paper copy is still the record. Do not
  let this drift into pretending to be an HR system.

**A class collision that cost real time — read this before adding CSS.** The checklist label
was styled `.lb`, which the **photo lightbox already owns** (`position:fixed`). Every label
collapsed to zero width and the checkboxes rendered as green squares with no text next to them.
Renamed to `.trlb`. `test-sched.py` now asserts the label is at least 80px wide, so the same
collision cannot come back quietly. **Grep 1-head.html for a class name before you use it.**

**Timing standards changed everywhere.** The manual is tighter than what the app taught:

| | Was | Now |
|---|---|---|
| Appetizers | under 12 (bar-top only) | 7–12, towers excepted |
| Soup / salad | 5–7, 10 max | **2–5** |
| Entrées | 22–27 | **22 target, 25 max** |
| Desserts | 5–7 | within 7 |

Changed in four places in `5-data-quiz.js`, four in `book.md`, two in `mkdeck.js`, and the
Spanish map. A test now scans the whole built file for the retired numbers, so no source can
keep teaching them.

**The Spanish map is keyed by the English string.** Change an English string and the translation
silently falls back to English — no error, no test failure, it just quietly stops being
translated. `build/5g-data-es.js` and `quiz-es.json` were rekeyed by hand this round.
`mkes.py` regenerates from a journal that lives on **Evan's Mac**, and that journal still holds
the old keys — a regen will undo this. Fix the journal or stop regenerating.

**Five content conflicts, manual wins on all of them:**
- Baked potato: bread knife → **butcher knife**.
- **Forest Mushrooms is a live enhancement again** ($14, serving spoon, distributed tableside),
  pulled out of the archive. Flagged `VERIFY vs Roasted Mushrooms` — the manual lists Forest at
  $14 and the app has Roasted at $8, and nobody has confirmed whether that is one item or two.
- **Chicken Parmesan is a tableside presentation.** Provolone and tomato diavolo are distributed
  over the chicken and pasta AT THE TABLE. Clear space before it lands.
- **Molten Lava Cake:** no ice cream. A boat of hot chocolate topped with 99 Oranges, lit and
  poured flaming over the dome. Large serving spoon.
- **FarBuckle**, capital B, 34 replacements across every shipped source plus the Spanish keys
  and the test.

Also new from the manual: torches available to melt Black Truffle and Garlic Butter onto a steak
at the table, a butter tower pre-set before an added lobster tail, and the **Captain's Pad**
(ladies ALWAYS circled) which did not exist anywhere in the app — now in the vocabulary and in
the book's seat-numbers chapter. "D & M Style A-5" appears in the manual's knife table and
nowhere else we have ever seen; it is in the trainer data verbatim, unexplained.

Green: qc CLEAN, build 2,436,495 bytes, test.py ALL GOOD, test-sched.py ALL GOOD (now covering
the trainer reader, per-trainee isolation, the rebuild-survives-progress case, the label-width
regression, and all five content conflicts).

## 11/3 — Android phones (Chrome, home screen)

A coworker on an older Android phone saw text cut off. Cause: `.grid` went to plain `1fr` on
phones, and grid/flex children default to `min-width:auto`, so one unbreakable line (a nowrap
price like "6 oz $63 / 10 oz $87", a region tag, a long flag chip) stretched the whole card past
the screen. `main{overflow-x:clip}` hid the sideways scroll, so the right edge was just CUT OFF
and the old sideways test never saw it. It hit 360px phones hard and even 412px ones a little.
- Fix lives in the "small phones" block in 1-head.html: grid columns `minmax(0,1fr)` /
  `minmax(min(100%,290px),1fr)`, `min-width:0` on grid children, prices may wrap (balanced,
  right-aligned), the name gives up room first (flex-shrink 3 — keep factors at 1 or more, below
  1 the flex algorithm hands out only part of the space and the row overflows again), flag chips
  may wrap, selects capped at 100%. Nothing changes where nothing needed to wrap.
- `vh` sheets/lightbox got a `dvh` line after them so Chrome's address bar cannot hide the bottom.
- `manifest.webmanifest` + `icons/` at the repo root: Chrome installs the app full screen with a
  real icon. Anyone who added it to the home screen before should remove it and add it again.
- `test.py` now walks every tab at 320 and 360 wide with every accordion open and fails on any
  text box past the screen edge (outside deliberate `.tw` scrollers). It fails on the old build.

## 11/19 — Franciscan Health Bourbon Dinner (one night)

Evan's ask: tonight's bourbon dinner as the FIRST thing on the home tab, a photo and a
description of every course plus the printed menu, gone from home at midnight and archived.
- Words: `build/5j-data-bourbon.js` (`BOURBON_DINNER`, hand-edited). Photos:
  `build/5j-data-bourbon-img.js` (`BOURBON_IMG`), GENERATED by `python3 -I mkbourbon.py <photo folder>`
  from Evan's 11/19 photos (IMG_1423–1430 + menu.jpg), 720px q68, ~360KB of jpeg total.
- Gate: `bourbonState()` compares today in **America/Indiana/Indianapolis** to
  `BOURBON_DINNER.date` → live / past / soon. `bourbonGate()` runs at boot and every minute
  (`window.BDTICK`), so a phone left open through close still flips at midnight.
  Live: `#bdHome` (top of `#p-shift`). Past: `#bdArch`, a closed accordion in Reference &
  Archive. Search routes to the matching place.
- Menu typos ("Old Fashion", "Barrell", "Blantons") are spelled correctly in the app.
- No Playwright browser in the cloud container (downloads blocked), so test.py/test-sched.py
  were NOT run for this round; the gate was tested in jsdom with frozen clocks
  (11:59 PM live, 12:01 AM archived, minute tick flips it). Run both suites on the Mac.

## 11/19 — Bottle Guides on the Wine tab (Sea Smoke Ten)

Evan sent pages 1 and 3 of the printed "Server Wine Training" handout for Sea Smoke Ten.
It lives as `WINE_GUIDES` in 2-data-wine.js and renders as a **Bottle Guides** section on the
Wine tab (between Go-To Pitches and Regions), one CLOSED accordion per bottle. `wine` must be
the exact WINES name; that bottle's card then shows a "Read the full server guide" pill
(`openWineGuide(i)`, top level for inline onclick). Guides are searchable.
- **Page 2 was never sent.** Nothing from it is in the app; add it when he sends it.
- The list carries the **2023** Ten; the handout's technical figures are for **2024 only** and
  the guide says so. Do not copy the 14.6% / 56% new oak numbers onto the wine card.
- New guides: one more object in WINE_GUIDES, same shape. test-sched.py checks no guide points
  at a wine that is not on the list.
- Tests: no Playwright browser in the cloud container again; verified in jsdom. Run both suites on the Mac.

## 11/20 — pre-shift sheet (Wine of the Week, item of the week, off menu)

Evan sent the 11/20 pre-shift sheet. New `HOUSE.emphasis` in 5-data-quiz.js holds the sheet's
lines verbatim (Point of Passion, wine, item, off-menu cuts, soup, the five points of emphasis)
and renders as a "This week at pre-shift" accordion in How We Work under the mission. Replace the
whole object for each new sheet; no date or MOD name on purpose (style rule).
- WOTW.now is Sea Smoke Ten ($250). `WOTW.now.wine` links the card to its server guide;
  `WOTW.now.key` is what the daily quiz matches. Isosceles and Groth moved to `past`; `last` is
  null because the previous sheet's wine is unknown.
- The sheet's "22oz Bone-in Ribeye" was matched to the 45-Day 22 oz Dry-Aged Bone-In Ribeye. The
  sheet does not say dry-aged; ask Evan.
- New off-menu special "MS10 Diamonte Ribeye" $167, spelled as the sheet. Ounces, grade and build
  are unknown and flagged VERIFY; its allergen row is beef + dairy (butter default) only.
- 48 oz Porterhouse $180 already matched. Chicken Pot Pie already in SOTD.
- PR #1 (Oct 30 pre-shift, branch claude/project-thread-fyuces) was never merged and conflicts
  with this round; close it or rebase it, don't merge both blind.

## 11/21 — pre-shift sheet + the Sea Smoke Ten table spiel

Same sheet as 11/20 except the soup (Butternut Squash Soup, added to SOTD with VERIFY) and
"MS10 Diamonte Ribeye $167 (9) Left". The count lives only in `HOUSE.emphasis.offmenu`, never
on the special's card, because it is stale by tomorrow.
- `WOTW.now.pitch` is now the full table spiel; new `WOTW.now.short` (one line) and
  `WOTW.now.qa` ([question, answer] pairs) render on the wine of the week card under it.
- Every fact in the spiel was checked against Sea Smoke's own pages (estate-vineyards and the
  2024 Ten product page): Sta. Rita Hills north of Santa Barbara, evening marine fog the
  winery calls "sea smoke" coming up the Santa Ynez River canyon, Ten = ten Pinot Noir clones
  on the estate, "our deepest and most structured expression", long velvety finish. The site
  does NOT say the winery is named after the fog, so the spiel does not claim it. The site
  gives no pairing; the ribeye pairing comes from the server guide. Our list carries the
  2023, so no 2024-only tasting notes or figures went into the spiel.

## 11/27 — Robert Craig Affinity 2021 bottle guide

Evan sent page 3 only ("Service & Tableside Selling") of the Robert Craig Affinity 2021 handout.
Second object in WINE_GUIDES (`robertcraig`), transcribed word for word from the photo: serving
pointers, tableside script, "Cabernet or a blend?" answer (`askQ`/`askA`), knowledge check, 2021
technical details, sources. The guide carries a `note` saying pages 1 and 2 are not in yet.
- `wineGuide()` now skips any section a guide lacks, so partial handouts render. When pages 1
  and 2 come, add `quick`, `story`, `region` (+ `regionHead`), `describe`, `pairings` as they appear.
- The 2021 figures match the 2021 bottle on the list, but leave the wine card as is.
- No Playwright browser in the cloud container; verified in jsdom. Run both suites on the Mac.

## 11/30 — the 10/30 paper sheets, rebuilt on main (replaces PR #1)

PR #1 (10/30, branch claude/project-thread-fyuces) conflicted with the 11/20 and 11/21 rounds.
Only its sheets were carried over. Its pre-shift emphasis, wine of the week (Justin Cab), the
Grass-Fed strip and pork chop specials, the fagioli soup edit and the eight quiz changes were
NOT, because the newer 11/20 and 11/21 sheets already replaced them.
- `HOUSE.expo.close` is [duty, requirement] pairs plus `closeRule` (the expo sign-out sheet).
- `HOUSE.closesheet` is an object: slow vs busy columns, `front`, `backTeam`, `back`, `closer`, `rules`.
- `HOUSE.signout` + `signoutRule`, `HOUSE.cleaning` (Wed → Tue, no initials), `HOUSE.recook`.
- `BANQUET_MENU` in 4-data-food.js, an accordion just above the Archives on the Food Menu tab.
- All are searchable. Spanish for the new strings is not done yet; it falls back to English.
- The "wine of the week" search tie was fixed on main by #19 (pre-shift indexed last). This
  branch's rename of that line was dropped in the merge.

## 11/30 — only the current cocktails, and how to swap the menu next time

Evan (on a call, training on front): the old summer cocktails are not on the menu and he has to
sell the new ones (Newton's Law and the rest). Every retired drink is now GONE, not archived:
the 16 `grp:"verify"` cocktails, the Archive chip, the Reference tab's "Archived cocktails"
accordion, the retired cocktail rows in SPECIALS_PAST (incl. Lisa's Delight and Nutty Martinez),
the Transfusion/Sweet & Salty draft row and its two quiz questions, and the old names in the
greet picks, the book, the slideshow, the Spanish map and the daily drill file. Git history keeps
the old builds if anyone ever needs them.

**Swapping the cocktail menu (do exactly this):**
1. In `build/3-data-drinks.js`, delete the old drinks from COCKTAILS and add the new ones.
2. Add every old name to `RETIRED_COCKTAILS` (same file).
3. Point `DRINK_PITCH` (the recommendation lanes) at the new drinks.
4. `node mkdeck.js && python3 mkslides.py` (the deck reads COCKTAILS and DRINK_PITCH). Where
   pptxgenjs is not installed (cloud sessions), point NODE_PATH at a no-op `pptxgenjs` stub
   whose addSlide() returns a Proxy of no-ops and whose writeFile() resolves; it still records
   deck-content.json, just no pptx.
5. `python3 qc.py && python3 build.py && python3 test.py && python3 test-sched.py`.
What follows by itself: the greet picks (`PICK_LINE` in 5-data-quiz.js, built from DRINK_PITCH),
the book's cocktail pages (`[[COCKTAILS]]`, `[[LANES]]`, `[[PICKS]]` tokens in book.md, filled at
load in 6-app.js), the price and garnish games, and the quiz (any question naming a retired drink
is dropped at load). qc.py FAILS if any shipped file still names a retired drink or if a lane names
a drink that is not in COCKTAILS. Quiz questions about the new drinks still have to be written.
The Spanish greet-picks line falls back to English after a swap until its ES entry is updated.
mkes.py regenerates 5g from a journal on Evan's Mac that still holds the old keys; a regen would
bring the retired Spanish strings back, and qc.py will catch it.

**The second draft line was At The Orchard** (Evan, 11/30). It was a fall cocktail, so the 12/1 winter swap removed it. The draft rows now name only the Smoked Draft Old Fashioned. Ask Evan what pours off the second line now before writing anything in.

Deck/book prices: mkdeck.js and book.md still said Porterhouse $170 / Australian Wagyu $140 while
the shipped 5c/5e (hand-edited) said $180 / $150, matching the menu data. Both sources were
brought to $180 / $150 so regenerating no longer rolls the prices back.


**Spinalis wording** (Evan, 11/30): its tenderness RIVALS a filet. It is not quite as tender as a
filet mignon, so no line may say "filet tenderness", "filet-level" or "as tender as" about it. The
special card, book, deck and drill say so out loud. (The Australian Wagyu Filet "just as tender as
the prime filet" line is about a filet and stays.)

**Drink service section** (Evan, 11/30): `HOUSE.drinkservice` in 5-data-quiz.js renders as the
"Drink service: carry, set, clear" accordion in How We Work, right after the front server steps.
`mos` holds only what our own sheets already say (tray, left/right, ladies first, clear and mark,
guest right of way, the smoked OF lid, managers pour wine). `general` is general fine dining
technique and renders under a "not from Mo's own sheets, confirm with a manager" label. If a
manager confirms or corrects a general line, move it into `mos` in the manager's words. Open:
which side cold drinks go in from here (sheets only name hot beverages for the right). Plain
text only in both lists, because the Spanish map matches whole text nodes.

## 11/30 — quick wins round (bad wifi, Spanish, size, text, screen readers)

- **Offline helper.** `sw.js` at the repo root, registered at the end of 6-app.js only on https
  (or localhost). Network first, but if the network has not answered in 4 seconds it serves the
  saved copy, so bad wifi in the building never means a blank screen. Same-origin GETs only, the
  workers.dev floor sync is untouched. Bump `CACHE` in sw.js to drop every saved copy.
- **Spanish.** 247 newer strings (Sea Smoke and Robert Craig guides, fall cocktails, the order pad,
  menu and allergen lines) live in an `Object.assign(ES,{...})` block at the END of
  build/5g-data-es.js, so a regen of the main map does not wipe them. Proper names stay English.
- **Lighter file.** build.py only injects the Devour photo when the BUILD date is inside the
  Devour window (start minus 7 days to end plus 1, same as devourActive). Outside it the app
  hides the picture and the button. Bourbon dinner photos recompressed (600px q60), mkbourbon.py
  matches. index.html went 3.71 MB to 3.32 MB.
- **Text sizes.** 10 to 11px labels in 1-head.html raised (10 and 10.5 to 11.5, 11 to 12). The
  floor plan map labels, the narrow nav and the print footer were left alone on purpose. The
  bottom bar is 11px, not 11.5, because 11.5 wraps "Food Menu" at 393 wide.
- **Screen readers.** `a11yMark()` (end of 6-app.js) turns every div/img with onclick into
  role=button with tabindex, Enter/Space press it, menu rows carry aria-expanded. A
  MutationObserver keeps newly painted rows marked.
- **Search tie fix.** The pre-shift sheet is now indexed last so "wine of the week" lands on the
  Wine of the Week card first (that test had been failing on main).
- Python Playwright installs fine in the cloud now (`pip install playwright==<node version>`),
  and both suites ran green here.

## 12/1 — front server standards (quiz lane + section notes)

Evan asked for the front server training answers to go into the quiz "in a manager way", with
correct service terms and nothing that discredits detail. Never write "speed beats detail" or
anything that sets pace against detail; frame efficiency as part of great service.
- 20 MC questions with `t:"front"` (new "Front server" chip, 16 chips now) and a full width
  **Manager's Call** card (`#gManager`, class m7, brand maroon) that runs `laneQuiz(["front"])`.
  Topics: greet after water, cold beverages right of the knife, tray on the left with the right
  hand setting, beverages never wait and run teammates' drinks, focused presentation of one or
  two off menu features, returning guests, apps at nearly every table (lighter mention only
  when a manager needs a turn in about an hour), comps favor lower cost desserts (Carrot Cake is
  premium, more than a dessert goes to a manager), corrections in the moment and coaching after.
- No source names, no trainer names, no "per" anything in the questions or notes.
- HOUSE.front gained six lines; HOUSE.drinkservice.mos now says every beverage, hot or cold,
  goes in from the right, adds the cold placement, tray balance and never-wait lines, and the
  "ask a manager which side cold drinks go" general line is gone. Three older service whys that
  said "hot beverages are the exception" were reworded to match. The trainer manual's verbatim
  "Soup and hot beverages are served from the right" line stays as transcribed.
- Spanish for all of it is in the 5g Object.assign block and quiz-es.json.
- The $2,000 busy / $1,200 slow sales goal was NOT added: it is a personal figure and the repo is public.

## 12/1 — winter cocktail menu (fall retired for good)

Evan sent the Winter Cocktail Spec Sheet: "Update everything and archive the fall cocktails forever."
Then: "completely update the cocktails, maybe even the pairings... People are gonna be using this
Mozap to learn about them. So you better make this good and detailed."
- Winter list (grp "specialty", COCKTAIL_GRPS label "Winter Cocktails"): The Rockefeller, White
  Christmas Cosmo, The Nutcracker Gimlet, Little Saint Spritz, Yule Mule, Evening Ember, Snowed In.
  Builds, glass and garnish are the sheet, word for word. No prices or ABV on the sheet. Prices came later off the
  12/11 printed menu (see that section).
- Every fall cocktail is GONE and in RETIRED_COCKTAILS (incl. At The Orchard, which was the second
  draft line). qc.py fails if any shipped file names one.
- Mo's Bloody Mary Martini moved to signatures (the sheet says "Moving to Signatures").
- New card fields on winter drinks: `profile` (renders "Tastes like:"), `desc` (renders "Say this:"),
  `suits` ("Best for:"), `pair` ([[dish, reason], ...], "Suggested pairings:" box, .cpair CSS).
  Profiles and pairings are OUR inference from the listed ingredients, not house policy. qc.py
  fails if a pairing names a dish that is not a MENU item.
- Allergen notes ride on `note`: Rockefeller cream, Nutcracker tree nuts (pistachio + Frangelico
  hazelnut), Spritz sulfites (prosecco), Evening Ember chile (Ancho Reyes) + cacao, Snowed In mint
  and cherry.
- Secret Santa menu (verbal sell, fun guests/VIPs): Gingerbread Espresso Martini, Peppermint DDB,
  Mistletoe Mojito (cranberry). Lives as a DRINK_NOTES row only. No builds given, so no cards.
- Quiz: all t:"seasonal" fall questions dropped, 34 winter questions added in the Manager's Call
  voice (specs, glass, garnish, base, allergens, descriptions, pairings, guest fit, Secret Santa).
  Spanish for every new string is in the 5g Object.assign block and quiz-es.json.
- OPEN: which Luxardo liqueur is in Snowed In; what pours off the second draft line;
  Secret Santa builds. Winter prices and DDB are closed by the 12/11 printed menu.


## 12/1 — Evan's own plate photos (first five in)

Evan sent six real plate photos. Five are in the app; the sixth is held.
- Sources live IN the repo now: `photos/plates/<slug>.jpg`, 400px squares, re-encoded so no
  location or camera data rides along. `mkphotos.py` has a `PLATES` map for them, and when the
  Mac photo folder is missing (cloud) it keeps the 37 binder photos already in 5d and only
  redoes the plates. New plate photo = drop the square in photos/plates, add a PLATES line, run
  `python3 mkphotos.py && python3 build.py`.
- The Enhancements table shows thumbs now (`.enhimg`, 46px). qc.py and test-sched.py accept
  ENHANCE names as photo keys. openPic() finds prices in ENHANCE and the specials too.
- Added: **Caprese** in Starters (price "Banquets", flag "Banquet item": mostly goes out with
  banquets, rarely sold alone) and **Steak Butter** in ENHANCE, flagged VERIFY recipe and price.
  Evan was unsure what is in the steak butter, so the app states NO ingredients; allergen row is
  dairy only. Do not write a recipe in until the kitchen confirms it.
- Chicken Parm Sandwich (Lounge): grilled garlic toasted bun, comes with fries and ketchup.
- The plate signature is a **balsamic glaze "M"** (Evan's word). Noted on the Filet Mignon card.
- `photos/plates/australian-wagyu-plate.jpg` (steak with a small Australian flag pick) is on the
  **Australian Wagyu Filet** card. Evan confirmed it from a screenshot of that card.

**The tomahawk is "Mo's Tomahawk" now** (Evan, 12/1). The 32 oz $150 manager-cut special used to be
named "Australian Wagyu", which kept getting mixed up with the Australian Wagyu Filet. Renamed in the
specials, allergens, LEADS, the photo key, wine pairings, quiz, book, slideshow, Spanish map and the
checks. Search still finds it under "australian wagyu" and "tomahawk". NOT renamed on purpose: the
Australian Wagyu Filet, the archived "Australian Wagyu Porterhouse" and "Australian Wagyu Tuesday"
history, and two filet quiz distractors ("only as the Australian Wagyu", "write AW") that mean the filet.
The daily drill file in /mnt/project-files still says Australian Wagyu for the tomahawk.

## 12/1 — the new New York Strip, and the Denver Cut goes off menu

Evan: the Denver Cut no longer runs in place of the strip. A new **New York Strip** is back in
Entrees at **$75** ("a little bit more", flagged "Confirm price with a manager"). It is locally
sourced from a farm in Greenfield, Indiana. **Name no farm**: it is NOT Tyner Pond Farm, and the
real name is still open. The card claims no grade, aging or breed, so it is no longer "Dry Aged";
the wine pairings and quiz call it "NY Strip". The binder strip photo now sits on it.
The **Denver Cut** stays in SPECIALS_ON at $58, flagged "Off menu", because it still runs some
nights. The old "we are OUT of the strip, offer the Denver" spiel is gone from the data, quiz,
book, slideshow and Spanish. This supersedes the 8/10 notes above about the Denver replacing the strip.

## 12/1 — the new look (dark default, accents, light glass)

Evan asked for a rich, premium dark mode as the DEFAULT for everyone, a few accent colors,
subtle glass and small tap animations, without clutter or anything harder to read. This
supersedes two older rules on purpose: (1) "no localStorage" — the theme and accent now save
per device under `mos-theme` and `mos-accent`, every read and write wrapped in try/catch, so a
viewer that blocks storage just falls back to dark + House; (2) "no new hues in dark mode" —
the accents are new hues by request.
- Boot script right after the theme-color meta in 1-head.html applies the saved look before
  first paint (no flash). `html.dark` = dark, `html[data-accent=gold|ruby|forest|midnight]`;
  House has no attribute.
- All CSS lives in the "THE LOOK (12/1, Evan)" block at the end of the style sheet. Every old
  hard-coded maroon/terracotta rgba now reads `rgba(var(--acc-rgb),a)`, so an accent follows
  everywhere. New vars: --acc-rgb, --on-acc, --glass-rgb, --glass-line, --hdr1/--hdr2,
  --hairline, --shadow, --shadow-up, --sheen.
- Picker: `LOOKS` in 6-app.js, rendered as the "Look" row in the More sheet (Dark/Light
  segmented control + five swatches). `setMode()`, `setAccent()`, `lookSwap()` are top level.
  `#darkT`/`#shDark` stay for the old proxy and test; #shDark is hidden.
- Motion only inside `prefers-reduced-motion:no-preference`; the reduce block kills it all.
- Contrast was audited in all ten combos (2 modes × 5 accents) on every tab with every
  accordion open: all text passes WCAG AA. The only flag is the disabled A–Z letters on the
  Wine tab, which WCAG exempts. Re-run that audit if you add a color.
- The Study tab keeps its own --iq palette; it was left alone.

## 12/1 — PR 26: new look, nine tabs, Tonight, table check, quality pass

- **Nine tabs.** `TABS` has 9; old tabs live as parts (`TAB_PARTS`) inside bigger ones and
  `go()` still takes the old names (`TAB_ALIAS`): Learn = #p-quiz + #p-books + #p-vocab,
  Money = #p-money + #p-pos, House = #p-hwork + #p-extra. The book, slideshow and trainer
  cards are on Learn (#p-books). Keep every filter, the wine Good/Better/Best tiers and the
  A to Z wheel (#wineAZ) — Evan uses all three. test-sched.py checks them.
- **Ticket times** follow the trainer manual everywhere: starters 7–12 (towers longer),
  soup/salad 2–5, desserts within 7, entrees 22 target 25 max.
- **Tonight card** = `TONIGHT[0]` in build/5k-data-tonight.js (how-to at the top of that file);
  older sheets are the "Past sheets" history in House.
- **Wine:** `EASY_SELLS` (exact WINES names, qc.py checks) sits above the list.
- **Table check** (#tcQ/#tcPicks/#tcOut) sits under the allergen finder, never replaces it.
  Every `SPECIALS_ROTATION` item needs an allergen row (qc.py checks).
- **Spanish loads only when picked.** build.py wraps 5g-data-es.js in
  `<script type="text/plain" id="es-src">`; `loadES()` runs it on setLang('es'). Edit 5g as before.
- **Floor sync input** goes through `fpClean()` at both trust boundaries (local and remote).
- **Old phones:** no `inset:` shorthand (long form), an `@supports not (aspect-ratio:1)`
  floor-map fallback, and scripts must parse as ES2018 (no `?.` / `??`) so iOS 12 still runs.
- **Safe areas:** the SAFE AREAS block in 1-head.html pads for notch, Dynamic Island,
  landscape and the home indicator; short landscape hides the top tab strip.
- **Search tie:** a dish's own card beats its allergen row on equal score.
- A web app cannot draw in the Dynamic Island; that needs a native iOS app with Live Activities.

## 12/1 — Forest Mushrooms are off (Evan)

Evan: the $14 Forest Mushrooms are off the menu; only the mushroom steak enhancement exists,
which is the **$8 Roasted Mushrooms** in ENHANCE. Forest is gone from ENHANCE, the Captain's Pad
add-ons (+Forest), the allergen rows, the trainer checklist (section 8), and the quiz (its price
question deleted, its torch-question distractor swapped). This supersedes the 9/7 note that put it
back as a live enhancement. test-sched.py now fails if it comes back. mkquestions.py and
mkshotlist.py keep it in their off-menu lists on purpose.

## 12/1 — Robert Craig Affinity is the wine of the week (Evan)

`WOTW.now` is Robert Craig "Affinity" 2021 ($125 bottle, the list's price), built from the
Robert Craig server guide (page 3: the pitch, the Cabernet or blend answer, decanting). Sea
Smoke Ten moved to `WOTW.last`. It leads `EASY_SELLS`, three contrast rows changed, and four
quiz questions now name it. `TONIGHT[0]` is a partial 12/1 sheet holding ONLY the wine;
`tnRows()`, the past-sheet titles, search and the "This week at pre-shift" accordion all skip
missing fields, so do not invent a soup or points for it. The 11/21 Sea Smoke sheet is history.
Evan: Affinity is BOTTLE ONLY. The card says so and carries no glass price; do not add one.

## 12/1 — Main room tables 11 to 14 are horizontal (Evan)

Tables 11, 12, 13 and 14 changed from tall booths (`bv`) to horizontal booths (`b`) in
`FLOORMAP`. Seat 1 is the bottom right corner as the map is drawn, so `seat1:"SE"` (the detail panel
calls it "the far-right corner"). Evan corrected this the same day; it was SW (bottom left)
at first. test-sched.py pins it. Evan has more floor changes coming.
Same round: Curry 51/52/53 and 61/71/81 were drawn sideways and now stand vertical (`bv`),
matching the printed plan; their seat 1 stays where Evan set it 8/11 (51-53 W, 61/71/81 NE).
82 and 83 are two tops drawn as perfect squares, and 91B in Smockton is a square, not a
diamond. New shape `sq` (CSS .fptable.sq, FPSZ/FPRAD entries, old-phone padding fallback).
91B's seat 1 moved from the NE corner to N (the front door side), because a square has no
corner seat. Ask Evan to confirm.

## 12/1 — New Lounge 101 to 103 seat 1 is on the right (Evan)

Evan: "101 102 103 seat 1 is on the other side". Those three horizontal booths in the New Lounge
were `seat1:"W"` (left side) and are now `seat1:"E"` (the right side as the map is drawn).
test-sched.py pins it.

## 12/1 — search knows everything new (Evan)

- Cocktails match on `base` and on their group label, and the result category reads
  "Cocktail · <base>", so "gin", "tequila", "bourbon" find the winter drinks by spirit.
  The ES map builds "Coctel · <base>" for each at load (end of 5g).
- `DRINK_NOTES` (the Secret Santa verbal sells live only there) and `EASY_SELLS` are indexed.
- A "Go to" row set at the end of search() jumps to places and the old tab names after the
  12 to 9 change: Tonight card, past sheets, Easy Sells, Table check, Allergen finder, Winter
  Cocktails, Trainer Program, Book, Slideshow, Study & Quiz, Vocabulary, Front POS, Floor plan,
  Checkout, How We Work, Reference & Archive, Specials. Indexed last plus one point, so it
  beats a quiz line that only mentions the word but a real card still wins ("wine of the week"
  has no Go to row on purpose). Acts use single quotes only (they sit in a double-quoted onclick).
- test-sched.py checks each new item is found, that retired drinks and Forest Mushrooms never
  come back as a card, Sea Smoke shows only as last week, and every Go to row lands on its tab.

## 12/1 — December live music, dated Tonight rows

- `LIVE_MUSIC` holds the December poster: 12/4 Tim & Cat, 12/5 Christina & Frank (the poster
  prints "11.7", Evan confirmed it is 12/5), 12/11 Tim & Cat, 12/12 Christina & Frank, 12/18
  Nick Lemmonti, 12/19 Steve Honeycutt · 7 pm, 12/26 Tim & Cat. Only Honeycutt has a start time
  (his own post); leave the others without one.
- New `EVENTS`: Steve Honeycutt, The Singing Firefighter (12/19, 7 pm), Hands of Hope Gift
  Drop-Off (Tue 12/8 or Wed 12/9, 10 am to 3 pm, here or Prime 47 Carmel, unwrapped, with the
  child's tag, questions to Yaris), and Closed Christmas Day (12/25). The flyer's email and phone
  stay OUT of the app on purpose; test-sched.py checks.
- Events can carry `pre` (a pre-shift line) and `from` ("M/D" lead-in). `tnDated()` puts today's
  LIVE_MUSIC act and any such event on the Tonight card, from its `from` date (or its own date)
  through its date: "Coming up" before, "Heads up" on the day. Events without pre/from stay off
  the card. The card re-renders at midnight through tonightGate's bdToday key.

## 12/1 — Liquid Glass in dark mode (Evan: "I love the Liquid Glass look")

All of it is the "LIQUID GLASS" block at the very end of the style sheet in 1-head.html, and it
is scoped to `html.dark`, so light mode did not change.
- A faint warm glow sits fixed behind the page (`html.dark body::before`, body goes clear) so the
  glass has something to catch. Cards, accordions, tools, notes, trainer rows, chips and quiet
  buttons get a translucent fill (`--lg-card` + `--lg-fill`), a thin light edge and a lit top
  edge. Active chips, `.btn`, the trainer rating dots and the progress bar are champagne glass
  with dark ink (`--lg-gold`). The `--lg-*` vars hold every level.
- NO per-card backdrop-filter, on purpose: forty blurred cards stutter on older phones. Real blur
  stays on the navbar, bottom bar and More sheet, and their Glass LEVEL vars were not touched.
- Contrast: every dark-mode place that used the oxblood `--brand` as TEXT or an OUTLINE on a dark
  card (trainer section titles, table first column, the loop chips, checkbox outlines, rating
  dots, cert header) now uses the accent. Form field edges are `rgba(255,236,205,.40)` so they
  clear 3:1. The quiz keeps its neon look, but the Smart Mix, Steak School and Lightning tiles,
  the active quiz chip and the quiz button were darkened until white text clears 4.5.
- Audited in all five accents in dark: every text passes AA and every field edge passes 3:1.
  Light mode's faint form-field edges were already there and were left alone.
- The two `body.dark` trainer rules were dead (the class lives on html) and were removed.

## 12/2 — Curry 61, 71 and 81 seat 1 is the bottom right (Evan)

Evan: on tables 61, 71 and 81, seat 1 is in the very bottom right. They were `seat1:"NE"`
since 8/11 and are now `seat1:"SE"` (the bottom right corner as the map is drawn). This
supersedes the 12/1 note that kept them at NE. test-sched.py pins it.

## 12/5 — booth seat counts and the lounge six tops (Evan)

Main booths 41, 42, 43 and New Lounge booths 101, 102, 103 have no seat 4 (the wall side), so
they are `seats:3`. Seat 1 is unchanged (W on 41 to 43, E on 101 to 103) and the three seats run
clockwise from it. Lounge rounds 201, 202, 203 are six tops now (`seats:6`, Evan: "typically five
or six", make them six). test-sched.py pins all nine counts. The printable floor plan PDF places
booth seats on the booth's sides in 90 degree steps, so a 3 seat booth keeps its seats where the
4 seat one had them and just drops the wall seat.

## 12/5 — Curry 51 to 53, Smockton 91 and 91B (Evan)

- **51, 52, 53 run out from the left wall now** (`shape:"b"`, horizontal). There is a wall behind
  seat 1, so nobody sits on the wall end. Two seats on each long side: seat 1 on the top side
  next to the wall (`seat1:"NW"`), seat 2 to its right, then 3 and 4 on the bottom side going
  clockwise. This supersedes the 12/1 note that stood them vertical with seat 1 on the W side.
  It is our read of Evan's voice note; he may correct it.
- **91B is a two top**, seat 1 on the right (`seats:2, seat1:"E"`). Supersedes the 12/1 N note.
- **91 is an eight top** (`seats:8`).
- test-sched.py pins all of it.

## 12/5 later — Main and Curry table shapes (Evan)

PR 34 (above) is merged. Evan's next round, all in `build/5h-data-floormap.js`:
- **Curry 51 to 53 turned 90 degrees left** from the PR 34 drawing: `bv`, wall end at the bottom,
  seat 1 at the bottom of the left side (`SW`), 2 above it, 3 and 4 down the right side.
- **Curry 65 and 84 are five-tops** against one booth on the back wall. They carry a `pos` array
  (seats in clockwise order; NW/NE/SE/SW = the two spots on a long side, E/W = an end) and a `note`.
  65: seat 1 is the left end (Evan), 2 and 3 on the booth, 4 and 5 facing, nobody on the right end.
  84: 1 and 2 on the booth, 3 the booth seat on the right end, 4 and 5 facing. Our read of his
  voice note; check with him before treating it as final.
- **Main 21 and 24 are round six-tops**, **22 and 23 are rectangles** (`b` with `kind:"Four-top"`,
  two per long side, seat 1 top right), **Curry 73 is a round six-top**, **31 and 32
  are square two-tops** (`sq`, seat 1 N, matching 82 and 83). 24 sits at x:31 so it clears the Vault door.
- `kind` on a table overrides its label in the detail panel; a diamond only says "Four-top" when it seats 4.

## 12/5 — seat numbers in the app, and the printable PDF (Evan)

- **The floor map shows only seat 1 by default.** A "Show all seat numbers" button in the
  legend (`fpToggleSeats()`, `var FPALLSEATS`, no initializer) draws every seat, numbered
  clockwise from seat 1, and turns back to "Show seat 1 only". Seat 1 keeps the `.fpseat1`
  class, every other seat is `.fpseatn`, so the seat-1 tests still count 14 on Main. Positions
  come from `fpSeatSpots()` in 6-app.js, which follows the same rules as the printed plan.
  Pushed-together tables still show only seat 1. Evan did not want the whole plan cluttered.
- To keep the numbers from colliding, New Lounge 103 and 101 moved out a little (x 26 and 70)
  and Smockton 91 moved right (x 87). Drawing only, nothing about the tables changed.
- **Printable PDF** (`/mnt/project-files/mos-app/`, built by `mkfloorpdf.js` saved next to it,
  not in this repo). One page per room, then Every Room, then **Front of House**. Room pages
  never say "the room you are in most nights" (Evan). The header gives the seat count, and a
  strip under the map lists tables by size, sections by name (never who has them), push
  together pairs, booth and table notes, private room capacity and booking through Lillian.
- **Front of House page** is Evan's rough layout: Main bottom left, the Bar / Lounge above it,
  Smockton above that (behind the 400s), the Curry to the right of Main and a bit bigger with
  53 level with 101, the walk up by 51 to 53, and the entryway between the Smockton and the
  Curry's back wall (behind 65 and 84). The door on the right as you walk in leads to the
  Smockton. Which wall the front door is on is our read; ask Evan.
- **No "most nights" line on Main** (Evan 12/5). The Main room's subtitle is "the main dining room"
  in both floor files, mkfloor.py and the Spanish map. test-sched.py fails if it comes back.
- **Print PDF** (Evan 12/5, for work): room pages carry only the room name, seat total and the map,
  as big as the page allows. Front of House has rooms and tables only, no entryway, door or
  directions text. Saved as 2026-12-05-mos-floor-plan-print-v2.pdf next to mkfloorpdf.js.

## 12/6 — the floor map follows the printed host sheet (Evan)

Evan sent the Dec 6 host sheet: "Model the floor plan like this on the full page version here
is the map perfectly". Two drawings now live in `build/5h-data-floormap.js`:
- **`FLOOR_WHOLE`** is the sheet itself, in the photo's own frame (945 x 1135): every table's
  centre, the sheet's icon shape (diamond, round, square), walls, booths, the bar and the two
  curved booths. It is the **Whole floor** view, the first button and the default on the
  floor tab (`FPROOM === -1`, `renderWhole()` in 6-app.js). No seat dots there; open a room for
  seat 1. On a phone it scrolls sideways (`.fpscroll.on`, min-width 560px).
- **The room views** keep Evan's dictated shapes and seat 1 (the 12/1 to 12/5 notes). Where the
  sheet's icon differs (it draws most Main and Curry tables as diamonds), the room view wins.
- Off the sheet: the Vault is four tables, **501 to 504** (no seat 1 yet), in Back of Main.
  Vault 100, and lounge 301 and 302, are gone. **405** and **93B** are new; **403** is round.
  Seat 1 for 501 to 504, 405 and 93B is not confirmed, so they draw no seat dots.
- The handwritten sections and reservation marks on a sheet are tonight only. Never bake them
  into the data. test-sched.py checks FLOOR_WHOLE and FLOORMAP hold the same tables.
- New sheet = re-plot FLOOR_WHOLE from the photo, then match FLOORMAP's table set.
- Print PDF: `/mnt/project-files/mos-app/mkfloorpdf.js` draws its Front of House page from
  FLOOR_WHOLE now. Latest output 2026-12-06-mos-floor-plan-print.pdf.

## 12/7 — every wine names grape, region, producer and year (Evan)

Evan: "Grape, region, producer, and year every time, no matter what", fast pitches included.
- `WINE_ID` in 2-data-wine.js (right after WINES) holds, for every exact WINES name:
  `g` grape, `r` region, `p` producer, `y` year, `say` (one opening sentence naming all four)
  and `chk` (what is not confirmed, shown on the card as "Check the label").
- Every wine card shows a Grape / Region / Producer / Year row, and its pitch is spoken as
  `say` + the old pitch (`wineSay()`). The Wine of the Week cards show the row through their
  `wine` field. WINE_MOVE, EASY_SELLS and the WOTW short lines were rewritten to say all four.
- The "Name that bottle" game still reads only `w.pitch`, so the answer is not given away.
- WINES names were NOT renamed (that ripples into PAIRINGS, the quiz and WINE_V). Correct names
  and spellings show in the facts row instead.
- qc.py fails if a wine has no WINE_ID, a field is empty, or (with no `chk`) the opening line
  leaves out the year, "non vintage", or an aged tawny's "years old".
- Spanish: the opening sentence stays in English (names and years); the rest of the pitch is
  translated. Those combined keys are in the last Object.assign block of 5g. A new wine needs
  a WINE_ID entry, and its combined Spanish key, or its pitch shows in English.
- Cloud check: Playwright browsers cannot download here, so this round was checked in jsdom.
  Run test.py and test-sched.py on the Mac.

## 12/8 — Vault back, 405 seat 1, and 22/23/31/32 stand up (Evan)

Evan saw the Dec 7 print PDF and said "Update the app". In `build/5h-data-floormap.js`:
- **The Vault is one room again** (`t:"100"`, shape `vault`, 15 seats, seat 1 bottom right, nobody on
  the door side), the drawing from before PR 36. 501 to 504 are gone from FLOORMAP, FLOOR_WHOLE and
  SECTIONS. FLOOR_WHOLE draws it as `["100",94,915,"vault",72,122]`. This supersedes the 12/6 note that
  made the Vault four tables.
- **21 and 24 are round** in FLOOR_WHOLE too.
- **405** is a corner two top: `sq`, seat 1 on the right (E), seat 2 the bottom (`pos:["E","S"]`),
  `corner:"NW"` (walls top and left; the print PDF draws the L, the app does not yet). Seat 1 there is
  our read, not confirmed. `fpSeatSpots()` now reads `pos` on square tables too.
- **22 and 23 stand up** (`bv`, seat 1 top right `NE`, two chairs a side). **31 and 32 stand up** as
  two-tops (`bv`, `kind:"Two-top"`, seat 1 right side `E`, seat 2 left). 32 pushes onto 23 and 31 onto
  22, so each pair is the same box with chairs on the same sides. FLOOR_WHOLE draws all four as 30x62
  boxes lined up at x 318 and 418.
- **11 to 14 lie flat on the whole floor too.** The host sheet stands them up, but Evan dictated them as
  horizontal booths with seat 1 bottom right (12/1), and on 12/8 he asked why the two drawings differ.
  FLOOR_WHOLE now draws them as wide 56x30 boxes, so the Whole floor view matches the Main room view.
- 93B still has no seat 1 (Evan's sentence about it was cut off).
- Tests repinned: Main draws 14 seat-1 dots (was 13), the all-seats max is 15 (the Vault), the whole
  floor has 66 tables (was 69).
- Cloud check only: no Playwright browser here, so this round was checked in jsdom. Run test.py and
  test-sched.py on the Mac.
- The print PDF builder lives outside the repo at `/mnt/project-files/mos-app/mkfloorpdf.js`.
- **93B has seats now** (Evan 12/8: "add a seat one and seat two for 93B"): seat 1 on the right
  (E), seat 2 on the left, same as 91B. Which side is our guess; ask Evan.
- Smockton 92 to 99 keep seat 1 at NE. Evan sent management two PDFs (v1 as is, v2 with seat 1
  moved to where seat 2 is, SE) to pick from. If they pick v2, change those eight to `seat1:"SE"`.

## 12/11 — pre-shift sheet, and a Burgundy wine of the week with no producer

The 12/11 sheet is `TONIGHT[0]` (photo kept at `photos/preshift/2026-12-11-preshift-sheet.jpg`,
resized, no location data). Its wine of the week is "Bourgogne Cote-D'OR Pinot Noir, Burgundy,
France $90" with NO producer or year, so `WOTW.now` has no `wine` link and its card says so.
The only $90 red Burgundy on our list is the Domaine Michel Magnien Bourgogne Rouge; the card
calls it the likely bottle and says to read the label. When Evan confirms the bottle, add
`wine:"Domaine Michel Magnien Bourgogne Rouge"` (or the right WINES name), fill the producer and
year into `short`, and let it lead EASY_SELLS. Robert Craig moved to `last`, Sea Smoke to `past`.
Four wine of the week quiz questions were rewritten (Spanish in 5g's last block and quiz-es.json).
The sheet printed "Every Table Ever Time" and "(7)" after the bone-in filet; the first is spelled
right in the app, the count is left as printed. No Playwright browser in the cloud again; checked
in jsdom. Run test.py and test-sched.py on the Mac (test-sched pins the new wine of the week).

**Later 12/11: the producer and year came in.** Evan sent the house's printed server wine guide
(two pages, photos in `photos/wine-guides/`). It is the 2023 Domaine Michel Magnien Bourgogne
Côte d’Or, 100% Pinot Noir, Côte de Nuits fruit, $90. `WOTW.now` links the list bottle
("Domaine Michel Magnien Bourgogne Rouge", name NOT renamed), WINE_ID carries the confirmed
grape, region, producer and 2023, it leads EASY_SELLS, and the handout is the third WINE_GUIDES
object (`magnien`), word for word, source URLs left out. The guide's pairings name duck and veal,
which are not on our menu; they stay in the guide as printed. The "[year off the label]" stopgap
above is gone.

## 12/11 — the printed drink, wine, spirits and dessert menu

Evan sent two photos of the current printed menu, kept at `photos/menu/` (1100px, no location
data). The app's Drinks tab stays the source of truth; the photos only added facts.
- **Winter cocktail prices**: Rockefeller $18, White Christmas Cosmo $15, Nutcracker Gimlet $19,
  Little Saint Spritz $15, Yule Mule $13, Evening Ember $18, Snowed In $16. They now show prices,
  filter by price and play in Price Blitz.
- **DDB = Dawn Dee Bar** (Evan confirmed). The DDB Chocolate Espresso Martini card spells it out,
  and the Secret Santa line says it for the Peppermint DDB. The dessert lane names the Espresso
  Martini and the DDB, the two on the printed dessert cocktail list.
- **Caymus is $32 / $160** off the printed featured list, everywhere (supersedes the 8/7 $155).
- **New by the glass:** Bloodlines Cabernet Sauvignon (Orin Swift) $20 / $65 and Conundrum White
  Blend $12 / $45. The printed list has no years, so WINE_ID year reads "Not on the menu" and
  "Check the label" says to read it off the bottle. Tasting notes are not confirmed. New wine type
  `whiteblend` ("White Blends"). Mionetto Rosé is $14 / $51.
- **Spirits:** added Angel's Envy Rye, Bulleit Rye, Elijah Craig 15 and 18, Jim Beam Honey,
  Bardstown Silver Oak, E.H. Taylor Rye and Cured Oak, Eagle Rare 10, the three Wellers
  ("When available" on the allocated ones). Maker's 46 became "Maker's Cask" (confirm the bottle).
  Glenmorangie 12 is $19 and 14 is $21.
- **Beer:** NUTRL Watermelon replaced Black Cherry, Corona Extra replaced Founders All Day IPA,
  Metazoa Puppy Slumber Party added with no style (ask the bar).
- **On the app but NOT on the printed menu, left alone for Evan to call:** Coco Caramel Carajillo,
  Esso Affo, Turning Point Red Blend, Freixenet Cava, La Marca Prosecco by the glass, Bardstown
  Discovery / Founders Finish / Prisoner, Foursquare, WV Great Barrel, Goose Island, Pappy,
  Macallan 25, Thomas Handy, Blanton's Gold and SFTB, WT Masters Keep, Midwinter Night's Dram,
  George Dickel Rye, JD Single Barrel, Seagram's VO, Famous Grouse, J&B.
- Port and desserts already matched. quiz-bank.json is an archive and still says $155 on purpose.
- Cloud check only (jsdom); run test.py and test-sched.py on the Mac.


## 12/11 later — drinks off the printed menu are archived, and a short home wine of the week

Evan: "Archive anything not on there except Santa's secret menu." Everything the app carried
that the 12/11 printed menu does not list moved out of the live lists, not deleted:
- `DRINKS_OFF` (3-data-drinks.js) holds the Coco Caramel Carajillo and Esso Affo, plus the
  off-menu spirits (Bardstown Discovery, Founders Finish, The Prisoner, Foursquare, WV Great
  Barrel, Goose Island, the Pappys, Macallan 25, Thomas Handy, Blanton's Gold and SFTB, WT
  Masters Keep, Midwinter Night's Dram, George Dickel Rye, JD Single Barrel, Seagram's VO,
  Famous Grouse, J&B). `WINES_OFF` (2-data-wine.js) holds Turning Point, Freixenet Cava and
  La Marca by the glass; their WINE_ID entries stay so the archive still names grape, region,
  producer and year. Both render in Reference & Archive as "Drinks off the current menu"
  (#sec-drinksoff) and search finds them as "Off the menu". This supersedes the older notes
  that call Esso Affo a live drink.
- The Secret Santa menu stays live in DRINK_NOTES on purpose, even though it is not printed.
- Quiz questions about archived drinks were removed or rewritten; book.md and mkdeck.js were
  cleaned and regenerated. qc.py fails if an archived name is back on a live list or in shipped
  text (Goose Island and "The Prisoner" are skipped because the beer and the wine share them).
- Tequila, draft, cordials, coffee and the bottle wine list were NOT touched, because those
  pages were not photographed.
- Home: the Tonight card's wine row is a short block built from `WOTW.now.card` (grape, region,
  producer, year, one-line pitch, top pairing) plus the name and price. It only shows when the
  sheet's wine matches WOTW.now.key. New wine of the week = fill in a new `card`.
- Cloud check only (jsdom); run test.py and test-sched.py on the Mac.

## 12/12 — final floor plan (version B)

Evan picked version B as the final floor plan, built on floor v1 (the old v2 is scrapped).
In `build/5h-data-floormap.js`:
- **Smockton 95 and 96 are round six tops** (`shape:"r"`, 6 seats, seat 1 NE), same spots.
- **Curry 61, 71 and 81 are horizontal four tops** (`shape:"b"`). FLOOR_WHOLE draws
  them as 70 x 34 boxes. Supersedes the 12/1 note that stood them up. Same day, Evan: like
  51 to 53, the old seat 4 is seat 1 now (`seat1:"NE"`, top right), same clockwise order.
  This supersedes the 12/2 SE note.
- **Bar / Lounge view: 405 sits in line above 404** (x 25, y 9), matching the whole floor plan.
- **Curry 51, 52 and 53: the old seat 3 is seat 1 now** (`seat1:"NE"`), same clockwise order,
  because that is what the staff were told (seat 1 the old way put a guest's back in your face).
  Supersedes the 12/5 SW note. test-sched.py pins all three changes.
- The printed copy is `2026-12-12-mos-floor-plan-FINAL.pdf` in the project files, not in this repo.
