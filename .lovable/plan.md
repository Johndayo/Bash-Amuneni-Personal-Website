
# Redesign to Prolens template (Bash Amuneni)

Complete visual redesign to match the reference PDF. **Routes, JSON data, page copy, and PressKitModal behavior remain unchanged.** Only the design system, layout, and component structure change.

## 1. Design tokens (`src/index.css`)

Replace current warm/red palette with editorial black/grey/white:

- `--background: #FFFFFF`, `--surface: #F5F5F5`, `--foreground: #0A0A0A`
- `--muted-foreground: #6B6B6B`, `--border: #E5E5E5`
- Pill accents (used sparingly): `--accent-blue: #B8D4E3`, `--accent-purple: #C9B8E3`, `--accent-lime: #D6E85C`, `--accent-neutral: #E5E5E5`
- Fonts: **Inter everywhere** (400/500/600/700). Remove Playfair. Remove Georgia body rule.
- Base: white bg, `#0A0A0A` text, all headings Inter tight tracking (`-0.02em`), bold.
- Dark section utility: `.dark-section` = `#0A0A0A` bg + white text + dot-grid `radial-gradient(circle, rgba(255,255,255,.08) 1px, transparent 1px) 0 0 / 24px 24px`.
- Light-grey section utility: `.section-muted` = `#F5F5F5` + dot-grid `rgba(0,0,0,.08)`.
- Utility classes: `.pill` (rounded-full, 12px, px-3 py-1, various tints), `.arrow-btn` (dark pill with circular arrow icon on right), `.dashed-ring` (dashed circular border wrapper for portraits), `.section-label` (small pill above section headings).

## 2. Header (`HeaderNavigation.tsx`)

Replace red "BASH / AMUNENI" block logo with a **wordmark**: `Bash` in Inter 600, on white background at top of page. Nav on the right: Home · On Stage · On Page · Workshops · Commissions · About — each link with a tiny `↓` glyph like the reference. No dark bar. Sits on white with subtle bottom border only when scrolled (optional; keep simple: transparent, aligned inside `max-w-[1200px]`, 20–24px vertical padding). Booking button removed from header — the hero CTA covers it.

## 3. Layout (`Layout.tsx`)

- Drop the custom grid. Single flow: `<Header /> <main /> <Footer />`, full width, white bg. Sections manage their own inner `max-w-[1200px]` + padding.
- Remove the `fullPage` branch complexity — one layout for every page.
- Home no longer uses the fixed-viewport gallery grid.

## 4. Home page (`src/pages/Home.tsx`) — matches reference pages 1–5

Sections in order:

1. **Hero (white, dot-grid bg)** — left: "Bash Amuneni" huge (clamp 56–96px, Inter 700, tight), tagline paragraph, `Let's connect →` dark pill button + tiny row of 3 stacked avatar thumbs + "Trusted across stages". Right: **circular portrait** (`bash-portrait.jpg`) inside a dashed ring, with 4 floating role pills around it: `Poet`, `Performer`, `Cultural Producer`, `Educator`.
2. **About Me (light grey)** — left: "About Me" pill + "Hello, I'm Bash" heading + short intro + signature-style flourish. Right: numbered accordion of the 4 roles (Poet / Performer / Cultural Producer / Educator), first open by default, each with 1–2 sentence description. Below: pull-quote with `"` glyph + a filmstrip of 4 tilted polaroid-style performance thumbs.
3. **Projects (dark, dot-grid)** — `Projects` pill + "What I'm Proud of" heading + intro. Three horizontal cards (alternating white / light-grey backgrounds on the dark canvas): each card = title left (e.g. `There Is a Lunatic in Every Town` / `Portsmouth FC Residency` / `The BashPoet Show`), meta (type + year), centered circular thumbnail in dashed ring, right-side role pills. Followed by **Other projects** — 3 landscape image tiles (using existing On Stage / On Page / Workshops thumbnails).
4. **Where to Find Me (white)** — "Social Networks" pill + heading; right column lists LinkedIn / Instagram / X/Twitter as full-width rows with icon + label + `→`.
5. **Career / My Way (light grey, dot-grid)** — "Career" pill + "My Way" heading + intro; vertical **timeline** with alternating left/right cards: each card = small circular logo + role title + org + `year → year`. `View Full Career →` dark pill CTA at the bottom (links to About).
6. **Testimonials (white)** — "Testimonials" pill + "People Say" heading; 3-column card grid, each with 5 stars, quote, avatar + name + role. (Use existing press/quote copy if present, otherwise 3 short placeholders — keep it visually consistent; content already-approved copy stays.)
7. **Blog / What I Share (light grey, dot-grid)** — "Blog" pill + heading + intro on the left with a pull-quote below. Right: list of 3–4 article rows (thumbnail + date + title). Wire to the existing On Page items (published poems, audio feature, video features) as the "articles".
8. **Footer (dark, dot-grid)** — see §6.

## 5. Inner pages

Keep routes and content; restyle only:

- **PageHeader.tsx** — remove Playfair. Small `.pill` label + huge Inter 700 title (clamp 44–80px) + optional intro. White bg, generous top padding.
- **About** — sidebar portrait becomes a circular portrait in a dashed ring. Country flags become pill tags. Timeline / stats keep content, restyled with the new pill + card style.
- **On Stage / On Page / Workshops / Commissions** — reflow existing content into the new card style: dark section for hero strips where appropriate, white section for grids. Category badges become `.pill`. All CTA buttons become `.arrow-btn`. No content copy changes.

## 6. Footer (`SiteFooter.tsx`) — matches reference page 5

Dark `#0A0A0A` with dot-grid. Two columns:

- Left: `Contact Me` pill, "Ways to Connect" heading, avatar + "Bash Amuneni" + row of role pills (Poet / Performer / Cultural Producer / Educator), `© 2025 Bash Amuneni. All rights reserved.`.
- Right: email as plain text, row of social icons (LinkedIn / Instagram / X), then a "Message Me:" mini contact form (name / email / phone / message) with `Send message →` dark pill. Form posts to a `mailto:` for now (no backend change).

## 7. Reusable components to add (`src/components/ui/`)

- `Pill.tsx` — `variant: neutral | blue | purple | lime | dark`.
- `ArrowButton.tsx` — dark rounded-full pill with label + right-side circular arrow badge; variants `dark | light | outline`.
- `DashedPortrait.tsx` — circular image inside SVG dashed ring, optional floating pills prop.
- `SectionLabel.tsx` — the small pill badge above section headings.
- `DotGridSection.tsx` — wrapper applying dot-grid bg + `dark | muted` theme.
- `TimelineItem.tsx`, `TestimonialCard.tsx`, `ProjectRow.tsx`, `ArticleRow.tsx` — used on Home.

## 8. Cleanup

- Delete unused legacy: `FilmstripGallery` from Home (already unused), old `Footer.tsx`, `.site-name` / warm-palette CSS, `App.css` centering rules that fight full-width sections.
- Update `Button` component variants to default to the new arrow-pill style.

## Technical notes

- Radii: sections and cards use `rounded-2xl` (16px); pills use `rounded-full`; arrow buttons are `rounded-full`. Squared 2px radius (from earlier pass) is removed.
- Dot grid rendered via CSS `background-image` gradient — no images.
- All new components ship in the same PR; pages migrate at once so there is no half-styled state.
- No backend, no data schema, no route changes.

## Out of scope

- Copy edits (keep everything approved).
- New photography or logos beyond what's already in `/public/images`.
- Any change to PressKitModal, PressKit page, or embed card contents.
