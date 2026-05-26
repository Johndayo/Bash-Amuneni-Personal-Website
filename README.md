# Bash Amuneni — Personal Website

The official personal website of **Bash Amuneni** — poet, performer, literary facilitator, audiobook narrator and cultural producer. 2025 Poet-in-Residence at Portsmouth Football Club, General Manager of Abuja Literary Society, Nigeria's Ambassador to the World Poetry Slam Organisation and the African Cup of Slam Poetry, and Co-Founder of Abuja International Poetry Festival.

Built as a performance-optimized, editorial portfolio with a custom expand-on-hover gallery, dedicated series pages, a press kit, and full accessibility support.

## ✨ Site Sections

- **Home** — Signature filmstrip / expand-on-hover gallery (desktop) and vertical card list (mobile) of hero imagery.
- **About** — Biography, artist statement, international presence with dynamic country flags, stats, and secondary portraits (stage & cultural).
- **On Stage** — Performance poetry photography series.
- **On Page** — Editorial, publication, and literary work series.
- **Workshops** — Teaching, facilitation, and youth mentorship series.
- **Commissions** — Direct contact and commissioning information with social links (Instagram, X, LinkedIn).
- **Press Kit** — Downloadable PDF press kit, embeddable sharing card, and accessible modal with tabbed sections.
- **Embed Card** — Standalone shareable card for press and partner sites.

## 🚀 Features

### Gallery Experience
- **Desktop:** Expand-on-hover gallery with fixed sizes, click-to-center lightbox, keyboard navigation (arrows, Home, End), optional auto-advance, and IntersectionObserver-based active detection.
- **Mobile:** Vertical card list with full-width images — no carousel.
- **Two-tiered metadata** display in gallery vs. lightbox.

### Performance
- Eager loading for the first 3 images, lazy loading for the rest.
- Responsive `srcSet` (800w / 1200w / 1600w).
- Route-based code splitting via `React.lazy` + `Suspense`.
- Hardware-accelerated CSS transforms for 60fps scrolling.
- Loading skeletons and CDN preconnect.

### Accessibility (WCAG 2.1 AA)
- Full keyboard-only operation, visible focus rings, 44×44px touch targets.
- ARIA tab semantics with arrow-key navigation in the Press Kit modal.
- Focus trapping and initial focus management in modals.
- Screen-reader friendly landmarks, live regions, and semantic HTML.
- Respects `prefers-reduced-motion`.

### SEO
- Per-page `<title>` (<60 chars) and meta description (<160 chars).
- Open Graph + Twitter Card tags.
- JSON-LD structured data (Person, ImageGallery, ImageObject).
- `sitemap.xml`, `robots.txt`, canonical URLs, semantic HTML, alt text everywhere.

### Design System
- Clean editorial aesthetic — pure white background, true black text.
- Typography: Playfair Display (serif) + Inter (sans-serif).
- HSL design tokens in `index.css` and `tailwind.config.ts` (no raw color classes in components).
- Header: name + contact on top row, navigation below (contact moves to footer on mobile).

## 🛠 Tech Stack

- **React 18** + **TypeScript 5**
- **Vite 5**
- **Tailwind CSS** with semantic tokens
- **React Router v6**
- **shadcn/ui** + **Lucide React** icons

## 📁 Project Structure

```
src/
├── components/
│   ├── about/        # About page layout
│   ├── gallery/      # Filmstrip, expand-on-hover, lightbox
│   ├── layout/       # Header, footer, layout wrapper
│   ├── press/        # Press kit modal
│   └── seo/          # SEO meta component
├── pages/            # Home, About, OnStage, OnPage, Workshops,
│                     # Commissions, PressKit, EmbedCard, SeriesPage
├── context/          # Portfolio context
├── hooks/            # useGallery, useAutoAdvance, useKeyboardNavigation
├── types/            # TypeScript interfaces
└── styles/           # Lightbox styles

public/
├── data/
│   ├── photographer.json         # Bash's profile, contact, stats, portrait
│   └── series/                   # on-stage, on-page, workshops JSON
└── images/                       # bash-portrait, bash-kente, bash-stage
```

## 🧑‍💻 Development

```bash
# Install
npm install

# Dev server
npm run dev

# Production build
npm run build

# Preview build
npm run preview
```

## 📝 Content Management

### Profile
Edit `public/data/photographer.json` — name, tagline, bio, statement, stats, contact (email, phone, X, Instagram, LinkedIn), and portrait path.

### Personal Images
Drop into `public/images/`:
- `bash-portrait.jpg` — primary portrait (used across Home, About, Press Kit, embed card)
- `bash-stage.jpg` — live performance
- `bash-kente.jpg` — cultural portrait

### Adding a Series
1. Add a JSON file in `public/data/series/[series-name].json`.
2. Register the route in `src/App.tsx`.
3. Add a nav link in `src/components/layout/HeaderNavigation.tsx`.

## 🔗 Contact & Social

- Email: basiruamuneni@gmail.com
- Instagram: [@bashamuneni](https://www.instagram.com/bashamuneni/)
- X: [@Bash_Amuneni](https://x.com/Bash_Amuneni)
- LinkedIn: [bash-amuneni](https://www.linkedin.com/in/bash-amuneni/)

## 🚀 Deployment

Built on [Lovable](https://lovable.dev). Publish via **Share → Publish**, or deploy the `dist/` build to any static host (Vercel, Netlify, Cloudflare Pages, S3, etc.).

Before deploying:
- Update `public/sitemap.xml` and `public/robots.txt` with your final domain.
- Verify Open Graph image URLs are absolute.

---

© Bash Amuneni. Built with [Lovable](https://lovable.dev).
