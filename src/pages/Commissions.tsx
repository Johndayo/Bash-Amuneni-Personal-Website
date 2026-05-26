import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/seo/SEO";
import { Button } from "@/components/ui/button";
import { Mail, Phone, Twitter, Instagram, Linkedin, Download, ArrowRight } from "lucide-react";

// TODO: replace with the live Google Form URL when available
const GOOGLE_FORM_URL = "https://forms.google.com/your-form-id";
const PROFILE_PDF_URL = "/profile.pdf";

const SERVICES: { title: string; body: string }[] = [
  {
    title: "Poetry Performances",
    body: "For festivals, conferences, ceremonies, launches, commemorations and cultural events",
  },
  {
    title: "Commissioned Poetry",
    body: "Custom poems for institutions, brands, campaigns, public events, memorials and special occasions",
  },
  {
    title: "Creative Writing Workshops",
    body: "Facilitation for schools, universities, literary groups, youth organisations and creative communities",
  },
  {
    title: "Performance Poetry Coaching",
    body: "Training in voice, delivery, stage presence, memorisation, rhythm, emotional control and audience connection",
  },
  {
    title: "Poetry Slam Preparation",
    body: "Coaching for students, young poets and emerging spoken word artists preparing for competitions and public performances",
  },
  {
    title: "Literary Consulting",
    body: "Support for literary programming, poetry events, festivals, curriculum development and creative projects",
  },
  {
    title: "Audiobook & Voice Narration",
    body: "Narration services for literary, educational and creative audio projects",
  },
];

const INSTITUTIONS: string[] = [
  "Portsmouth Football Club",
  "WIPO",
  "USAID",
  "European Union",
  "African Development Bank",
  "University of Sussex",
  "TEDx",
  "Ake Book & Arts Festival",
  "Poetry Africa International Festival",
];

const heading =
  "font-serif text-2xl sm:text-3xl lg:text-[2rem] leading-tight font-bold text-foreground";

export default function Commissions() {
  return (
    <Layout fullPage>
      <SEO
        title="Available for — Bash Amuneni"
        description="Bash Amuneni is available for artistic, educational, cultural and institutional engagements."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 1. HEADER */}
        <section className="py-10 sm:py-16">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
            Commissions & Engagements
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg text-gray-600 max-w-2xl">
            Bash Amuneni accepts commissions, performances and residencies from cultural
            institutions, festivals, universities and civic bodies.
          </p>
        </section>

        {/* 2. SERVICES GRID */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {SERVICES.map((s) => (
              <article
                key={s.title}
                className="border border-gray-200 rounded-sm p-5 sm:p-6 bg-white hover:shadow-sm transition-shadow"
              >
                <h3 className="font-serif text-base sm:text-lg font-bold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-700">{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 3. INSTITUTIONS */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Institutions & Partners</h2>
          <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4">
            {INSTITUTIONS.map((name) => (
              <div
                key={name}
                className="aspect-[16/9] rounded-md bg-gray-100 border border-gray-200 flex items-center justify-center p-4 text-center"
              >
                <span className="text-xs sm:text-sm font-medium text-gray-600 leading-snug">
                  {name}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* 4. BOOKING ENQUIRY */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Make an Enquiry</h2>
          <p className="mt-4 text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700 max-w-2xl">
            For performances, commissioned poetry, workshops, festival appearances, literary
            consulting and collaborations.
          </p>
          <Button
            asChild
            size="lg"
            className="mt-6 bg-foreground text-background hover:bg-foreground/90 px-8 py-6 text-base sm:text-lg"
          >
            <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer">
              Start a Conversation <ArrowRight className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </section>

        {/* 5. DIRECT CONTACT */}
        <section className="py-12 sm:py-16 border-t border-gray-200">
          <h2 className={heading}>Direct Contact</h2>
          <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-4">
            <a
              href="mailto:basiruamuneni@gmail.com"
              className="flex items-center gap-3 text-sm sm:text-base text-gray-700 hover:text-foreground transition-colors"
            >
              <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              basiruamuneni@gmail.com
            </a>
            <a
              href="tel:+447721523500"
              className="flex items-center gap-3 text-sm sm:text-base text-gray-700 hover:text-foreground transition-colors"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
              +44 7721 523500
            </a>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://x.com/Bash_Amuneni"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-foreground transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/bashamuneni/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-foreground transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bash-amuneni/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-foreground transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 6. PRESS KIT DOWNLOAD */}
          <div className="mt-8 sm:mt-10">
            <Button asChild variant="outline" size="default">
              <a href={PROFILE_PDF_URL} target="_blank" rel="noopener noreferrer">
                <Download className="mr-2 h-4 w-4" />
                Download Profile (PDF)
              </a>
            </Button>
          </div>
        </section>
      </div>
    </Layout>
  );
}
