# Roadteller — working notes

(Named Riskreckoner until November 9th 2026, and Roadreckoner before that.
Log entries written before the rename keep the old name.)

**Road safety measured against traffic levels.** A free baish.net tool
(`roadteller.baish.net`, to be set up) for injured people on the roads near
any postcode or place in Great Britain: how many, who, when, which roads, and
how the area compares, fairly, with elsewhere, from the police's injury
collision records (DfT's STATS19) and DfT's traffic counts. A sister tool to
Clockmaker and Backtimer (`JohnBaish/clockwheel`), Flowcharter, Hindcaster,
Lightreader, Refueller and Riverwatcher.

Read these first, in this order:

1. The tracker's `projects/roadteller.md` in `JohnBaish/baish.net-directory`:
   decisions so far, open questions and next steps.
2. The proposal (a Claude doc, John's):
   https://claude.ai/artifact/VqAyHmbhu7Aiv2n7W1z38D
3. `design/data-tests/README.md`: the West Berkshire and Reading tests.
   The original Reading test is in the "My websites" Claude project
   (`claude/riskreckoner-data-tests.md`, under its old name), which Claude
   Code can't open.
4. The design options: https://claude.ai/artifact/Ej97EjfWGY6DYMLcVTwt8d
   (source `design/mockups/`; pictures in `design/mockups/previews/`).
5. `HOUSE-STYLE.md`, copied from clockwheel on November 9th 2026 (commit
   `49cbf9e`; `HOUSE-STYLE.md` re-copied 2026-11-17 at `ba9c802`), with `SEO-HANDOVER.md`, `.claude/skills/fresh-look/`,
   `.gitignore` and `.github/workflows/tidy-branches.yml`. Clockwheel holds
   the master copies; if they change, re-copy them and note it here.
6. The baish.net overview, `design/overview/` in clockwheel.

**The page:** `npm ci`, then `npm run dev` / `npm run build` / `npm run check`
(Node 22). The data build is in `build/` (`build/README.md`).

**`SPEC.md` and `PLAN.md`** (agreed by John on November 9th 2026, with his
answers in SPEC §13). Read them before anything else; work stage by stage.

Key points:

- John is not a developer. Explain plainly and briefly, say what he needs to
  do, and use British spelling. He decides the wording.
- Agree before building anything. Show rendered options (A, B, C) at 1200px
  and 390px with touch. Questions in numbered batches.
- Each stage on its own branch, merged only when John says (notes and
  documents may be merged without asking, HOUSE-STYLE §10). A dated log entry
  for every change. After a merge, run "Delete merged branches" (trial, then
  real) and check with `git ls-remote --heads origin`.
- Check in a real browser at 1200px, 390px with touch and 844×390 with touch,
  and say what couldn't be checked.
- **Nothing a visitor types or chooses leaves their browser.** The postcode is
  looked up on the device and kept after "#".
- **No made-up figures**, in mock-ups too.
- **Totals only:** no list of individual collisions, and no details of the
  people involved (decided November 2nd 2026). No "dangerous" or "safe"
  labels on roads.
- Wording rules (HOUSE-STYLE §15): "less than/more than", month-first dates,
  "to" for ranges, one to nine in words, times as "5.50pm".
- Dark mode from the start, following the device (HOUSE-STYLE §2).
- **Project tracker:** when something significant changes (a stage finished, a decision made, something goes live or is parked), update this project's file and its line in `INDEX.md` in `JohnBaish/baish.net-directory`, following that repo's README, straight to its `main` (John's standing permission, even when this session was given its own branch). Before committing there, run `node site/check-tracker.mjs` in that repo and fix anything it lists.

Data notes:

- Hosts needed: `data.dft.gov.uk` (STATS19) and `roadtraffic.dft.gov.uk`
  (allowed November 9th 2026); traffic files and the Major Roads Database are
  on `storage.googleapis.com`; OS Open Roads from `api.os.uk`.
- STATS19's `local_authority_highway` matches the traffic file's council
  areas (highway authorities: 205 in Great Britain with traffic for every year
  2021 to 2025). The districts (`local_authority_ons_district`) don't.
- A rate is shown as "one for every 8.6 million miles driven", with the share
  of the Great Britain rate in words and % (John, November 9th 2026).

## Log

### 2026-12-02 — a page left open picks up a new build by itself (straight to `main`)

**Why** (John, after Refueller's fix on November 30th): a page left open across a rebuild, such as a Home Screen app with no easy refresh, kept the old file list in memory, so it showed old figures and could fail when it asked for a renamed file. **What:** each build writes `build.json` with its own name (the build time, also built into the page; `buildStamp` in `vite.config.ts`); `src/lib/newBuild.ts` reloads the page when a newer build is out, checked when a data file isn't found (`data.ts`; they're renamed only when the data is rebuilt, about once a year) and whenever the page comes back into view (`src/lib/newBuildWatch.ts`: `visibilitychange`, and `pageshow` from Safari's memory); at most one reload per build (sessionStorage), so a file really missing from a new build shows the usual message rather than looping. Where you were is kept (the address after "#" and the choices on the device). **Verified:** typecheck, lint, checks (21); build; in Chromium as an iPhone 13 against the built site with a pretend rebuild (every file renamed and a new `build.json` swapped in while the page was open): opening a view after it reloads once and shows the new figures; coming back to the page after it reloads; with no rebuild, nothing reloads; a new build missing a file reloads once, then shows the usual message; no page errors. Nothing on screen changes, so not checked at other sizes. **Couldn't check:** a real iPhone Home Screen app. Straight to `main` at John's word.

### November 27th 2026: a Home Screen icon, short name and manifest; live (`main`; Claude Code)

A Home Screen icon (`public/apple-touch-icon.png`, drawn from the favicon, John's choice, made in clockwheel's `design/home-icons/`), the short name and a web app manifest (start "/"), so "Add to Home Screen" on an iPhone offers the short name and opens the front page (house style §7; tried first on Trainchecker). Checks and build clean. Not checked: a real iPhone.

### 2026-11-23 — no provisional half-year figures (notes only)

**John:** don't use DfT's provisional figures, replacing his November 9th decision. **Why:** last year's release
(November 27th 2025) had a report and one spreadsheet (`ras90.ods`) of summary tables: people hurt (not collisions)
by road user, by kind of road and country, and by police force area rounded to the nearest 10; no file of single
collisions, so nothing can be placed in a circle or council area. This year's ("year ending June 2026") is confirmed
for November 26th, 9.30am; Claude to look that day in case it unexpectedly includes locations. Nothing had been built,
and the site never mentioned them. `SPEC.md` §2, §8.2, §10.2 and §13.5 and `PLAN.md`'s dates updated; tracker too.

### 2026-11-17 — clearer roads on council maps; smaller labels in phone pictures; merged and live

**John:** roads were lost on the darker squares; of three mock-ups (A as before, B all white with a dark edge, C motorways
and A-roads white with a dark edge, B-roads thinner and cream) he chose C, with each count outlined in its square's
shade so a road crossing it doesn't cut through it. Pictures shared from a phone had very large labels and thick roads
(the phone-sized map scaled up); of three picture mock-ups (Norfolk, Reading, Surrey) he chose smaller labels and thinner
roads. **What:** `SquaresMap.tsx` draws a council's main roads as a dark edge plus three paths (`r-case`, `r-ob`, `r-oa`,
`r-om`; styles in `global.css` and the picture's `LIGHT_CSS`); `.map .num` outlined (`paint-order: stroke`, its shade's
`--sqN`); `chartImage` in `shareImage.ts` draws a map's labels and road lines at no more than one and a half times their
page size (counts unchanged). **Checked:** tsc, lint, checks (21), build; Chromium at 1200px, 390px and 844 by 390 with
touch, light and dark, Norfolk, Bracknell Forest and RG14: no errors, no sideways scroll, pictures made from each size.
**Merged** to `main` at John's word, with the two entries below.

### 2026-11-17 — the map names cities first (branch `claude/kind-davinci-g7an6a`, merged)

**John** (Norfolk's shared map): Norwich was missing, and "Great Yarmouth" sat where Norwich is. **Why:** places are
ranked by their postcode count, and a city's suburbs are places of their own, so Norwich counts only its centre (171,
against Great Yarmouth's 447); and a label at the edge could slide inwards by its whole width, so Great Yarmouth's had
slid over Norwich and blocked it. **What** (`SquaresMap.tsx`): cities before towns, then by size; a label slides at most
three quarters of its width; a city or town may also go one more line above or below where nearer is taken. Norfolk
now names Norwich and Great Yarmouth on a phone and a computer. **Checked:** tsc, checks (21), build; Chromium at 390px
with touch and 1200px: Norfolk, West Berkshire, Reading, Surrey, RG14, KT12 3JD (Surrey gains a few towns; the others
unchanged), no errors, no sideways scroll.

### 2026-11-17 — the map: darker is more in dark mode; a share button (branch `claude/kind-davinci-g7an6a`, merged)

**John** (from a screenshot of Reading in dark mode): reverse the map's shades so darker means more, and add a share button
with words like the other charts'. **What:** `global.css`, dark mode's five shades now run from pale peach (fewest) to deep
brown (most), the darkest still clear of the card; counts in dark text on the three palest. "Where they happened" gets
"Copy map" / "Share map" (`SquaresMap.tsx`): the picture is the map in the light colours with its key drawn underneath
(`makePicture` takes an optional key; a tall map is drawn no taller than it is wide), heading "Where they happened", line
"Injury collisions in each one-kilometre square, Reading, 2021 to 2025 inclusive". Sentence (draft): "Locations of injury
collisions within a mile of RG14, 2021 to 2025, from Roadteller." or "… in Reading, 2021 to 2025 …"; the link as the other
buttons'. **Checked:** tsc, lint, checks (21), build; Chromium against `vite preview`, Reading at 390px with touch (dark
and light), RG14 at 1200px (dark) and 844 by 390 (light): pictures made, fonts and key right, no errors, no sideways scroll.

### 2026-11-17 — words with a shared picture (branch `claude/happy-turing-3so1yn`, merged)

**John** (after testing shares on iPhone and Android, in Lightreader's thread): every Share button sends a sentence, a link
to the same view (sent separately) and a title ("Roadteller: Who was hurt"). His wording: "Injury collisions within a mile
of RG14 since 2000, compared with Great Britain, from Roadteller." ("Injury collisions a year … since 2000" where the
chart shows counts); "Classification of people injured in collisions within a mile of RG14, 2021 to 2025, from
Roadteller."; "Timing of injury collisions within a mile of RG14, 2021 to 2025, from Roadteller."; for a council area
"in West Berkshire", plus "Injury collisions in West Berkshire against the national average if it were projected onto
the area, given its mix of roads, from Roadteller." A full postcode is cut to its first half in the sentence and the link
(`#RG14-5AA/two` → `#RG14/two`). `ShareWords` and `shareWords()` in `src/lib/shareImage.ts`; a `text` prop on
`ShareButton`; an `at` prop on `Who` and `When`. **Checked:** tsc, lint, checks (21), build; in Chromium as an iPhone 13,
the share sheet replaced by a recorder: `#RG14-5AA`, `#RG14/two`, `#@Newbury`, `#council/E06000037` and
`#council/E09000033`; the words and links above; no errors. **Live** at John's word;
`HOUSE-STYLE.md` re-copied (new §17, sharing a picture).

### 2026-11-14 — dark mode a step darker, to match the other tools (branch `dark-step`, merged)

After the dark colour review of Riverwatcher, Lightreader, Refueller and Hindcaster (house style §2), John saw a mock-up and
asked for Roadteller to match. `global.css`, one block at the end, dark mode on screen only: the page `#24211e` (was `#2a2723`)
and cards lifted with a shadow. Light mode, printing and shared pictures unchanged. **Verified:** typecheck, lint, checks 21,
build; Chromium at 1200px, 390px and 844 by 390 with touch, light and dark (the chooser, RG14, West Berkshire): dark page
`#24211e`, light unchanged, no errors, no sideways scrolling. **Couldn't check:** a real phone or Mac.

### 2026-11-11 — fresh look; every fix built and live; launched

**Review** (`/fresh-look` of `main` at `b892bbc`, built locally; PDF sent): 2.1 a wrong address after "#" a remembered
dead end; 2.2 Change with no Cancel, the same place again doing nothing; 2.3 the whole postcode named as a district;
3.1 "about three times (1652%)"; 3.2 DfT's council spellings ("Bristol, City of's", "Orkney Islands's"); 3.3 small
numbers as digits, "zero of them fatally"; 3.4 "A-roads" twice in the mix table; 3.5 "0.3 million miles"; 4.1 "up by
200%" from one to three; 5.1 maps taller than a sideways phone; 5.2 the map printed with dark shading and no key
colours; 5.3 the circle's map at the left; 6.1 phone buttons under 44px; 6.2 no keyboard mark on years; 6.3
instructions printed; 6.4 About's years typed in; 7.1 to 7.6 left alone.

**John:** all of it, and live. His choices: the display names as suggested (`scripts/councilNames.ts`, applied by
`scripts/pageData.ts`; the build stops if one no longer exists), Scottish cities shortened ("Glasgow"), "St Helens'";
"About 17 times …" from three and a half times; 3b, leaving out "of them fatally" when nobody died; less than a million
miles to the nearest 10,000 ("260,000 miles"); no percentage for a circle with fewer than 10 in its first year.

**What:** as above, plus: Cancel beside Go while changing (`goTo()` closes the box when the choice is already shown);
the bad address shows the box with the message it would give and isn't remembered (`Missing` in `CouncilView.tsx`);
maps never taller than the window (`useWindowHeight` in `SquaresMap.tsx`), centred; the five shades as `--sq0` to
`--sq4` (dark only on screen); About's years from the data, and a rebuild checklist item in `build/README.md`. 6.2
needed nothing: the year already shows an outline when reached with Tab (my probe had focused it by script, which
doesn't show it). **Found and fixed on the way:** Islington's map said "27 of the 16 squares" (squares at the edge with
collisions weren't counted as possible); the mix sentence said "about three quarters of (72%)". Two expectations in
the new checks were mine and wrong (14.05 rounds to 14.1; "Scilly" ends in y, so "Scilly's"), and the new checks
were first added after the line that prints the total, so not counted; both corrected (21 checks).

**Verified:** `npm run check` (21), lint, build; Chromium at 1200px, 390px, 844 by 390 and 667 by 320 with touch,
light and dark: maps within the screen (RG14 365px tall at 844 by 390, was 600), touch targets 44px, no errors, no
sideways scrolling; the bad addresses, Cancel, the same place, the keyboard; a page printed from dark mode light with its
key. **Launch:** "noindex" removed (robots.txt and the sitemap already there); roadteller.baish.net answers. Merged
to `main` (fast-forward; checks and build first); live site checked: no "noindex", robots.txt served. "Delete merged
branches": trial run, then the real run; `git ls-remote --heads origin` shows only `main`. The baish.net card is on
clockwheel's branch `landing-roadteller`, not merged (John: more work on baish.net first). Still to do: Search Console
(John), and Roadteller in the baish.net overview.
**Later the same day:** John did the Search Console steps (sitemap submitted; URL Inspection, Test live URL, Request
indexing for `https://roadteller.baish.net/`). Another session has since merged the hub card (`landing-roadteller`, in the
redesigned hub) and added Roadteller to the baish.net overview. Nothing more is planned; the tracker says "Awaited."

### 2026-11-10 — search set-up merged; fresh-look prompt

**John:** merge. `stage-6-search` merged to `main` (fast-forward; checks and build first); "Delete merged branches": trial,
then the real run; only `main` left. The prompt for the fresh look is in `design/prompt-fresh-look-2026-11-10.md`.

### 2026-11-10 — search set-up (branch `stage-6-search`, not merged)

**John:** title "Roadteller – free road collision figures for any postcode" (57 characters); description A, "Free road
accident figures for any postcode or place in Great Britain: how many, when, where, and whether people were walking,
cycling or driving." (146); the opening-screen paragraph with "how the people hurt were travelling" (not "who was
hurt", as the page doesn't say who). **What:** `index.html` title and description; the paragraph under the chooser on the
opening screen only (`.chooser-about`, 14px); `public/robots.txt` and `public/sitemap.xml` (plain files, one domain).
"noindex" stays until launch; nothing sets `document.title`. **Checked:** typecheck, lint, checks, build; robots.txt and
sitemap.xml served by `vite preview` (text/xml); Chromium at 1200px, 390px and 844 by 390 with touch, light and dark: title,
description and paragraph right, no errors, no sideways scrolling. Pictures `design/previews/search-opening-*.png`.

### 2026-11-10 — `stage-6-icons` merged

**John:** merge and tidy. Merged to `main` (fast-forward; checks and build first): the icon, link-preview picture and
tags, the reworded opening screen, the map's road numbers and places, the 1989/2000 button, one share button for "When",
year clearing, and equal card heights. "Delete merged branches": trial, then the real run; only `main` left. Tracker
updated. Next: search set-up (stage 6 item 3), wording drafted for John.

### 2026-11-10 — "Who was hurt" and "When" the same height (branch `stage-6-icons`, not merged)

**John:** make the two side-by-side cards the same height, bringing the left one down. On computers (wider than 720px)
both cards now take the taller one's height (460px for KT12 3JD and West Berkshire; the right one unchanged) and each
share button is pinned to the card's foot, so the two line up (`.grid2` in `global.css`). A first try made the cards
flex columns, which stopped the gaps between headings and text collapsing and made both 44px taller; dropped. Phones
held upright keep one card under the other, unchanged. **Checked:** checks, typecheck, lint, build; Chromium at 1200px,
390px and 844 by 390 with touch, light and dark (KT12 3JD, West Berkshire): equal heights and buttons level on both wider
sizes, no errors, no sideways scrolling. Picture `design/previews/equal-cards-1200.png`.

### 2026-11-10 — choosing a year clears properly; the share button beside the year's figures (branch `stage-6-icons`, not merged)

**John:** "click anywhere else to clear it" didn't seem to work; and the share button took a row of its own under the
trend chart. **Found:** the chosen year was only cleared by clicks outside the whole card, so clicking the heading, the
text or the note kept it. **What:** `useTapAway` now watches the chart itself, so any click or tap off the chart clears
the year, except the share button (a shared picture keeps the chosen year); both trend charts (circle and council). On a
computer the shaded line of the year's figures and the share button now share one row (`.year-row`); on a phone the
button sits just under the shaded line. **Checked:** checks 16, typecheck, lint, build; Chromium at 1200px, 390px and 844
by 390 with touch, light and dark, RG14 and West Berkshire: a year chosen (2007), cleared by the heading, the note and the
page, kept by the share button; no errors, no sideways scrolling.

### 2026-11-10 — villages by size, two on phones; the 1989 button back up (branch `stage-6-icons`, not merged)

**John:** yes to ranking villages by size and to one or two villages on phone circle maps; and "Show from 1989" was only
meant to move a little, not below the share button. **What:** `build/place_sizes.py` (about 15 seconds) counts, for every
postcode, the nearest city, town, suburb or village, and writes `data/place-sizes.json` (Cranleigh 318, Lambourn 117,
Pangbourne 114, Abinger Common 24); `scripts/pageData.ts` adds each size to the place file; the map names towns first,
then the biggest places. Added to the "Rebuild data" job and `build/README.md`. On a phone a circle now names up to two
villages (no suburbs): KT12 3JD shows Hersham, RG14 Greenham. Surrey's map now names Cranleigh, Byfleet and Hersham, not
Abinger Common and Albury; West Berkshire on a phone Thatcham, Theale, Lambourn and Burghfield Common, not three
Aldermastons. The 1989/2000 button is back above the share button, 13px below the line above it (a wider rule for card
paragraphs had been overriding its spacing, so it sat touching that line). Also fixed: the trend chart's key read "A mile
of the middle of RG14"; now "Within a mile of the middle of RG14 (Newbury)". **Checked:** checks 16, typecheck, lint,
build; Chromium at 1200px, 390px and 844 by 390 with touch, light and dark, six places: no errors, no sideways scrolling.

### 2026-11-10 — better road numbers and places on the map (branch `stage-6-icons`, not merged)

**John** (KT12 3JD: the A244 through the middle unnamed, Hersham missing): build both rules. **Road numbers**
(`src/lib/mapLabels.ts`, checked by `npm run check`): each numbered road's pieces are joined end to end, cut exactly at the
circle's or council's edge, and the number goes in the middle of its longest stretch on the map, plus one more for every
further 300 pixels of a stretch; if that's taken, nearby places along it, then anywhere along its stretches. Roads ranked
by their total length on the map; still at most eight on a computer, five on a phone. **Places:** a circle names suburbs
inside it, as before, and now towns and villages up to half as far again, where the map reaches (Hersham, 1.7 km from
KT12 3JD, in the corner). Phones still name only towns in a circle. **Results:** KT12 3JD adds Hersham and puts the A244
on the diagonal; RG14 adds Greenham and a second A339; West Berkshire names the A34 and A339 on a computer, which it
didn't before (the A34's middle is covered by Newbury's counts, so the last resort placed it). **Checked:** checks 16 (two
new: joining, placing; the check caught stretches cut short at the edge, now fixed), typecheck, lint, build; Chromium at
1200px, 390px and 844 by 390 with touch, light and dark (KT12 3JD, RG14, RG4 7HN half a mile, EC2V two miles, West
Berkshire, Surrey): no errors, no sideways scrolling. Before and after pictures in `design/previews/map-labels/`.
**Noticed, not changed:** a council area's villages are picked in alphabetical order (Surrey: Abinger Common, Abinger
Hammer, Albury…; West Berkshire on a phone: three Aldermastons), as OS Open Names gives no sizes.

### 2026-11-10 — "9% lower than", the 1989/2000 button, one button for "When" (branch `stage-6-icons`, not merged)

**John:** below Great Britain's rate, say the exact difference down to 70% ("9% lower than the Great Britain rate", as
Surrey), as above it; less than 70% keeps the words ("about two thirds of … (66%)"); `compareText` in `src/lib/words.ts`,
with a check. "Show from 1989" moved below the share button, and once pressed it becomes "Show from 2000" to go back.
The two "When" charts share one button, "Copy charts" / "Share charts", making one picture with both ("When injury
collisions happened", each chart with its own small heading; `makePicture` takes several charts). The other sites say
"Copy chart" / "Share chart" (and Refueller "Copy charts" for its two-chart picture), so the words were kept. **Checked:**
checks 14, typecheck, lint, build; Chromium at 1200px, 390px and 844 by 390 with touch, light and dark: the button both
ways (RG14 from 1989: 105 in 1989; back from 2000: 70), Surrey and GU1 "9% lower than", one When button, the picture
made on touch screens (saved, as the test browser can't share); no errors, no sideways scrolling. **Not checked:** copying
on a real computer (the test browser's clipboard).

### 2026-11-10 — tagline, opening screen and link-preview tags (branch `stage-6-icons`, not merged)

**John:** the tagline is "Collisions on nearby roads, compared with traffic levels." ("levels", not "flows"; plain
"collisions" is fine, as About says only injury collisions count); and yes to rewording the opening screen and tab title
away from "road safety". **What:** `public/og-roadteller.png` (rendered from `design/og-roadteller.html`, both fonts
loaded); `index.html`: tab title "Roadteller – collisions on nearby roads, compared with traffic", a search description
(draft, 148 characters), the canonical link and the og:/twitter: tags with the tagline; "noindex" kept until launch. The
opening screen: kicker "Roads in Great Britain" and heading "Collisions on the roads near you" (both drafts). **Checked:**
typecheck, lint, build; Chromium at 1200px, 390px and 844 by 390 with touch, light and dark: the title, kicker and
heading, the icon and picture served; no errors, no sideways scrolling.

### 2026-11-10 — icon C, the last About paragraph, a draft preview picture (branch `stage-6-icons`, not merged)

**John:** icon C (a road ahead on solid terracotta; options A and B in `design/favicon-options/`, page
`design/favicon-options.html`); the last paragraph of "About these figures" in his words ("Roadteller shows totals only,
without details about individual collisions. …"). `public/favicon.svg`, linked from `index.html`. The road's top dash
was dropped (it crowded the point where the edges meet). **Draft for John:** `design/og-roadteller.html` (picture in
`design/previews/og-roadteller.png`) with his suggested tagline "Collisions on nearby roads, compared with traffic flows."
Not yet in `public/` or the tags. **Checked:** typecheck, lint, build; both fonts loaded in the picture.

### 2026-11-10 — a tidier top to each view (branch `tidy-top`, merged the same day at John's word)

**John:** drop "Road safety measured against traffic levels" from the results (kept on the opening screen); "In a circle
around" in small type between the years and the postcode, in place of "Showing a circle round a postcode or place.";
Change beside the postcode; and Claude's compromise for keeping it in view: on a computer the whole top stays fixed while
the page scrolls; on a phone held upright a slim bar ("RG14 5AA · One mile ▾ · Change") appears once the top has
scrolled away, the size opening the three buttons; on a phone held sideways nothing stays. `src/components/ViewHead.tsx`
(both views), styles at the end of `global.css`. Council areas: the years, then the name with Change. **Checked:**
typecheck, lint, checks 13, build; Chromium at 1200px, 390px and 844 by 390 with touch, light and dark (RG14 5AA, West
Berkshire): the top fixed on a computer, the bar 49px on a phone and none sideways, the size buttons opening from the bar
and changing the circle, Change opening the chooser from both; no errors, no sideways scrolling. A new size from the bar
returns to the top of the page, as any new choice does.

### 2026-11-10 — road map and circle files shrunk (branch `shrink-roads`, merged the same day at John's word)

**Why:** the built site was 189 MB, and Vercel's free plan has 10 GB of Deployment Storage shared by every site's kept
copies (Riverwatcher already uses a lot; John's November 7th thread). **What (John: look at it):** `build/roads.py`
writes each road line as text (numbers zigzagged, five bits a character; read by `src/lib/roadText.ts`), and leaves OS's
"Restricted Local Access Road" and "Secondary Access Road" (driveways, tracks, car parks) out of the background map.
Positions and simplification unchanged. Measured first on square SU: text alone 6.7 to 3.0 MB, private roads 6.7 to
4.8 MB; coarser lines or 2 m steps saved little more. Road files: every road 113 to 53 MB, main roads 15 to 11 MB; the
built site 189 to 129 MB. **Checked:** checks 12 (two new: the text read back, the files hold text), typecheck, lint,
build; Chromium at 1200px, 390px and 844 by 390 with touch, light and dark (RG14 half and one mile, EC2V two miles, West
Berkshire): no errors, no sideways scrolling; before and after pictures compared: a few short spurs gone, nothing else.
**Then (John: try the squares too):** the circle files' lists written the same way (`pack_square` in
`build/common.py`, used by `tiles.py`; the existing files packed in place, their index sizes updated; read back by
`unpackSquare` in `src/lib/packed.ts`). Squares 43 to 25 MB; the built site 129 to 110 MB. **Checked:** checks 13
(new: circle files hold text), typecheck, lint, build; the same browser runs; every map picture pixel-identical to the
road-only change, and the circle page's text identical before and after (RG14, RG14 two miles, EC2V half a mile, IV27,
each from 1989). **Not run:** `tiles.py` itself (the data build's earlier stages aren't kept here); the next "Rebuild
data" run will exercise it.

### 2026-11-10 — credits in italic with a line beneath; stage 6 wording merged

**John:** a line between the credits and the "free-to-use" lines, the credits in a different style; then merge. The two
credit lines are now in Figtree italic (the real italic, `@fontsource/figtree/400-italic`, now loaded), with a dividing
line beneath them (`.footer-notice .credits`; not printed). None of the other sites puts its credits in another font:
Hindcaster and Riverwatcher use smaller grey type. **Checked:** checks 10, typecheck, lint, build; Chromium at 1200px,
390px and 844 by 390 with touch, light and dark: italic face loaded, no errors, no sideways scrolling. Merged
`stage-6-about` to `main` (fast-forward) at John's word.

### 2026-11-10 — "About these figures", credits and footer built (branch `stage-6-about`, not merged)

**John:** items 1 to 11 with his rewording, 13 to 19 agreed (13 as option B), 12 to be rewritten. **What:**
`src/components/About.tsx` (11 paragraphs, shown under a circle or council view, not on the start screen); the note under
"Which roads" is option B; the credits split into a Department for Transport line and an OS, Royal Mail and National
Statistics line in OS's own form; the "not connected with or endorsed by" line added to the footer. Typing slips fixed
("2016 to 202", a double full stop); "ten" written "10" (house rule); item 6's old last sentence dropped, as John's new
middle sentence says the same. **Checked:** typecheck, lint, checks, build; Chromium at 1200px, 390px and 844 by 390 with
touch, light and dark: start screen, RG14 and West Berkshire; no errors, no sideways scrolling.
**Preview:** the branch was pushed before John created the Vercel project, so it got no build; pushed again to start one.
### 2026-11-10 — stage 6 begun: "About these figures", credits and footer drafted (notes only)

**John:** start stage 6 item 1. **What:** draft wording, 19 numbered items, at https://claude.ai/artifact/HdBXKu4iLz5HFYz7jsj9Ht
(copy in `design/wording/about-draft-2026-11-10.html`): about these figures (12 paragraphs), three options for the note
under "Which roads", the credits, the footer and an optional "not endorsed" line. **Checked against the sources:**
data.gov.uk lists Road Safety Data under the Open Government Licence; roadtraffic.dft.gov.uk says all its content is under
the OGL v3.0, and its "Data disclaimer" asks anyone publishing road-by-road traffic figures to note their limits (item 5);
OS Open Roads' licence file gives "Contains Ordnance Survey data © Crown copyright and database right 2026" (OS's own
licence page couldn't be opened from here). **Figures in the draft, from the data:** A-roads and motorways 2021 to 2025,
24% of yearly traffic figures counted and 6,999 of 19,073 count points never counted; 33,746 of 242,499 collisions at a
junction between stretches (14%), 1.3% unmatched. **Not yet built:** the provisional half-year figures (DfT publishes
2026's at the end of November). (November 23rd 2026: dropped; see the log.)

### 2026-11-10 — stage 5 merged

**John:** merge; five-kilometre squares for the 17 largest council areas are right (SPEC §8.1 updated). Merged to `main`
(fast-forward); "Delete merged branches" run afterwards.

### 2026-11-10 — stage 5: the map built (branch `stage-5-map`, not merged)

**John:** the map just before the road lists, as suggested. **What:** `src/components/SquaresMap.tsx`, "Where they
happened" before "Which roads" and "Main roads through the circle" (SPEC §8.1 updated with every choice). Circles: 250 m
squares counted on the device from the files already loaded, see-through over every road, A-roads and motorways in white
on top. Council areas: 1 km squares inside the outline, empty ones faint, main roads over them, counts where they fit;
the 17 council areas more than 100 km across get 5 km squares (Highland's 1 km squares were 2 pixels wide; proposed, for
John). Labels: towns, then counts, then villages and road numbers, none overlapping. New data: `build/roads.py` (OS Open
Roads: every road in 10 km pieces, served by 20 km square, at most 0.5 MB compressed, as a 50 km square of London's roads
was 2.2 MB; main roads by 50 km square; 128 MB in all, 47 MB compressed); `build/areas.py` writes each council's outline
and squares (`data/council-maps/`, served one file per region, Scotland and Wales, so the website learns no more than the
region; `data/areas.json` came out identical). Rebuild workflow and `build/README.md` updated. **Fixed on the way:** a tap
on a road missed the square under it; town names were hidden under the counts. **Small differences from the mock-up:**
RG14's busiest square 11 and 52 squares with any (the mock-up 12 and 51), as circle files keep positions to 10 metres;
West Berkshire 702 squares (the mock-up counted squares touching the edge, here those whose middle is inside).

**Checked:** typecheck, lint, `npm run check`, build. Chromium at 1200px, 390px and 844 by 390 with touch, light and
dark: RG14, RG4 7HN half a mile, EC2V two miles, IV27 (none, no map), West Berkshire, Highland; no errors, no sideways
scrolling, a square's count by pointing and by tapping. **Not checked:** a real phone; loading speed on a slow
connection.

### 2026-11-10 — map options: John's answers; round 2 (branch `stage-5-map`, design only)

**John:** circles get a mix (B's road map, see-through squares, A-roads and motorways in white on top); council areas A
or C, careful with overlapping labels on phones; 250 m and 1 km squares, yes; shading steps from each place's own figures,
with a floor (Claude to guide); the "squares don't allow for traffic" note goes in About these figures. Asked for the page
order to answer where the map goes. **Built on the options page:** the Mix; steps growing by the same factor up to the
busiest square (busiest^(1/5)), each count its own step from the lightest where the busiest has five or fewer (RG14:
1 to 2, 3, 4, 5 to 7, 8 to 12; West Berkshire: 1 to 2, 3 to 5, 6 to 10, 11 to 21, 22 to 46); labels placed so none
overlap (places first, then road numbers; nudged into the map or above or below, else left out). Thatcham is left out
on a phone (it overlaps Newbury). Checked at 1200px and 390px with touch, light and dark: no errors, no sideways scrolling.

### 2026-11-10 — stage 4 merged; stage 5: the map options (branch `stage-5-map`, design only)

**John:** merge stage 4 (done; "Delete merged branches" run) and carry on. **What:** options A, B and C for the map of
shaded squares, from real data for 2021 to 2025: 250-metre squares within a mile of RG14 (129 collisions, 51 of 158
squares with any, busiest 12) and one-kilometre squares in West Berkshire (1,014, 296 of 796, busiest 46).
`design/mockups/map/make-data.py` (OS Open Roads, Boundary-Line and Refueller's place names), `map.src.html`,
`build-map.mjs`; pictures in `previews/`. Private page: https://claude.ai/artifact/6dG7NzpN2bcy8L2GVcd8jp. A: every
square, faint where there were none, main roads over them; B: squares only where there were collisions, slightly
see-through over a full road map; C: counts written in the squares (too small on a phone for West Berkshire, where
numbering only the busiest was tried and overlapped in Newbury and Thatcham, so dropped). Five shading steps of one
terracotta, checked with the dataviz validator in light and dark (the lightest step first failed to stand out from the
card; darkened). Five questions for John on the page.

**Checked:** Chromium at 1200px and 390px with touch, light and dark, all six maps: no errors, no sideways scrolling, a
square's count shown by pointing and by tapping. **Not checked:** a real phone; 844 by 390 (not yet a page).
**Also:** the Rebuild data workflow's first run built and checked everything on GitHub and made exactly the same data
as on `main`; it now says so instead of failing.

### 2026-11-09 — stage 3 merged; stage 4: the circle view (branch `stage-4-circle`, not merged)

**John:** merge stage 3 (done; "Delete merged branches" run); the note under Which roads (item 4) needs work, to come back to.
**What:** `src/components/CircleView.tsx`, from option B round 5 (SPEC §7): the half-mile, one-mile and two-mile buttons
and "See all of [council]"; the big count with people hurt and the previous five years, and the council area's rate beside
it; "Better or worse than before?" as counts indexed to 2000 against Great Britain, with "Show from 1989"; who was hurt
and when (shared with the council view); the A-road and motorway stretches through the circle by DfT's junction names (ten,
then "Show all"). `Figures.tsx` (stage 2's plain list) removed. **Drafts for John:** a circle with fewer than 10 collisions
in its first year shows yearly counts as bars instead of an index ("Too few collisions here in 2000 for a fair comparison
with Great Britain, so these are the yearly counts."); "No injury collisions"; "Show all 248 stretches"; DfT's junction
names in capitals tidied ("Pinchington Lane").

**Checked:** typecheck, lint, `npm run check`, build. Chromium at 1200px, 390px and 844 by 390 with touch, light and dark:
RG14 (and half, two miles, from 1989), RG4 7HN, Caversham, IV27 (none), EC2V two miles (9,926), QQ1, and four small rural
circles (bars); no errors, no sideways scrolling; years chosen and cleared. **Not checked:** a real phone.

### 2026-11-09 — stage 3: the council area view (branch `stage-3-council`, not merged)

**John:** merge stage 2 (done; "Delete merged branches" run) and build stage 3. **What:** `src/components/CouncilView.tsx`
from the agreed option B (round 5): the big figure (A-roads and motorways only) with Great Britain and the region beside
it and the comparison with the previous five years; "Allowing for the mix of roads" (bars and table); "Better or worse
than before?" from 2000, a year chosen by click, tap or keyboard and cleared by tapping elsewhere; who was hurt; when (hours
and days); which roads (cards on a phone). `src/components/charts.tsx` (SVG charts), `src/lib/words.ts`, and share buttons
(`ShareButton.tsx`, `shareImage.ts`, from Refueller). Once a place is shown, the chooser sits behind a Change button. The
10-collision rule applies to the big figure and to the trend: the Isles of Scilly (five A-road collisions) get no rate, and
five councils (Scilly, Clackmannanshire, the Western Isles, Orkney, Shetland) no year-by-year chart. Draft wording for John:
the "too few" sentences, "as motorways usually do", the junction note, "Showing a council area."

**Checked:** typecheck, lint, `npm run check`, build. Chromium at 1200px, 390px and 844 by 390 with touch, light and dark:
West Berkshire, Reading, Islington and the Isles of Scilly; no errors, no sideways scrolling; a year chosen and cleared.
**Not checked:** sharing on a real phone, copying on a real computer.

### 2026-11-09 — stage 1 merged; stage 2: choosing a place (branch `stage-2-place`, not merged)

**John:** merge stage 1 and go ahead with stage 2. Stage 1 merged (fast-forward);
"Delete merged branches" run (trial, then real; only `main` left). The "Rebuild
data" workflow's first real run started on `main`.

**What (stage 2):** the page, set up as Refueller's (Vite, React, TypeScript; its
place box, place and postcode code and styles copied, `data/os/` its OS Open Names
files, unchanged). `build/lookup.py` adds each postcode's, district's and place's
council area (`data/councils-of.json`). `scripts/pageData.ts` makes `public/data`
at each build. `src/lib/circle.ts` counts a circle on the device from the 50 km
squares; `src/lib/where.ts` reads the address after "#" (`#RG4-7HN`, `#RG4`,
`#@Caversham`, `#council/E06000037`, a circle's size as `/half` or `/two`) and
remembers the last choice (`roadteller.choice`). A plain list of figures stands in
for the design (stages 3 and 4); wording all draft.

**Checked:** `npm run check` (10): RG14 one mile 129 collisions, as agreed; 125 in
2016 to 2020 against the mock-up's 126, as years before the five are kept in
100 m cells, so one at the circle's edge can fall either side. RG4 7HN one mile:
51, the same as counting DfT's file directly. Chromium at 1200px, 390px and
844 by 390 with touch, light and dark: postcode, place (with suggestions),
radius, long view, "See all of", the council list, Northern Ireland, reload; no
errors (bar Vercel's statistics script, local only), no sideways scrolling, no
outside requests, nothing typed in any request. **Fixed on the way:** the long
view briefly showed zeros while loading; Refueller's favicon came with the copy
(removed until stage 6).

### 2026-11-09 — stage 1: counts from 1989; data committed (branch `stage-1-data`)

**John:** start from 1989 (after the correction below). `FIRST_YEAR` 1989; SPEC
§8.3 reworded. From 1989, 0.3% a year or less of collisions are left out of
councils and circles (6,728 of 6.6 million).

**Fixed:** the Isles of Scilly had dropped out: their collisions are a tiny share
of Devon and Cornwall Police's and lie more than 20 km from the mainland, so the
force-area rule left them all out. A council now counts as a force's area if it
holds at least 0.1%, or at least 20, of the force's collisions since 2000.

**Checked:** 103 checks pass (new: all 207 councils, Scilly has collisions). Every
council's 2021 to 2025 count is within 5% of the police's own council codes, apart
from Cumberland and Westmorland and Furness (the police coded 2021 and 2022 as
Cumbria; the build places collisions by where they are). Data committed: 43 MB
(`data/areas.json` and 305 files in `data/squares/`, 10.4 MB compressed).

### 2026-11-09 — stage 1: John's answers; a correction (branch `stage-1-data`)

**John:** counts start in 1983; 50 km squares; where the data lives left to
Claude (this repo; git compresses it, about 13 MB per rebuild). SPEC §8.3 and
§9.2 to 9.4 updated. Collisions are left out of councils and circles when their
position can't be placed, or lands more than 20 km outside their police force's
area (the first rule, "outside its usual councils", wrongly dropped about 6% of
the Metropolitan Police's collisions before 2000, when it also covered parts of
Surrey, Hertfordshire and Essex).

**Correction:** I told John that from 1983 under 2% of collisions a year had
unusable positions. That counted only those landing in the wrong place, not
those that can't be placed at all. In fact 1983 to 1988 lose 4% to 15% a year
(Strathclyde's are unusable every year; West Midlands' and Humberside's in 1986,
Northumbria's in 1987); from 1989 it's 0.3% or less. Put back to John.

**Also:** a "Rebuild data" workflow (Run workflow only; downloads, builds,
checks, saves on a new `data-<date>` branch, never main), with
`build/download.sh`; the latest year and the roads database's year are inputs.
Can only be tried once it's on `main`. Data still not committed.

### 2026-11-09 — stage 1: the data build (branch `stage-1-data`, not merged)

**What:** `build/` (Python): `stretches.py` rebuilds all 17,941 of DfT's stretches
along OS Open Roads (84% rebuilt) and matches the five years' collisions (98.7%
of those on numbered roads; median 3.9 m from their stretch); `areas.py` places
every collision since 1979 and every count point in today's council areas
(OS Boundary-Line, downloaded today, checksum matched OS's) and works out each
council's, region's and Great Britain's figures; `tiles.py` makes the files for
circles (50 km squares; 25 km tried too); `check.py` (101 checks, all passing); `review.py`
writes `design/data-review.md`. Placing points by 1 km squares first cut the
time from about an hour to seconds (the first run was stopped at the time limit).

**Results:** West Berkshire 509 collisions on A-roads and motorways over 7,151
million miles, one for every 14.0 million (the test had 510 and 7,138); 45% of
what national averages give. Great Britain one for every 4.36 million miles,
so "4.4" (the mock-up's 4.3 left out councils whose boundaries changed).
Reading's A329 Norcot Road to Prospect Street: 86 over 29.4 (hand check 88 over
29.3). Central London's A-roads have far more collisions for their traffic than
anywhere (Islington one for every 0.3 million miles); checked, it's real.

**For John:** positions before 1983 are often garbled (about 15% land outside
their police force's area); the square size (central London's file is about
1 MB at 50 km, 0.5 MB at 25 km). Data not yet committed.

### 2026-11-09 — spec and plan agreed

**John:** all eight questions answered (SPEC §13): the 10-collision rule; one
mile by default with half a mile, two miles and the council area; a circle's
counts back to 1979; squares of 250 metres and one kilometre to try; provisional
half-years on the trend only; filters and a second place left for later, if at
all; data kept in this repo, how it's rebuilt to be worked out; a testing stage
only when he says "It's now in testing". "Let's go!": stage 1 next.

### 2026-11-09 — spec and plan drafted

**John:** go ahead. `SPEC.md` (what's agreed, what's proposed, eight questions
in §13) and `PLAN.md` (stages 0 to 6) written from the proposal, John's answers,
the data tests and the five rounds on option B. Size checked for the circle's
trend: 3,998,361 collisions from 2000 to 2025 in STATS19 (9,116,625 since
1979). Docs only.

### 2026-11-09 — round 5: batch 4 answered

**John (batch 4):** West Berkshire's rates cover A-roads and motorways only (the
switch is gone; counts elsewhere still cover all roads); the "previous five
years" comparison stays, 2020 included ("people know when the pandemic was");
West Berkshire gets the same line ("This compares to 1,122 in the previous five
years.", 2016 to 2020). The options page now ends with "Next: SPEC.md and
PLAN.md". Pictures in `design/mockups/previews/round-5/`.

**Checked:** 1200px, 390px with touch and 844 by 390 with touch, West
Berkshire and the circle: no errors, no sideways scrolling.

### 2026-11-09 — round 4 of option B

**John (batch 3):** questions 3 to 5 yes (stretch names, "2021 to 2025
inclusive", the comparison wording); the circle leads with its count. His
changes: the line above each big figure in orange, with "for every" smaller on
West Berkshire's; the circle's second line "This compares to 126 in the
previous five years." (2016 to 2020); "West Berkshire as a whole (A-roads and
motorways only)"; the circle's two explanatory notes dropped; "In the circle"
and "Collisions on the whole stretch" columns dropped; the circle's road note
in his words; "driven on West Berkshire's A-roads and motorways"; his wording
for "Allowing for the mix of roads"; a "Great Britain rate" column in "Which
roads", with "Rates not available" for minor roads.

**Found, put to John:** West Berkshire's figures until now were for all roads
(DfT estimates minor-road traffic for each council area), so his "A-roads and
motorways only" wording didn't match them. Both are now on the page, with a
switch. A-roads and motorways only, 2021 to 2025: 510 collisions over 7,138
million vehicle miles, one for every 14.0 million miles (Great Britain 4.3
million, 31%; South East 4.9 million); national averages would give 1,120,
so 46%; South East 97%. Year by year from 2000 in
`design/data-tests/a-roads-and-motorways-by-year.json`. All roads: as before
(8.6 million, 37%, 54%). **Caught before publishing:** the first build showed
14.1 million, worked from the rate already rounded to 7.1; exact rates are now
stored.

**Checked:** 1200px, 390px with touch and 844 by 390 with touch, both
versions and the circle: no errors, no sideways scrolling; share buttons still
make their pictures.

### 2026-11-09 — repo created; work pushed

John created `JohnBaish/roadteller` (public). The four commits made in the
session were pushed to `main` unchanged; GitHub holds them (checked with
`git ls-remote`). They had been parked as a git bundle on clockwheel's
session branch `claude/wizardly-babbage-nb841w` while there was no repo; that
copy is now removed. Fixed: the rename had also changed the name of the
original Reading test file in the Claude project, which keeps its old name.

### 2026-11-09 — renamed Roadteller

**John:** Riskreckoner becomes **Roadteller** (address roadteller.baish.net,
repo `JohnBaish/roadteller`). He wanted roads or travel in the name; he
considered RoadAssessor, but "assessor" suggests a verdict, road-condition
surveys, insurance assessors and the Road Assessment Programme. "Reckoner"
had been Claude's favourite in the chat, not his. Web searches found no
product called Roadteller (not a trademark check). Every current mention is
changed: these notes, the data-test scripts and the mock-ups. Earlier log
entries keep the old name.

### 2026-11-09 — round 3 of option B (local, not yet pushed)

**John (round 2):** a bold lead line above the big figure, about half its size;
"44% higher than the rate for Great Britain's A-roads" rather than "about half
as much again"; try "2021 to 2025 inclusive"; keep the table of kinds of road;
the year line shows 2025 until a year is clicked, and clicking anywhere else
clears it; Great Britain's bars beside "Who was hurt"; share buttons on every
chart, as in Refueller; a note beginning "The one-mile circle's rates …".

**Correction:** the circle's big figure said "2.2 million miles driven on the A4
through the middle". That stretch (DfT count point 78260) runs from the A339
junction to Pipers Way, Thatcham; at its closest it is 876 m from the middle
of RG14, and only about 1.1 of its 6 km is inside the circle. Its rate covers
the whole stretch, including collisions outside the circle. Now a circle leads
with its count (129 injury collisions), with West Berkshire's rate beside it,
and its main roads are listed by DfT's junction names with how much of each
lies inside (straight-line lengths, so "about").

**Built:** `compareText` (below Great Britain "about a third of … (37%)", above
it "44% higher than …", from about twice "about twice … (204%)"); `pairBars`
and `svgBars` (SVG, so they can be shared); share buttons making the picture
Refueller's way (light colours, heading, place and dates, credit), shown in an
overlay here because the preview page can't copy or share; tap or click away
clears the year; stretch cards on phones.

**Checked:** 1200px and 390px with touch, light and dark: no errors, no
sideways scrolling; a year marked by click or tap, cleared by clicking
elsewhere; every share button makes a picture (2,000 by 1,044 pixels); fonts
in the pictures checked by eye.

### 2026-11-09 — John's round 1 answers; option B worked up (local, not yet pushed)

**John decided:** option B; the rate as "one for every 8.6 million miles
driven", with "about a third of the Great Britain rate" and the % in
brackets; similar places by demo 3 (Great Britain's rate for each kind of
road applied to the area's own traffic); no rates over time for a circle
(counts only); single years only by clicking a year on the "Better or worse
than before?" chart; a days-of-the-week chart under "When". He also noted that
"2021 to 2025" can read as four years (question 1 of batch 2).

**What:** the options page reworked as option B only (A and C remain in the
source, unused): the share in words (`shareWords`, nearest of a quarter, a
third, half … three times), an "Allowing for the mix of roads" card with
bars and a table by kind of road, clickable and keyboard-usable years on the
trend chart with a line beneath, days of the week (Monday first). The circle's
year line compares with the year before rather than with Great Britain's
total. Round 1 pictures kept in `design/mockups/previews/round-1/`.

**Checked:** Chromium at 1200px and 390px with touch, light and dark: no
errors, no sideways scrolling; clicking, tapping and Enter on a year all
change the line; 2010's figures checked by hand (18.0 per 100 million
vehicle miles, one for every 5.6 million).

### 2026-11-09 — repo started; West Berkshire test; options A, B and C (local, not yet pushed)

**John** (from Claude chat): start the repo, rerun the data tests somewhere
rural, then show options A, B and C for the main page, especially the
comparisons, the longer trend and demos of "similar places"; spec and plan
only after he chooses.

**Repo:** `JohnBaish/riskreckoner` didn't exist yet, and this session isn't
allowed to create repositories, so these files were made locally and wait for
John to create it (public).

**Data test** (`design/data-tests/`): the matching rebuilt from the tracker's
description, checked on Reading (38 m and 3.7 m medians, close to the chat's
38 m and 4 m), then run on West Berkshire. Straight lines are much worse in
the countryside (88 m median, 97 collisions more than 500 m from any line);
rebuilt stretches bring it to 6 m and nine unmatched. 23% of collisions move
stretch, against 6% in Reading, and six of 18 stretch rates change by more
than 20% or cross the 10-collision line. A looser rebuild (ends snapped up to
2.5 km, un-numbered pieces allowed at four times their length) rebuilt 39 of
47 stretches, against 34.

**Options page** (https://claude.ai/artifact/Ej97EjfWGY6DYMLcVTwt8d): real
figures for a mile round RG14 (Newbury) and for West Berkshire, 2021 to 2025.
A, sentence cards with a yardstick and a trend chart with "2021 to 2025 /
Since 2000 / Since 1979"; B, one big plain-English figure ("one injury
collision for every 8.6 million miles driven"), a neighbours ladder with an
"allowing for the mix of roads" switch, trends indexed to 2000, year chips;
C, questions down the side, a dot strip of all 205 council areas, and "then
and now" figures. Four similar-places demos: 1 nearest neighbours, 2
lookalikes by road mix, 3 no list (Great Britain's rate for each kind of road
applied to the area's own traffic: West Berkshire had 54% of expected), 4 road
by road for a circle. All wording is draft.

**Checked:** in Chromium at 1200px and 390px with touch, light and dark (14
views): no script errors, no sideways scrolling; fixed on the way: B's big
figure wrapping, axis steps of 187.5, a chart in C drawn at half width,
overlapping labels on the yardstick. **Corrected before publishing:** the
test table first said five West Berkshire rates changed by more than 20%; it
was three, plus three that crossed the 10-collision line.

**Not checked:** a real phone; the 844×390 sideways view; similar places
for areas other than West Berkshire; whether "neighbours" by nearest middle
match shared borders (the real list would use boundaries).
