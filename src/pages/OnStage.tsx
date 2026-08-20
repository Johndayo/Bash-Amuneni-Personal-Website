import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";
import { ImageLightbox, LightboxItem } from "@/components/media/ImageLightbox";
import { SmartImage } from "@/components/media/SmartImage";

const STAGE_IMAGES: LightboxItem[] = [
  {
    src: "/images/B11.jpg",
    alt: "Bash Amuneni performing on stage in a black and gold agbada under a single spotlight",
    caption: "Performing to a live audience — spoken word in full voice.",
  },
];


const PERFORMANCES = [
  { year: "2026", entry: "TEDx Minna, Niger State, Nigeria" },
  { year: "2026", entry: "Poetry Slam Africa Festival, Nairobi, Kenya" },
  { year: "2026", entry: "Centenary Civic Service, Portsmouth (100 years)" },
  { year: "2026", entry: "ArtfulScribe LitFest, Southampton" },
  { year: "2025", entry: "Speak Easy, Brussels, Belgium" },
  { year: "2025", entry: "Poet-in-Residence, Portsmouth Football Club" },
  { year: "2025", entry: "PEN-Plus Movement in Africa" },
  { year: "2025", entry: "Ake Book & Arts Festival, Lagos, Nigeria" },
  { year: "2024", entry: "D-Day Commemorative Readings, Portsmouth" },
  { year: "2024", entry: "Festival of Ideas, University of Sussex, Brighton" },
  { year: "2024", entry: "Poetry Africa International Festival, Durban" },
  { year: "2024", entry: "All African Women Poetry Festival, Accra, Ghana" },
  { year: "2023", entry: "Poetry for Peace Walk — International Day of Peace, UN" },
  { year: "2022", entry: "Lagos International Poetry Festival" },
  { year: "2019", entry: "Poetry Africa International Festival, Durban" },
  { year: "2018", entry: "African Development Bank Headquarters Commissioning" },
  { year: "2018", entry: "73rd Session of the African Parliamentary Union" },
  { year: "2017", entry: "European Union's Night for Human Rights" },
  { year: "2016", entry: "Lagos International Poetry Festival" },
  { year: "2015", entry: "Inauguration of the President of Nigeria" },
];

const COMMISSIONS = [
  { title: "Pompey Forever", org: "Portsmouth Football Club", year: "2025" },
  { title: "From Sword to Utah", org: "Portsmouth City Council, D-Day 80", year: "2024" },
  { title: "Freedom Speaks", org: "European Union, Night for Human Rights", year: "2017" },
  { title: "Commissioned Poem", org: "USAID, Nigerian Health Workforce", year: "2021" },
  { title: "Commissioned Poem", org: "USAID, Malaria Program Launch", year: "2019" },
  { title: "Commissioned Poem", org: "The Balvenie Scottish Malt Whisky", year: "2022" },
  { title: "Commissioned Performance", org: "Options Consultancy Services UK", year: "2023" },
];

export default function OnStage() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  return (
    <Layout>
      <SEO
        title="On Stage — Bash Amuneni"
        description="Performances, commissions, and readings across four continents — 2015 to present."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <PageHeader
          label="Performance"
          title="On Stage"
          intro="A decade of performance — from inaugurations and parliamentary chambers to international festivals and football terraces."
        />
      </div>

      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 mt-6">
        <figure className="overflow-hidden rounded-2xl">
          <button
            type="button"
            onClick={() => setLightbox(0)}
            aria-label="Open image full screen"
            className="block w-full overflow-hidden rounded-2xl cursor-zoom-in"
          >
            <SmartImage
              src={STAGE_IMAGES[0].src}
              alt={STAGE_IMAGES[0].alt}
              wrapperClassName="w-full h-[280px] sm:h-[420px]"
              className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
              loading="lazy"
            />
          </button>
          <figcaption className="mt-3 text-sm text-[color:var(--muted-foreground)]">
            {STAGE_IMAGES[0].caption}
          </figcaption>
        </figure>
      </section>

      <ImageLightbox items={STAGE_IMAGES} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />



      {/* Featured video */}
      <section className="dot-grid-dark">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 text-white">
          <span className="section-label">Featured</span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Don't Ask Me Why — AbujaNSW5
          </h2>
          <div className="mt-8 relative w-full aspect-video rounded-2xl overflow-hidden bg-black">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/D0TyU9_qZWM"
              title="Don't Ask Me Why — AbujaNSW5"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <p className="mt-4 text-sm text-white/70 max-w-2xl">
            A spoken-word meditation on childhood, Nigeria, and the inheritance of hope.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">Timeline</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Selected Performances</h2>
        <ol className="mt-10 relative border-l border-[color:var(--border)] ml-3 space-y-5">
          {PERFORMANCES.map((p, i) => (
            <li key={i} className="pl-6 relative">
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-foreground" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="font-bold text-sm sm:text-base w-16 flex-shrink-0">{p.year}</span>
                <span className="text-sm sm:text-base text-[color:var(--muted-foreground)]">{p.entry}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Commissioned works */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <span className="section-label">Commissions</span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Commissioned Works</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMISSIONS.map((c, i) => (
              <article key={i} className="bg-white rounded-2xl p-6">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{c.org}</p>
                <p className="mt-3 text-xs text-[color:var(--muted-foreground)]">{c.year}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
