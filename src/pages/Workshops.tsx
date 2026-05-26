import { Layout } from "@/components/layout/Layout";
import { FilmstripGallery } from "@/components/gallery/FilmstripGallery";
import { SEO } from "@/components/seo/SEO";
import type { GalleryImage } from "@/types/gallery";

const AREAS: string[] = [
  "Creative Writing",
  "Youth Literary Development",
  "Poetry Slam Preparation",
  "Performance Poetry",
  "Literary Mentorship",
  "Voice & Expression",
  "Poetry Curriculum Design",
  "Stage Confidence",
  "Spoken Word Delivery",
];

const FACILITATIONS: { year: string; entry: string }[] = [
  { year: "2025", entry: "Poetry Workshop Facilitator, Victorious Festival, Portsmouth" },
  { year: "2025", entry: "Resident Workshops, Portsmouth Football Club (Poet-in-Residence)" },
  { year: "2024", entry: "Secondary Schools Poetry Coach, All African Women Poetry Festival, Accra" },
  { year: "2023", entry: "Secondary Schools Poetry Slam with WIPO" },
  { year: "2023", entry: "Poetry for Peace Walk, International Day of Peace, United Nations" },
  { year: "2023", entry: "Performance Poetry Workshop, Abuja Literary Festival" },
  { year: "2023", entry: "Poetry Workshop, HIASFEST National Teen Literary Festival" },
  { year: "2022", entry: "Poetry Workshop, Korean Cultural Centre, Abuja" },
  { year: "2021", entry: "Judge, Go Digital Youth Spoken Word Contest, French Institute, Abuja" },
  { year: "2017–present", entry: "Self-Funded Quarterly Performance Poetry Class" },
];

const PLACEHOLDER_IMAGES: GalleryImage[] = Array.from({ length: 6 }, (_, i) => ({
  id: `workshops-${i + 1}`,
  src: "/placeholder.svg",
  alt: `Workshop ${i + 1}`,
  aspectRatio: 1.5,
  caption: { subject: "Workshops", profession: "Facilitation" },
  metadata: { title: "Workshop", year: "", series: "workshops" },
}));

const heading =
  "font-serif text-2xl sm:text-3xl lg:text-[2rem] leading-tight font-bold text-foreground";

export default function Workshops() {
  return (
    <Layout fullPage>
      <SEO
        title="Workshops & Facilitation — Bash Amuneni"
        description="Creative writing workshops, poetry slam coaching, and performance training."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 1. HEADER */}
        <section className="py-10 sm:py-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            Workshops & Facilitation
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-2xl">
            Beyond the stage, Bash Amuneni develops young poets and strengthens spoken word culture
            through creative writing workshops, poetry slam coaching, and performance training.
          </p>
        </section>

        {/* 2. STATS HIGHLIGHT */}
        <section className="py-12 sm:py-16 border-t border-gray-200 text-center">
          <div className="font-serif text-7xl sm:text-8xl lg:text-[10rem] leading-none font-bold text-foreground tracking-tight">
            500+
          </div>
          <div className="mt-3 sm:mt-4 text-lg sm:text-xl font-semibold text-foreground">
            Young Poets Trained
          </div>
          <div className="mt-2 text-sm sm:text-base text-gray-500">
            Ages 7–25 · Self-funded quarterly classes since 2017
          </div>
        </section>

        {/* 3. WORKSHOP AREAS */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Workshop Areas</h2>
          <ul className="mt-6 sm:mt-8 flex flex-wrap gap-2 sm:gap-3">
            {AREAS.map((a) => (
              <li
                key={a}
                className="px-4 py-2 border border-gray-200 rounded-full text-xs sm:text-sm text-gray-700 bg-white"
              >
                {a}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* 4. GALLERY */}
      <section className="pb-12 sm:pb-16">
        <FilmstripGallery images={PLACEHOLDER_IMAGES} />
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 5. YOUTH DEVELOPMENT */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Raising Young Poets</h2>
          <p className="mt-6 sm:mt-8 text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700 max-w-3xl">
            Since 2017, Bash Amuneni has run a self-funded quarterly performance poetry class for
            young poets aged 7–25, training hundreds in voice, structure, delivery, confidence,
            storytelling and stage discipline. His work reflects his belief that poetry is not only
            art, but a tool for self-expression, leadership and cultural participation.
          </p>
        </section>

        {/* 6. FACILITATION HISTORY */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Selected Facilitations</h2>
          <ol className="relative border-l border-gray-200 ml-3 mt-6 sm:mt-8">
            {FACILITATIONS.map((f, i) => (
              <li key={i} className="pl-6 pb-5 last:pb-0 relative">
                <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-foreground" />
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                  <span className="font-serif text-sm sm:text-base font-bold text-foreground w-28 flex-shrink-0">
                    {f.year}
                  </span>
                  <span className="text-sm sm:text-base text-gray-700">{f.entry}</span>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </Layout>
  );
}
