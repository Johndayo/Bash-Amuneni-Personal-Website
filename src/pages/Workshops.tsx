import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";
import { ImageLightbox, LightboxItem } from "@/components/media/ImageLightbox";
import { SmartImage } from "@/components/media/SmartImage";

const WORKSHOP_IMAGES: LightboxItem[] = [
  {
    src: "/images/B4.jpg",
    alt: "Bash Amuneni with participants at a community poetry session at Pompey in the Community, Portsmouth",
    caption: "Community poetry session with Pompey in the Community, Portsmouth.",
  },
  {
    src: "/images/B6.jpg",
    alt: "A community writing workshop in session at Pompey in the Community, Portsmouth",
    caption: "A community writing workshop in session, Portsmouth.",
  },
];


const AREAS = [
  "Creative Writing",
  "Youth Literary Development",
  "Poetry Slam Preparation",
  "Performance Poetry",
  "Literary Mentorship",
  "Voice & Expression",
  "Poetry Curriculum Design",
  "Stage Presence",
  "Spoken Word Delivery",
];

const AREA_STYLES = ["", "pill--muted", "", "pill--muted"];

const FACILITATIONS = [
  { year: "2025", entry: "Poetry Workshop Facilitator, Victorious Festival, Portsmouth" },
  { year: "2025", entry: "Resident Workshops, Portsmouth Football Club (Poet-in-Residence)" },
  { year: "2024", entry: "Secondary Schools Poetry Coach, All African Women Poetry Festival, Accra" },
  { year: "2023", entry: "Secondary Schools Poetry Slam with WIPO" },
  { year: "2023", entry: "Poetry for Peace Walk, International Day of Peace, United Nations" },
  { year: "2023", entry: "Performance Poetry Workshop, Abuja Literary Festival" },
  { year: "2023", entry: "Poetry Workshop, HIASFEST National Teen Literary Festival" },
  { year: "2022", entry: "Poetry Workshop, Korean Cultural Centre, Abuja" },
  { year: "2021", entry: "Judge, Go Digital Youth Spoken Word Contest, French Institute, Abuja" },
  { year: "2017 → Now", entry: "Self-Funded Quarterly Performance Poetry Class" },
];

export default function Workshops() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  return (
    <Layout>
      <SEO
        title="Workshops & Facilitation — Bash Amuneni"
        description="Creative writing workshops, poetry slam coaching, and performance training."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <PageHeader
          label="Facilitation"
          title="Workshops"
          intro="Beyond the stage — training the next generation of poets in voice, craft and the discipline of performance."
        />
      </div>

      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 mt-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {WORKSHOP_IMAGES.map((img, i) => (
            <figure key={img.src} className="overflow-hidden rounded-2xl">
              <button
                type="button"
                onClick={() => setLightbox(i)}
                aria-label="Open image full screen"
                className="block w-full overflow-hidden rounded-2xl cursor-zoom-in"
              >
                <SmartImage
                  src={img.src}
                  alt={img.alt}
                  wrapperClassName="w-full h-[220px] sm:h-[300px]"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  loading="lazy"
                />
              </button>
            </figure>
          ))}
        </div>
        <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">
          Community poetry sessions with Pompey in the Community, Portsmouth.
        </p>
      </section>

      <ImageLightbox items={WORKSHOP_IMAGES} index={lightbox} onClose={() => setLightbox(null)} onIndexChange={setLightbox} />



      {/* Big stat */}
      <section className="dot-grid-dark">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 text-center text-white">
          <div className="text-[100px] sm:text-[160px] lg:text-[220px] font-bold tracking-[-0.05em] leading-none">
            500+
          </div>
          <p className="mt-4 text-xl font-semibold">Young Poets Trained</p>
          <p className="mt-2 text-sm text-white/60">Ages 7–25 · Self-funded quarterly classes since 2017</p>
        </div>
      </section>

      {/* Workshop areas */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">Areas</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Workshop Areas</h2>
        <ul className="mt-10 flex flex-wrap gap-3">
          {AREAS.map((a, i) => (
            <li key={a}><span className={`pill ${AREA_STYLES[i % AREA_STYLES.length]}`}>{a}</span></li>
          ))}
        </ul>
      </section>

      {/* Youth development */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <span className="section-label">Youth Development</span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Raising Young Poets</h2>
          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[color:var(--muted-foreground)]">
            Since 2017, Bash Amuneni has run a self-funded quarterly performance poetry class for young poets aged 7–25 — training hundreds in voice, structure, delivery, confidence, storytelling and stage discipline. His work reflects his belief that poetry is not only art, but a tool for self-expression, leadership and cultural participation.
          </p>
        </div>
      </section>

      {/* Facilitation history */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">History</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Selected Facilitations</h2>
        <ol className="mt-10 relative border-l border-[color:var(--border)] ml-3 space-y-5">
          {FACILITATIONS.map((f, i) => (
            <li key={i} className="pl-6 relative">
              <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-foreground" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-4">
                <span className="font-bold text-sm sm:text-base w-28 flex-shrink-0">{f.year}</span>
                <span className="text-sm sm:text-base text-[color:var(--muted-foreground)]">{f.entry}</span>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </Layout>
  );
}
