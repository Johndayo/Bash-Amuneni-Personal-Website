
## Goal

Replace the current warm cream/terracotta literary aesthetic with a full clone of the nikkigiovanni.com look and structure, retargeted to "Bash Amuneni". Layout mirrors the reference exactly; all copy stays about Bash. Works page uses placeholder book cards Bash will fill in later.

## New information architecture

Top nav (in this order, uppercase, on the dark header bar):

1. `Biography` → `/biography`
2. `Works` → `/works` (landing overview) with sub-nav or in-page sections: Poetry, Recordings, Performances
3. `Awards and Honors` → `/awards`
4. `Press & Media` → `/press`

Consolidation from current site:
- `Home` (hero, stats, video, connect, cards) → removed. `/` redirects to `/biography`.
- `About` → merged into `/biography`.
- `On Stage` → folded into `/works` as the Performances section.
- `On Page` → folded into `/works` as the Poetry/Recordings sections.
- `Workshops` → removed as a top-level page (mentioned inside Biography); its route can 302 to `/biography` for now.
- `Commissions` (Booking & Enquiries) → folded into `/press` as a "Booking & Enquiries" block with the existing email/phone.
- `/press-kit` remains accessible from `/press`.

## Visual system (full palette overwrite)

Overwrite tokens in `src/index.css` and update `tailwind.config.ts`:

- Page background: `#FFFFFF`
- Header bar background: `#1F1F1F` (near-black), full-width, ~90px tall
- Logo block: solid red `#E63946` square, ~90×90 with padding, containing white uppercase sans-serif "BASH / AMUNENI" stacked on two lines, tightly kerned, bold (800), ~22–24px, line-height ~1.0. White text `#FFFFFF`.
- Header nav: white `#FFFFFF`, uppercase, tracking `0.08em`, ~13px, sans-serif, right-aligned, gap ~40px, no underline, hover → slightly dimmer white.
- Page titles (H1 per page: "Biography", "Poetry", etc.): sans-serif, light weight (300), color `#8A8A8A`, size ~44–52px, no letter-spacing tweak, generous top margin.
- Body text: serif (Cambria / Georgia stack), color `#3A3A3A`, size 17px, line-height 1.75, max-width ~760px.
- Section labels ("Poetry", "Prose", etc. on Works): same treatment as H1 (thin gray sans).
- Links inside body: same color as text with subtle underline on hover only (no terracotta accent anymore).
- Buttons: minimal — thin 1px `#1F1F1F` border, transparent background, uppercase sans 12px letter-spaced label, square corners.
- Footer: centered, white background, small serif "Bash Amuneni" then "©2025 All rights reserved" beneath in gray. No dark footer, no social icons block, no contact block.

Remove entirely: cream `#FAF8F5`, terracotta `#8B5E3C`, warm brown text `#2C1810` / `#6B5744`, Playfair Display. Any inline styles across pages that hard-code those hexes get swept.

Fonts:
- Sans-serif: Open Sans (or system fallback close to the reference) for header, nav, page titles, buttons — swap Playfair Display out of `index.html`.
- Serif body: keep Georgia / Cambria fallback stack (no import needed).

## Component changes

- `src/components/layout/HeaderNavigation.tsx`: rewrite as a full-width dark bar. Left: red block logo linking to `/biography`. Right: 4 uppercase nav links. Remove the current "Booking & Enquiries" button, mobile drawer becomes a simple hamburger revealing the same 4 links on a dark sheet.
- `src/components/layout/Layout.tsx`: remove the top-padding hack, remove the fullPage escape hatch we no longer need, mount the new minimal footer.
- `src/components/layout/SiteFooter.tsx`: replace with the minimal centered version ("Bash Amuneni" + "©2025 All rights reserved").
- `src/components/layout/PageHeader.tsx`: keep as the shared "thin gray page title" component but restyle to the new spec (sans 300, `#8A8A8A`, ~48px, no small-caps label above).
- `src/components/ui/button.tsx`: swap default and outline variants to the new minimal square-border treatment.
- Delete/retire from routing: `Home`, `About`, `OnStage`, `OnPage`, `Workshops`, `Commissions`, `FilmstripGallery`, `PressKitModal` usage on Home. Keep the files temporarily (unrouted) to avoid breaking imports until the sweep is done, but remove them from `App.tsx` routes.

## Page builds

Each page opens with `<PageHeader>` (thin gray title) then serif body inside `max-w-[820px] mx-auto px-6 py-16`.

### `/biography` (new)
- H1 "Biography"
- Serif body — reuse existing About copy about Bash (10+ years performing, Portsmouth FC residency, workshops, etc.), rewritten in first person to mirror the reference tone. Portrait `/images/bash-portrait.jpg` floated right at ~320px wide inside the second paragraph.
- No hero, no stats bar, no video, no cards.

### `/works` (new)
- H1 "Works"
- Sub-section H2s in the same thin-gray style: "Poetry", "Recordings", "Performances".
- Under each: 4-column grid (1-col mobile, 2-col tablet, 4-col desktop) of placeholder "book" cards. Each card = 2:3 ratio placeholder tile (solid warm/neutral color block from a small palette so they visually vary like the reference covers), title in serif below, "(YEAR)" bold beneath. 12 placeholder poetry entries, 4 recordings, 4 performances — Bash swaps content later.
- Card component: simple `<div>` with `aspect-[2/3] bg-[color] flex items-end p-4` showing a stylized title inside the tile, plus the title/year captions outside. Later can be swapped for real cover images by editing a JSON list.
- Data source: a new `src/data/works.ts` with `{ id, title, subtitle?, year?, section, coverColor }[]` seeded with placeholders.

### `/awards` (new)
- H1 "Awards and Honors"
- Serif body followed by a simple bulleted list. Seed with 6–8 placeholder items ("2025 Poet-in-Residence, Portsmouth Football Club", etc.). Easy to edit.

### `/press` (new)
- H1 "Press & Media"
- Two subsections:
  - "Booking & Enquiries" — plain-text email `basiruamuneni@gmail.com` and phone `+44 7721 523500`, serif paragraph.
  - "Press Kit" — a link to `/press-kit` (existing page) and short description.
  - Optional third: "Selected Press" placeholder list of outlet + link + year.

### `/` (root)
- Redirect via `<Navigate to="/biography" replace />` in `App.tsx`.

## Routing update (`src/App.tsx`)

New routes only:

```text
/            → Navigate /biography
/biography   → Biography
/works       → Works
/awards      → Awards
/press       → Press
/press-kit   → PressKit (existing)
/embed/:id   → EmbedCard (existing, keep)
*            → NotFound
```

## Technical notes

- All hard-coded hex colors from prior turns (inline `style={{ color: "#2C1810" }}` etc.) get removed as part of the page rewrites — this pivot is broad enough that touching every page is expected. Any leftover component that still ships (e.g. `FilmstripGallery`, `AboutPageLayout`) stops being imported.
- `index.html`: update `<title>`, meta description, and remove the Playfair Display Google Fonts link; add Open Sans link.
- `SEO.tsx`: no logic changes, just verify default titles/descriptions reflect the new site framing.
- No backend or Lovable Cloud changes required.

## Out of scope

- Real book covers, real press clippings, real awards list — placeholders only, Bash will replace copy and imagery later.
- Awards & Press pages layouts beyond a simple typographic list.
- Mobile-specific redesign beyond stacking the 4-col Works grid and collapsing the header nav.

## Verification

After build:
1. Load `/` — expect redirect to `/biography` rendering dark header + red block logo + thin gray "Biography" title + serif body with right-floated portrait.
2. Visit `/works` — expect 4-column placeholder grid under "Poetry" section.
3. Visit `/awards` and `/press` — thin gray title + serif content.
4. Grep the repo for `#2C1810`, `#FAF8F5`, `#8B5E3C`, `Playfair` and confirm zero remaining references outside the deleted-route files.
