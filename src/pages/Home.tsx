import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { RouteFallback } from "@/components/layout/RouteFallback";
import { Layout } from "@/components/layout/Layout";
import { usePortfolio } from "@/context/PortfolioContext";
import { SEO } from "@/components/seo/SEO";
import { PressKitModal } from "@/components/press/PressKitModal";
import { ArrowRight, Plus, Minus, Linkedin, Instagram, Twitter, Star, Quote } from "lucide-react";

const ROLES = [
  // Mobile positions pull pills inward and space them along the vertical axis
  // so they never overlap under 640px. Desktop keeps the original composition.
  { label: "Poet", cls: "pill--dark", float: "float-1", pos: "top-2 sm:top-4 left-1/2 translate-x-3 sm:translate-x-5" },
  { label: "Performer", cls: "pill--muted", float: "float-2", pos: "top-[28%] left-2 sm:top-1/3 sm:-left-4 md:left-0" },
  { label: "Cultural Producer", cls: "pill--muted", float: "float-3", pos: "bottom-[28%] right-2 sm:bottom-1/3 sm:-right-4 md:right-0" },
  { label: "Educator", cls: "pill--muted", float: "float-4", pos: "bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2" },
];

const ABOUT_ITEMS = [
  { title: "Poet", body: "A decade of published, commissioned and performed poetry — carrying an African poetic voice into international literary spaces." },
  { title: "Performer", body: "From inaugurations to festival stages across four continents — spoken-word crafted for presence, memory and audience." },
  { title: "Cultural Producer", body: "Co-founder of Abuja International Poetry Festival, General Manager of Abuja Literary Society, and cultural ambassador for global poetry bodies." },
  { title: "Educator", body: "500+ young poets trained through self-funded quarterly classes, school programmes and international masterclasses." },
];

const PROJECTS = [
  {
    title: "There Is a Lunatic in Every Town",
    kind: "Poetry Collection",
    year: "2017",
    img: "/images/bash-kente.jpg",
    tags: [{ l: "Author", c: "" }, { l: "Poet", c: "pill--muted" }],
    bg: "bg-white",
  },
  {
    title: "Pompey Forever",
    kind: "Portsmouth FC Residency",
    year: "2025",
    img: "/images/bash-stage.jpg",
    tags: [{ l: "Poet-in-Residence", c: "pill--muted" }, { l: "Commission", c: "" }],
    bg: "bg-[#F2F2F2]",
  },
  {
    title: "Abuja International Poetry Festival",
    kind: "Cultural Producer",
    year: "2017 → Now",
    img: "/images/bash-portrait.jpg",
    tags: [{ l: "Co-Founder", c: "pill--muted" }, { l: "Producer", c: "" }],
    bg: "bg-white",
  },
];

const OTHER = [
  { to: "/on-stage", label: "On Stage", img: "/images/bash-stage.jpg" },
  { to: "/on-page", label: "On Page", img: "/images/bash-kente.jpg" },
  { to: "/workshops", label: "Workshops", img: "/images/bash-portrait.jpg" },
];

const SOCIALS = [
  { Icon: Linkedin, label: "Linkedin", href: "https://www.linkedin.com/in/bash-amuneni/" },
  { Icon: Instagram, label: "Instagram", href: "https://www.instagram.com/bashamuneni/" },
  { Icon: Twitter, label: "X/Twitter", href: "https://x.com/Bash_Amuneni" },
];

const CAREER = [
  { role: "Poet-in-Residence", org: "Portsmouth Football Club", years: "2025 → Now", side: "left" },
  { role: "General Manager", org: "Abuja Literary Society", years: "2020 → Now", side: "right" },
  { role: "Co-Founder", org: "Abuja Int'l Poetry Festival", years: "2017 → Now", side: "left" },
  { role: "Nigeria Ambassador", org: "World Poetry Slam Org.", years: "2019 → Now", side: "right" },
];

const TESTIMONIALS = [
  {
    quote: "Bash brings a rare authority to the stage — every line lands with intention.",
    name: "Festival Director",
    role: "Poetry Africa, Durban",
  },
  {
    quote: "His workshops changed how our students think about voice and craft. Formidable teacher.",
    name: "Programme Lead",
    role: "Secondary Schools Slam",
  },
  {
    quote: "A cultural producer who understands both the poem and the room it lives in.",
    name: "Institutional Client",
    role: "European Cultural Body",
  },
];

const ARTICLES = [
  { date: "2025", title: "Pompey Forever — Portsmouth FC Poem", href: "/on-page", img: "/images/bash-stage.jpg" },
  { date: "2024", title: "D-Day 80 — Express FM Portsmouth", href: "/on-page", img: "/images/bash-portrait.jpg" },
  { date: "2024", title: "There Is a Lunatic in Every Town — Live", href: "/on-page", img: "/images/bash-kente.jpg" },
];

const PRESS_ITEMS = [
  { category: "UK & Civic", publication: "National Literacy Trust", title: "A Poem for Your Club — Portsmouth FC Poet-in-Residence Programme", url: "https://literacytrust.org.uk/programmes/sport-and-literacy/a-poem-for-your-club/" },
  { category: "UK & Civic", publication: "Portsmouth FC Official", title: "Trophies Take Pride of Place at Portsmouth 100 Service", url: "https://www.portsmouthfc.co.uk/news/2026/march/11/trophies-take-pride-of-place-at-portsmouth100-service/" },
  { category: "UK & Civic", publication: "Portsmouth City Council", title: "Creativity Meets Imagination as Portsmouth BookFest Returns", url: "https://www.portsmouth.gov.uk/creativity-meets-imagination-as-portsmouth-bookfest-returns/" },
  { category: "UK & Civic", publication: "Portsmouth Creates", title: "Portsmouth BookFest Adults Programme — In Our Words 2026", url: "https://portsmouthcreates.co.uk/2026/02/portsmouth-bookfest-adults-programme-in-our-words-2026/" },
  { category: "UK & Civic", publication: "Black History Month UK", title: "Bash Amuneni — Spoken Word Masterclass", url: "https://www.blackhistorymonth.org.uk/article/listings/region/portsmouth/bash-amuneni-spoken-word-masterclass/" },
  { category: "UK & Civic", publication: "Southsea Folk", title: "There Is a Lunatic in Portsmouth", url: "https://southseafolk.uk/there-is-a-lunatic-in-portsmouth/" },
  { category: "UK & Civic", publication: "World of Chatterton", title: "Back of the Net", url: "https://www.worldofchatterton.com/back-of-the-net.html" },
  { category: "UK & Civic", publication: "Portsmouth.co.uk", title: "Portsmouth Voices Take on the Solent at LitFest26", url: "https://www.portsmouth.co.uk/community/portsmouth-voices-take-on-the-solent-at-litfest26-5596742" },
  { category: "International Institutions", publication: "NCDI Poverty Network", title: "Nigerian Artist Turns PEN-Plus into Poetry", url: "https://www.ncdipoverty.org/blog/bash-amuneni-spoken-word" },
  { category: "International Institutions", publication: "World Intellectual Property Organisation", title: "Young Artists in the WIPO National Design Competition — UN House Abuja", url: "https://www.wipo.int/en/web/office-nigeria/w/news/2024/young-artists-in-the-wipo-national-design-competition-showcase-their-artwork-at-the-united-nations-house-abuja" },
  { category: "International Institutions", publication: "WIPO Nigeria", title: "Secondary Schools Poetry Slam 2023", url: "https://www.wipo.int/en/web/office-nigeria/w/news/2023/news_0012" },
  { category: "International Institutions", publication: "TED / TEDx", title: "TEDxGarki — Good Governance vs Inequality and Xenophobia", url: "https://www.ted.com/tedx/events/13932" },
  { category: "Literary & Press", publication: "Konya Shamsrumi Review", title: "Portsmouth Football Club Appoints Bash Amuneni as Poet-in-Residence", url: "https://shamsrumi.org/portsmouth-football-club-appoints-bash-amuneni-as-new-poet-in-residence/" },
  { category: "Literary & Press", publication: "Konya Shamsrumi Review", title: "Poets Talk: 5 Questions with Bash Amuneni", url: "https://shamsrumi.org/poets-talk-5-questions-with-bash-amuneni/" },
  { category: "Literary & Press", publication: "Konya Shamsrumi Poetry", title: "Hero Worship — KSR 31 Days of Poetry", url: "https://shamsrumi.org/heroworship-bashamuneni/" },
  { category: "Literary & Press", publication: "Poetry Africa — University of KwaZulu-Natal", title: "Bash Amuneni — 23rd Poetry Africa Featured Poets", url: "https://poetryafrica.ukzn.ac.za/category/23rd-poetry-africa/poets/" },
  { category: "Literary & Press", publication: "UKZN", title: "Gearing Up for the 28th Poetry Africa Festival", url: "https://ukzn.ac.za/news/gearing-up-for-28th-poetry-africa-festival/" },
  { category: "Literary & Press", publication: "Brittle Paper", title: "LIPFest 2019 — Guest List, Panels & Performances", url: "https://brittlepaper.com/2019/10/lipfest2019-guest-list-panels/" },
  { category: "Literary & Press", publication: "Brittle Paper", title: "Lagos International Poetry Festival 2019 — Recap", url: "https://brittlepaper.com/2019/12/photos-recap-lagos-international-poetry-festival-2019-panels-performances-workshops-more/" },
  { category: "Literary & Press", publication: "YNaija", title: "#Art99 — 99 Most Influential Nigerians in Art", url: "https://ynaija.com/ynaijaart99-peju-alatise-david-uzochukwu-ayobola-kekere-ekun-the-99-most-influential-nigerians-in-art/5/" },
  { category: "Literary & Press", publication: "Vanguard News", title: "Reclaiming Truth at 2025 Aké Festival", url: "https://www.vanguardngr.com/2025/11/reclaiming-truth-at-2025-ake-festival/" },
  { category: "Literary & Press", publication: "Vanguard News", title: "On Bash Amuneni's There Is a Lunatic in Every Town", url: "https://vanguardngr.com/2022/09/on-bash-amunenis-there-is-a-lunatic-in-every-town/" },
  { category: "Literary & Press", publication: "The Newcastle Review", title: "Feature — Bash S. Amuneni", url: "https://www.thenewcastlereview.org/tag/bash-s-amuneni/" },
  { category: "Literary & Press", publication: "New Telegraph", title: "Aesthetic & Thematic Analysis of Amuneni's There Is a Lunatic in Every Town", url: "https://newtelegraphng.com/aesthetic-thematic-analysis-of-amunenis-there-is-a-lunatic-in-every-town/" },
  { category: "Literary & Press", publication: "Daily Trust", title: "I Was Honoured to Perform at Presidential Inauguration — Poet", url: "https://dailytrust.com/i-was-honoured-to-perform-at-presidential-inauguration-poet/" },
  { category: "Literary & Press", publication: "Daily Trust", title: "There Is a Lunatic in Every Town Set to Hit Bookstores", url: "https://dailytrust.com/there-is-a-lunatic-in-every-town-set-to-hit-bookstores/" },
  { category: "Literary & Press", publication: "Daily Trust", title: "AWF Rolls Out Carpet for Amuneni, Ogberi and Onwualu", url: "https://dailytrust.com/awf-rolls-out-carpet-for-amuneni-ogberi-and-onwualu/" },
  { category: "Literary & Press", publication: "The Joe Ushie Poetry Prize", title: "Judging Panel — 2027", url: "https://joeushiepoetryprize.com/2027-judges/" },
  { category: "Literary & Press", publication: "The Arts Muse Fair", title: "Poet Today — Bash Amuneni", url: "https://www.thearts-musefair.com/2020/04/poet-today-bash-amuneni-arts-muse-fair.html" },
  { category: "Literary & Press", publication: "Sevhage Publishers", title: "Benue Book and Arts Festival 2019", url: "https://sevhage.com/2019/08/26/the-benue-book-and-arts-festival-and-a-changing-narrative/" },
  { category: "Literary & Press", publication: "Sevhage Publishers", title: "BBAAF Nottingham Debut 2025", url: "https://sevhage.com/2025/01/15/bbaafnottinghamdebut2025/" },
  { category: "Literary & Press", publication: "Poetry Potion", title: "Poetry Seen — 23rd Poetry Africa", url: "https://www.poetrypotion.com/poetry-seen-23rd-poetry-africa-7-12-october-2019/" },
  { category: "Literary & Press", publication: "Wawa Book Review", title: "Humans, Psychology & Sociology — Circle of Mutual Influence", url: "https://wawabookreview.com/humans-psychology-sociology-circle-of-mutual-influence/" },
  { category: "Literary & Press", publication: "Journal of African Youth Literature", title: "Author Archives — Bash Amuneni", url: "https://jaylit.com/author/bash-amuneni/" },
  { category: "Literary & Press", publication: "The Luvvie", title: "Poetry Africa — Focus on Women Poets", url: "https://theluvvie.com/2019/10/07/poetry-africa-focus-on-women-poets/" },
  { category: "Literary & Press", publication: "Independent Nigeria", title: "Poetry Festival Ends Showcasing Africa's Culture & Products", url: "https://independent.ng/poetry-festival-ends-showcasing-africas-culture-products/" },
  { category: "Literary & Press", publication: "Korean Cultural Centre Nigeria", title: "Creative Workshop Feature", url: "https://ngr.korean-culture.org/en/298/board/247/read/95964" },
  { category: "Published Works", publication: "Amazon UK", title: "There Is a Lunatic in Every Town — Poetry Collection (Kindle)", url: "https://www.amazon.co.uk/There-lunatic-Every-Town-Amuneni-ebook/dp/B07RSG9VV1" },
  { category: "Published Works", publication: "Amazon US", title: "Audiobook — Narrated by Bash Amuneni", url: "https://us.amazon.com/dp/B08LQZ6638" },
  { category: "Published Works", publication: "Amazon UK", title: "Back of the Net — Fantastic Football Poetry", url: "https://www.amazon.co.uk/Back-Net-Fantastic-Football-Poetry/dp/1782707085" },
  { category: "Published Works", publication: "Journal of African Youth Literature", title: "Issue 9", url: "https://jaylit.com/issue-9/" },
  { category: "Published Works", publication: "Attenborough Centre, University of Sussex", title: "Festival of Ideas — African Storytelling Fiesta", url: "https://attenboroughcentre.com/events/5097/festival-of-ideas-african-storytelling-fiesta-a-journey-into-african-knowledges-organised-by-namse-peter-udosen" },
];

export default function Home() {
  const { photographer, loading, error } = usePortfolio();
  const [pressOpen, setPressOpen] = useState(false);
  const [pressExpanded, setPressExpanded] = useState(false);
  const [openIdx, setOpenIdx] = useState(0);
  const pillsRef = useRef<HTMLDivElement | null>(null);
  const [pillsVisible, setPillsVisible] = useState(true);

  useEffect(() => {
    const el = pillsRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      ([entry]) => setPillsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (loading || error || !photographer) {
    return (
      <Layout>
        <SEO title="Bash Amuneni" description="Poet · Performer · Cultural Producer" />
        {error ? (
          <div className="min-h-[60vh] flex items-center justify-center text-sm text-[color:var(--muted-foreground)]">{error}</div>
        ) : (
          <RouteFallback />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <SEO
        title={`${photographer.name} — ${photographer.tagline}`}
        description={photographer.bio}
        image={photographer.portrait}
        type="website"
      />

      {/* 1. HERO */}
      <section className="dot-grid-white">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="font-bold tracking-[-0.03em] leading-[0.95] text-foreground" style={{ fontSize: "clamp(48px, 10vw, 96px)" }}>
              Bash<br />Amuneni
            </h1>

            <p className="mt-6 text-base sm:text-lg text-[color:var(--muted-foreground)] max-w-md">
              I write, perform and produce poetry that moves between stage, page and public commission — carrying an African poetic voice into international spaces.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link to="/commissions" className="arrow-btn">
                Let's connect
                <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
              </Link>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["/images/bash-stage.jpg", "/images/bash-kente.jpg", "/images/bash-portrait.jpg"].map((src, i) => (
                    <img key={i} src={src} alt="" className="w-8 h-8 rounded-full object-cover ring-2 ring-background" />
                  ))}
                </div>
                <div className="text-xs text-[color:var(--muted-foreground)] leading-tight">
                  <div className="flex text-amber-500 gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                  </div>
                  Trusted across four continents
                </div>
              </div>
            </div>
          </div>

          {/* Portrait + floating pills (pills become a simple row under 640px) */}
          <div className="relative flex flex-col items-center max-w-full">
            <div
              ref={pillsRef}
              className={`pills-wrap relative w-full max-w-[280px] sm:max-w-[360px] lg:max-w-[420px] aspect-square ${pillsVisible ? "" : "pills-paused"}`}
            >
              <img
                src="/images/bash-portrait.jpg"
                alt="Bash Amuneni"
                className="w-full h-full max-w-full object-cover rounded-none"
              />
              {ROLES.map((r, i) => (
                <span
                  key={r.label}
                  tabIndex={0}
                  className={`pill ${r.cls} ${r.float} absolute hidden-mobile-pill ${r.pos} shadow-sm outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-foreground/40`}
                  style={{ animationDelay: `${i * 4}s` }}
                >
                  {r.label}
                </span>
              ))}
            </div>

            {/* Mobile: static tag row */}
            <div className="mt-5 flex flex-wrap justify-center gap-2 sm:hidden max-w-full">
              {ROLES.map((r) => (
                <span key={r.label} className={`pill ${r.cls}`}>{r.label}</span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 2. ABOUT ME (light grey) */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="section-label">About Me</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Hello, I'm Bash
            </h2>
            <p className="mt-5 text-base text-[color:var(--muted-foreground)] max-w-md">
              Here you'll find work that spans a decade of poetry across four continents — commissioned, published, performed and taught.
            </p>
            <button
              onClick={() => setPressOpen(true)}
              className="mt-8 text-sm underline underline-offset-4 text-foreground/70 hover:opacity-70"
            >
              Download press kit →
            </button>
          </div>

          <div>
            {ABOUT_ITEMS.map((it, i) => {
              const open = openIdx === i;
              return (
                <div key={it.title} className="border-b border-[color:var(--border)]">
                  <button
                    className="w-full flex items-center gap-4 py-5 text-left"
                    onClick={() => setOpenIdx(open ? -1 : i)}
                  >
                    <span className={`pill ${i === 0 ? "pill--dark" : "pill--muted"} w-8 h-8 justify-center p-0 text-xs font-semibold`}>
                      {i + 1}
                    </span>
                    <span className="flex-1 text-lg font-semibold text-foreground">{it.title}</span>
                    {open ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </button>
                  {open && (
                    <p className="pb-6 pl-12 text-sm text-[color:var(--muted-foreground)] max-w-lg">
                      {it.body}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Pull quote + polaroid strip */}
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pb-16 sm:pb-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-2xl sm:text-3xl font-bold text-foreground leading-tight">
            <Quote className="w-8 h-8 mb-3 opacity-40 -scale-x-100" />
            My mission is to make poetry a living civic art — carried into stages, classrooms and cultural rooms that shape public life.
          </div>
          <div className="flex justify-center lg:justify-end gap-2">
            {["/images/bash-stage.jpg", "/images/bash-kente.jpg", "/images/bash-portrait.jpg", "/images/bash-stage.jpg"].map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="w-20 sm:w-24 h-24 sm:h-28 object-cover bg-white p-1.5 shadow-md"
                style={{ transform: `rotate(${(i - 1.5) * 4}deg)` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. PROJECTS (dark) */}
      <section className="dot-grid-dark">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 text-white">
          <div className="text-center max-w-xl mx-auto">
            <span className="section-label">Projects</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              What I'm Proud of
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/70">
              Selected work — commissioned, published or led — across performance, publication and production.
            </p>
          </div>

          <div className="mt-14 space-y-5">
            {PROJECTS.map((p) => (
              <article key={p.title} className={`${p.bg} rounded-3xl p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-6 text-[#0A0A0A]`}>
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold">{p.title}</h3>
                  <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{p.kind}</p>
                  <p className="text-sm text-[color:var(--muted-foreground)]">{p.year}</p>
                </div>
                <div className="flex justify-center">
                  <div className="dashed-ring w-40 h-40 sm:w-44 sm:h-44">
                    <img src={p.img} alt={p.title} className="w-full h-full rounded-full object-cover" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 sm:justify-end">
                  {p.tags.map((t) => <span key={t.l} className={`pill ${t.c}`}>{t.l}</span>)}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-20 text-center">
            <p className="text-white/80 font-semibold">Other projects</p>
          </div>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {OTHER.map((o) => (
              <Link key={o.to} to={o.to} className="relative block rounded-2xl overflow-hidden aspect-[4/3] group hover:opacity-100">
                <img src={o.img} alt={o.label} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute bottom-4 left-4 text-white font-semibold text-lg">{o.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHERE TO FIND ME */}
      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="section-label">Social Networks</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Where to Find Me
            </h2>
          </div>
          <ul className="divide-y divide-[color:var(--border)]">
            {SOCIALS.map(({ Icon, label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-5 group hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[color:var(--surface)]">
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-base font-medium">{label}</span>
                  </span>
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5. CAREER TIMELINE */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="text-center max-w-xl mx-auto">
            <span className="section-label">Career</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              My Way
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[color:var(--muted-foreground)]">
              The journey to now — the roles, residencies and institutions that have shaped this practice.
            </p>
          </div>

          <div className="relative mt-14 max-w-3xl mx-auto">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-[color:var(--border)] hidden sm:block" />
            <ul className="space-y-6 sm:space-y-8 relative z-0">
              {CAREER.map((c, i) => (
                <li key={i} className={`sm:grid grid-cols-1 sm:grid-cols-2 sm:gap-8 relative ${c.side === "right" ? "sm:pl-8" : ""}`}>
                  <div className={c.side === "right" ? "sm:col-start-2" : ""}>
                    <div className="bg-white rounded-2xl p-4 sm:p-5 flex items-center gap-4 shadow-sm">
                      <div className="w-10 h-10 rounded-full bg-[color:var(--surface)] border border-[color:var(--border)] flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-semibold text-foreground text-sm sm:text-base">{c.role}</div>
                        <div className="text-xs text-[color:var(--muted-foreground)] truncate">{c.org}</div>
                      </div>
                      <div className="text-xs text-[color:var(--muted-foreground)] whitespace-nowrap">{c.years}</div>
                    </div>
                  </div>
                  <span className="absolute left-1/2 -translate-x-1/2 top-6 w-2 h-2 rounded-full bg-foreground hidden sm:block" />
                </li>
              ))}
            </ul>
            <div className="relative z-10 text-center mt-6 py-4 bg-[#F5F5F5]">
              <Link to="/about" className="arrow-btn">
                View Full Career
                <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="text-center max-w-xl mx-auto">
            <span className="section-label">Testimonials</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              People Say
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-[color:var(--surface)] rounded-2xl p-6">
                <div className="flex text-amber-500 gap-0.5">
                  {Array.from({ length: 5 }).map((_, j) => <Star key={j} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="mt-4 text-sm text-foreground leading-relaxed">{t.quote}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[color:var(--border)]" />
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-[color:var(--muted-foreground)]">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6b. WRITTEN ABOUT */}
      <section className="bg-background">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28">
          <div className="text-center max-w-2xl mx-auto">
            <span className="section-label">Press & Media</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              Written About
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[color:var(--muted-foreground)]">
              Features, interviews and mentions across literary, cultural and civic platforms.
            </p>
          </div>

          <blockquote className="mt-12 max-w-3xl mx-auto text-center">
            <p className="text-lg sm:text-xl font-medium text-foreground leading-relaxed">
              "Bash Amuneni is one of Nigeria's foremost performance poets — listed among the 50 most influential poets in Nigeria in 2016, 2017 and 2018, and among the 100 most influential Nigerian writers under 40."
            </p>
            <footer className="mt-4 text-sm text-[color:var(--muted-foreground)]">
              — Konya Shamsrumi Literary Review
            </footer>
          </blockquote>

          <div className="mt-12 border-t border-[color:var(--border)]">
            {(pressExpanded ? PRESS_ITEMS : PRESS_ITEMS.slice(0, 8)).map((item, i) => (
              <a
                key={`${item.publication}-${i}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start sm:items-center justify-between gap-4 py-5 border-b border-[color:var(--border)] hover:bg-[#F5F5F5] transition-colors px-1 -mx-1"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-[color:var(--muted-foreground)] uppercase tracking-wide">
                    {item.category}
                  </div>
                  <div className="mt-1 text-sm sm:text-base font-bold text-foreground">
                    {item.publication}
                  </div>
                  <div className="mt-0.5 text-sm text-[color:var(--muted-foreground)]">
                    {item.title}
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[color:var(--muted-foreground)] flex-shrink-0 transition-transform group-hover:translate-x-1" />
              </a>
            ))}
          </div>

          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setPressExpanded((v) => !v)}
              className="arrow-btn"
            >
              {pressExpanded ? "Show less" : "Show all"}
              <span className="arrow-btn__icon">
                <ArrowRight className={`w-4 h-4 transition-transform ${pressExpanded ? "rotate-180" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 7. WHAT I SHARE */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-20 sm:py-28 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <span className="section-label">Blog</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground">
              What I Share
            </h2>
            <p className="mt-4 text-[color:var(--muted-foreground)] max-w-md">
              Selected recordings, features and public poems — a rolling archive of the work.
            </p>
            <div className="mt-10 text-xl font-bold leading-snug max-w-sm">
              <Quote className="w-7 h-7 mb-3 opacity-40 -scale-x-100" />
              Poetry is memory made visible. Silence given voice.
            </div>
          </div>
          <ul className="space-y-4">
            {ARTICLES.map((a) => (
              <li key={a.title}>
                <Link to={a.href} className="flex items-center gap-4 bg-white rounded-2xl p-4 hover:opacity-100 hover:shadow-sm transition-shadow">
                  <img src={a.img} alt="" className="w-20 h-16 rounded-xl object-cover flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs text-[color:var(--muted-foreground)]">{a.date}</div>
                    <div className="font-semibold text-sm sm:text-base text-foreground truncate">{a.title}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[color:var(--muted-foreground)]" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PressKitModal open={pressOpen} onClose={() => setPressOpen(false)} />
    </Layout>
  );
}
