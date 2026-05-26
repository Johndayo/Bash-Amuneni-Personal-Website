import { Layout } from "@/components/layout/Layout";
import { FilmstripGallery } from "@/components/gallery/FilmstripGallery";
import type { GalleryImage } from "@/types/gallery";
import { SEO } from "@/components/seo/SEO";

const PERFORMANCES: { year: string; entry: string }[] = [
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
  { year: "2023", entry: "Poetry for Peace Walk, International Day of Peace — United Nations" },
  { year: "2022", entry: "Lagos International Poetry Festival" },
  { year: "2019", entry: "Poetry Africa International Festival, Durban" },
  { year: "2018", entry: "African Development Bank Headquarters Commissioning" },
  { year: "2018", entry: "73rd Session of the African Parliamentary Union" },
  { year: "2017", entry: "European Union's Night for Human Rights" },
  { year: "2016", entry: "Lagos International Poetry Festival" },
  { year: "2015", entry: "Inauguration of the President of Nigeria" },
];

const COMMISSIONS: { title: string; org: string; year: string }[] = [
  { title: "\"Pompey Forever\"", org: "Portsmouth Football Club", year: "2025" },
  { title: "\"From Sword to Utah\"", org: "Portsmouth City Council, D-Day 80", year: "2024" },
  { title: "\"Freedom Speaks\"", org: "European Union, Night for Human Rights", year: "2017" },
  { title: "Commissioned Poem", org: "USAID, Nigerian Health Workforce", year: "2021" },
  { title: "Commissioned Poem", org: "USAID, Malaria Program Launch", year: "2019" },
  { title: "Commissioned Poem", org: "The Balvenie Scottish Malt Whisky", year: "2022" },
  { title: "Commissioned Performance", org: "Options Consultancy Services UK", year: "2023" },
];

const PLACEHOLDER_IMAGES: GalleryImage[] = Array.from({ length: 6 }, (_, i) => ({
  id: `on-stage-${i + 1}`,
  src: "/placeholder.svg",
  alt: `On stage performance ${i + 1}`,
  aspectRatio: 1.5,
  caption: { subject: "On Stage", profession: "Performance" },
  metadata: { title: "Performance", year: "", series: "on-stage" },
}));

const heading = "font-serif text-2xl sm:text-3xl lg:text-[2rem] leading-tight font-bold text-foreground";

export default function OnStage() {
  return (
    <Layout fullPage>
      <SEO
        title="On Stage — Bash Amuneni"
        description="Performances, commissions, and readings across four continents — 2015 to present."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 1. HEADER */}
        <section className="py-10 sm:py-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            On Stage
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-2xl">
            A decade of performance — from inaugurations and parliamentary chambers to international festivals and football terraces. 2015 to present.
          </p>
        </section>
      </div>

      {/* 2. GALLERY */}
      <section className="pb-12 sm:pb-16">
        <FilmstripGallery images={PLACEHOLDER_IMAGES} />
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 3. FEATURED VIDEO */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Featured Performance</h2>
          <div className="relative w-full aspect-video rounded-sm overflow-hidden shadow-md bg-black mt-6 sm:mt-8">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/D0TyU9_qZWM"
              title="Don't Ask Me Why — AbujaNSW5"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <h3 className="mt-5 font-serif text-lg sm:text-xl font-bold text-foreground">
            Don't Ask Me Why — AbujaNSW5
          </h3>
          <p className="mt-2 text-sm sm:text-base text-gray-700 max-w-2xl">
            A spoken-word meditation on childhood, Nigeria, and the inheritance of hope.
          </p>
          <a
            href="https://www.youtube.com/watch?v=D0TyU9_qZWM"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-xs sm:text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Watch on YouTube ↗
          </a>
        </section>

        {/* 4. PERFORMANCE TIMELINE */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Selected Performances</h2>
          <div className="mt-6 sm:mt-8 max-h-[520px] overflow-y-auto pr-2 sm:pr-4">
            <ol className="relative border-l border-gray-200 ml-3">
              {PERFORMANCES.map((p, i) => (
                <li key={i} className="pl-6 pb-5 last:pb-0 relative">
                  <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-foreground" />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="font-serif text-sm sm:text-base font-bold text-foreground w-16 flex-shrink-0">
                      {p.year}
                    </span>
                    <span className="text-sm sm:text-base text-gray-700">{p.entry}</span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. COMMISSIONED WORKS */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Commissioned Works</h2>
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {COMMISSIONS.map((c, i) => (
              <article
                key={i}
                className="border border-gray-200 rounded-sm p-5 sm:p-6 bg-white hover:shadow-sm transition-shadow"
              >
                <h3 className="font-serif text-base sm:text-lg font-bold text-foreground">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm text-gray-700">{c.org}</p>
                <p className="mt-3 text-xs text-gray-500">{c.year}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
