import { useState } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { usePortfolio } from "@/context/PortfolioContext";
import { GallerySkeleton } from "@/components/gallery/GallerySkeleton";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { PressKitModal } from "@/components/press/PressKitModal";
import { Mail, Phone, Twitter, Instagram, Linkedin, ArrowRight } from "lucide-react";

const CONTACTS = [
  { icon: Mail, label: "basiruamuneni@gmail.com", href: "mailto:basiruamuneni@gmail.com", external: false },
  { icon: Phone, label: "+44 7721 523500", href: "tel:+447721523500", external: false },
  { icon: Twitter, label: "@Bash_Amuneni", href: "https://twitter.com/Bash_Amuneni", external: true },
  { icon: Instagram, label: "@bashamuneni", href: "https://instagram.com/bashamuneni", external: true },
  { icon: Linkedin, label: "Bash Amuneni", href: "https://www.linkedin.com/in/bash-amuneni/", external: true },
];

const STATS = [
  { figure: "10+", label: "Years performing & teaching" },
  { figure: "500+", label: "Young poets trained" },
  { figure: "4", label: "Continents" },
  { figure: "2025", label: "Poet-in-Residence, Portsmouth FC" },
];

export default function Home() {
  const { series, photographer, loading, error } = usePortfolio();
  const [pressOpen, setPressOpen] = useState(false);

  if (loading) {
    return (
      <Layout fullPage>
        <SEO title="Loading..." description="Loading site" />
        <div className="h-full flex items-center justify-center">
          <GallerySkeleton />
        </div>
      </Layout>
    );
  }

  if (error || !photographer) {
    return (
      <Layout fullPage>
        <SEO title="Error" description="Error loading site" />
        <div className="flex items-center justify-center h-full px-4 text-center">
          <p className="text-destructive">{error || "Could not load site"}</p>
        </div>
      </Layout>
    );
  }

  // Build 3 series cards for the filmstrip (placeholder imagery until real photos are added)
  const seriesCards: GalleryImage[] = series.map((s, i) => ({
    id: s.slug,
    src: "/placeholder.svg",
    alt: s.title,
    aspectRatio: 1,
    caption: { subject: s.title, profession: s.description },
    metadata: {
      title: s.title,
      year: "",
      description: s.description,
      series: s.slug,
    },
  }));

  return (
    <Layout fullPage>
      <SEO
        title={`${photographer.name} — ${photographer.tagline}`}
        description={photographer.bio}
        image={photographer.portrait}
        type="website"
      />

      {/* 1. FULL-BLEED HERO */}
      <section
        className="relative w-screen left-1/2 -translate-x-1/2 min-h-[90vh] flex items-center overflow-hidden"
        style={{ marginTop: "-1.5rem" }}
      >
        <img
          src="/images/bash-portrait.jpg"
          alt={`Portrait of ${photographer.name}`}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center top" }}
          loading="eager"
        />
        {/* Mobile overlay */}
        <div
          className="absolute inset-0 sm:hidden"
          style={{ background: "rgba(44,24,16,0.75)" }}
        />
        {/* Desktop gradient overlay */}
        <div
          className="absolute inset-0 hidden sm:block"
          style={{
            background:
              "linear-gradient(to right, rgba(44,24,16,0.82) 40%, rgba(44,24,16,0.1) 100%)",
          }}
        />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
          <div className="max-w-2xl text-center sm:text-left" style={{ color: "#FAF8F5" }}>
            <p
              className="text-xs sm:text-sm font-sans"
              style={{
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#FAF8F5",
              }}
            >
              Poet · Performer · Cultural Producer
            </p>
            <h1
              className="mt-5 sm:mt-6 font-serif font-bold leading-[1.05]"
              style={{
                color: "#FAF8F5",
                fontSize: "clamp(2.5rem, 8vw, 4.5rem)",
                letterSpacing: "-0.01em",
              }}
            >
              {photographer.name}
            </h1>
            <p
              className="mt-4 sm:mt-5 italic"
              style={{
                fontFamily: "Georgia, serif",
                color: "#FAF8F5",
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                lineHeight: 1.5,
              }}
            >
              2025 Poet-in-Residence, Portsmouth Football Club
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center sm:justify-start">
              <Button
                asChild
                size="lg"
                style={{ backgroundColor: "#FAF8F5", color: "#2C1810" }}
                className="hover:opacity-90"
              >
                <Link to="/commissions">Booking & Enquiries</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setPressOpen(true)}
                style={{
                  borderColor: "#FAF8F5",
                  color: "#FAF8F5",
                  backgroundColor: "transparent",
                }}
                className="hover:bg-white/10"
              >
                Press Kit
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">

        {/* 2. STATS BAR */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 border-y border-gray-200 py-8 sm:py-10">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-3xl sm:text-4xl font-bold text-foreground">
                {s.figure}
              </div>
              <div className="mt-1 text-xs sm:text-sm text-gray-600">{s.label}</div>
            </div>
          ))}
        </section>

        {/* 3. FEATURED VIDEO */}
        <section className="py-12 sm:py-16">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-6 sm:mb-8">
            In Performance
          </h2>
          <div className="relative w-full aspect-video rounded-sm overflow-hidden shadow-md bg-black">
            <iframe
              className="absolute inset-0 w-full h-full"
              src="https://www.youtube.com/embed/oOAr2zejFxk"
              title="Watch Bash Perform"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <a
            href="https://www.youtube.com/watch?v=oOAr2zejFxk"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-xs sm:text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            Watch on YouTube ↗
          </a>
        </section>
      </div>

      {/* LET'S CONNECT */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12 py-12 sm:py-16 border-t border-gray-200">
        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">
          Let's Connect
        </h2>
        <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-700 max-w-2xl">
          For commissions, performances, workshops, or collaborations — Bash is one message away.
        </p>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
          {CONTACTS.map(({ icon: Icon, label, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-3 px-4 py-3 rounded-sm border border-gray-200 bg-white text-sm sm:text-base text-gray-700 hover:text-foreground hover:border-gray-300 transition-colors"
            >
              <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="mt-8 sm:mt-10">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-foreground text-background hover:bg-foreground/90"
          >
            <Link to="/commissions">
              Start a Conversation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* 4. EXPLORE SECTION — 3-column card grid */}
      <section className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12 pb-16 sm:pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {/* Card 1 — ON STAGE */}
          <Link
            to="/on-stage"
            className="relative h-[380px] group overflow-hidden rounded-sm transition-transform duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "#2C1810" }}
          >
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <span
                className="text-xs font-sans uppercase"
                style={{ letterSpacing: "0.12em", color: "rgba(250,248,245,0.65)" }}
              >
                On Stage
              </span>
              <h3
                className="mt-2 font-serif text-xl sm:text-2xl"
                style={{ color: "#FAF8F5", lineHeight: 1.2 }}
              >
                Performances &amp; Commissions
              </h3>
            </div>
          </Link>

          {/* Card 2 — ON PAGE */}
          <Link
            to="/on-page"
            className="relative h-[380px] group overflow-hidden rounded-sm transition-transform duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "#F2EDE6" }}
          >
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <span
                className="text-xs font-sans uppercase"
                style={{ letterSpacing: "0.12em", color: "#9C8472" }}
              >
                On Page
              </span>
              <h3
                className="mt-2 font-serif text-xl sm:text-2xl"
                style={{ color: "#2C1810", lineHeight: 1.2 }}
              >
                Published Works &amp; Recordings
              </h3>
            </div>
          </Link>

          {/* Card 3 — WORKSHOPS */}
          <Link
            to="/workshops"
            className="relative h-[380px] group overflow-hidden rounded-sm transition-transform duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "#8B5E3C" }}
          >
            <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
              <span
                className="text-xs font-sans uppercase"
                style={{ letterSpacing: "0.12em", color: "rgba(250,248,245,0.65)" }}
              >
                Workshops
              </span>
              <h3
                className="mt-2 font-serif text-xl sm:text-2xl"
                style={{ color: "#FAF8F5", lineHeight: 1.2 }}
              >
                Poetry Education &amp; Facilitation
              </h3>
            </div>
          </Link>
        </div>
      </section>

      <PressKitModal open={pressOpen} onClose={() => setPressOpen(false)} />
    </Layout>
  );
}
