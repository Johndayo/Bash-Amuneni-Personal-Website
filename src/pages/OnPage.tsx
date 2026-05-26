import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/seo/SEO";

const POEMS: { title: string; href: string }[] = [
  { title: "Body Count", href: "https://jaylit.com/body-count/" },
  { title: "There Is a Lunatic in Portsmouth", href: "https://southseafolk.uk/there-is-a-lunatic-in-portsmouth/" },
  { title: "Hero Worship", href: "https://shamsrumi.org/heroworship-bashamuneni/" },
  { title: "The Newcastle Review Feature", href: "https://www.thenewcastlereview.org/tag/bash-s-amuneni/" },
];

const VIDEOS: { embed: string; watch: string; title: string }[] = [
  {
    embed: "https://www.youtube.com/embed/mik1Cg9f57I",
    watch: "https://www.youtube.com/watch?v=mik1Cg9f57I",
    title: "There Is a Lunatic in Every Town — Live Performance",
  },
  {
    embed: "https://www.youtube.com/embed/KQGjUZa_nkI",
    watch: "https://www.youtube.com/watch?v=KQGjUZa_nkI",
    title: "My Promise — Orange Poetry Sessions",
  },
  {
    embed: "https://www.youtube.com/embed/SQ0YtvqNFZo",
    watch: "https://www.youtube.com/watch?v=SQ0YtvqNFZo",
    title: "King Jaja — Narrated by Bash Amuneni",
  },
];

const PDF_URL = "https://nlt.hacdn.org/media/documents/Portsmouth_Poem.pdf";
const REVIEW_URL =
  "https://bagusng.com/2017/08/15/on-passion-and-lunatics-on-the-loose-a-review-of-there-is-a-lunatic-in-every-town-by-bash-amumeni-by-jerry-chi/";
const DDAY_URL =
  "https://www.expressfm.com/podcasts/portsmouth-remembers-d-day-80/episode/d-day-poetry-bash/?autoplay=1";

const heading =
  "font-serif text-2xl sm:text-3xl lg:text-[2rem] leading-tight font-bold text-foreground";
const ytSmallLink =
  "mt-3 inline-block text-xs sm:text-sm text-gray-500 hover:text-gray-700 transition-colors";

export default function OnPage() {
  return (
    <Layout fullPage>
      <SEO
        title="On Page — Bash Amuneni"
        description="Published poems, commissioned works, audio features and press."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 1. HEADER */}
        <section className="py-10 sm:py-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            On Page
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-2xl">
            Published poems, commissioned works, audio features and press.
          </p>
        </section>

        {/* 2. PUBLISHED COLLECTION */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>There Is a Lunatic in Every Town</h2>
          <article className="mt-6 sm:mt-8 border border-gray-200 rounded-sm p-6 sm:p-10 bg-white max-w-3xl">
            <p className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight">
              There Is a Lunatic in Every Town
            </p>
            <div className="mt-4 sm:mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm sm:text-base text-gray-700">
              <span>Sevhage Publisher</span>
              <span className="text-gray-300">·</span>
              <span>2017</span>
            </div>
            <a
              href={REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-sm sm:text-base text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity"
            >
              Read review ↗
            </a>
          </article>
        </section>

        {/* 3. PORTSMOUTH FC POEM PDF */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Pompey Forever — Portsmouth FC Poem</h2>
          <a
            href={PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 sm:mt-8 group block border border-gray-200 rounded-sm p-6 sm:p-8 bg-white hover:shadow-sm hover:border-gray-300 transition-all max-w-2xl"
          >
            <p className="text-xs uppercase tracking-wider text-gray-500">PDF Document</p>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-bold text-foreground group-hover:opacity-80">
              Pompey Forever
            </h3>
            <p className="mt-1 text-sm text-gray-600">
              Commissioned poem for Portsmouth Football Club
            </p>
            <span className="mt-4 inline-block text-sm text-foreground underline underline-offset-4">
              Open document ↗
            </span>
          </a>
        </section>

        {/* 4. POEMS ONLINE */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Poems & Features</h2>
          <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {POEMS.map((p) => (
              <a
                key={p.href}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group border border-gray-200 rounded-sm p-5 sm:p-6 bg-white hover:shadow-sm hover:border-gray-300 transition-all"
              >
                <h3 className="font-serif text-base sm:text-lg font-bold text-foreground group-hover:opacity-80">
                  {p.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-500 truncate">
                  {new URL(p.href).hostname.replace(/^www\./, "")} ↗
                </p>
              </a>
            ))}
          </div>
        </section>

        {/* 5. AUDIO & MEDIA */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Audio & Recordings</h2>
          <div className="mt-6 sm:mt-8 space-y-10 sm:space-y-12">
            {VIDEOS.map((v) => (
              <div key={v.embed}>
                <div className="relative w-full aspect-video rounded-sm overflow-hidden shadow-md bg-black">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={v.embed}
                    title={v.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <h3 className="mt-4 font-serif text-base sm:text-lg font-bold text-foreground">
                  {v.title}
                </h3>
                <a
                  href={v.watch}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={ytSmallLink}
                >
                  Watch on YouTube ↗
                </a>
              </div>
            ))}

            <div className="border-t border-gray-200 pt-8">
              <a
                href={DDAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-sm sm:text-base text-foreground underline underline-offset-4 hover:opacity-70 transition-opacity"
              >
                D-Day Poetry — Express FM Portsmouth ↗
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
