import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";
import { ArrowRight } from "lucide-react";

const POEMS = [
  { title: "Body Count", href: "https://jaylit.com/body-count/" },
  { title: "There Is a Lunatic in Portsmouth", href: "https://southseafolk.uk/there-is-a-lunatic-in-portsmouth/" },
  { title: "Hero Worship", href: "https://shamsrumi.org/heroworship-bashamuneni/" },
  { title: "The Newcastle Review Feature", href: "https://www.thenewcastlereview.org/tag/bash-s-amuneni/" },
];

const VIDEOS = [
  { embed: "https://www.youtube.com/embed/mik1Cg9f57I", watch: "https://www.youtube.com/watch?v=mik1Cg9f57I", title: "There Is a Lunatic in Every Town — Live" },
  { embed: "https://www.youtube.com/embed/KQGjUZa_nkI", watch: "https://www.youtube.com/watch?v=KQGjUZa_nkI", title: "My Promise — Orange Poetry Sessions" },
  { embed: "https://www.youtube.com/embed/SQ0YtvqNFZo", watch: "https://www.youtube.com/watch?v=SQ0YtvqNFZo", title: "King Jaja — Narrated by Bash Amuneni" },
];

const PDF_URL = "https://nlt.hacdn.org/media/documents/Portsmouth_Poem.pdf";
const REVIEW_URL = "https://bagusng.com/2017/08/15/on-passion-and-lunatics-on-the-loose-a-review-of-there-is-a-lunatic-in-every-town-by-bash-amumeni-by-jerry-chi/";
const DDAY_URL = "https://www.expressfm.com/podcasts/portsmouth-remembers-d-day-80/episode/d-day-poetry-bash/?autoplay=1";

export default function OnPage() {
  return (
    <Layout>
      <SEO
        title="On Page — Bash Amuneni"
        description="Published poems, commissioned works, audio features and press."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <PageHeader
          label="Published"
          title="On Page"
          intro="Published poems, commissioned works, audio features and press."
        />
      </div>

      {/* Featured book */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <span className="section-label">Collection</span>
          <article className="mt-6 bg-white rounded-3xl p-8 sm:p-12 max-w-3xl">
            <p className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.05]">
              There Is a Lunatic in Every Town
            </p>
            <div className="mt-5 text-sm text-[color:var(--muted-foreground)]">
              Sevhage Publisher · 2017
            </div>
            <a href={REVIEW_URL} target="_blank" rel="noopener noreferrer" className="mt-6 arrow-btn inline-flex">
              Read Review <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
            </a>
          </article>
        </div>
      </section>

      {/* PDF */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">Commission</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Pompey Forever</h2>
        <a
          href={PDF_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 group block bg-[color:var(--surface)] rounded-2xl p-6 sm:p-8 max-w-2xl hover:bg-[#F5F5F5] transition-colors"
        >
          <p className="text-xs uppercase tracking-wider text-[color:var(--muted-foreground)]">PDF Document</p>
          <h3 className="mt-2 text-xl font-semibold">Pompey Forever</h3>
          <p className="mt-1 text-sm text-[color:var(--muted-foreground)]">Commissioned poem for Portsmouth Football Club</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
            Open document <ArrowRight className="w-4 h-4" />
          </span>
        </a>
      </section>

      {/* Poems online */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <span className="section-label">Features</span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Poems & Features</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POEMS.map((p) => (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-2xl p-6 flex items-center justify-between gap-4 hover:bg-[#F5F5F5] transition-colors"
              >
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold">{p.title}</h3>
                  <p className="mt-1 text-xs text-[color:var(--muted-foreground)] truncate">
                    {new URL(p.href).hostname.replace(/^www\./, "")}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 flex-shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Videos & audio */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">Audio & Recordings</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Selected Recordings</h2>

        <div className="mt-10 space-y-12">
          {VIDEOS.map((v) => (
            <div key={v.embed}>
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black">
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={v.embed}
                  title={v.title}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{v.title}</h3>
              <a href={v.watch} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs text-[color:var(--muted-foreground)]">
                Watch on YouTube ↗
              </a>
            </div>
          ))}

          <a href={DDAY_URL} target="_blank" rel="noopener noreferrer" className="arrow-btn inline-flex">
            D-Day Poetry — Express FM
            <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
