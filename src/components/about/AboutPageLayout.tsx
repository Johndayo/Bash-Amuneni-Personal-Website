import { useState } from 'react';
import { PhotographerProfile } from '@/types/photographer';
import { Mail, Phone, Twitter, Instagram, Linkedin, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PressKitModal } from '@/components/press/PressKitModal';

interface AboutPageLayoutProps {
  photographer: PhotographerProfile;
}

const HIGHLIGHTS: { title: string; body: string }[] = [
  { title: "10+ Years", body: "Writing, teaching, and performing poetry across local and international platforms" },
  { title: "Poet-in-Residence", body: "2025, Portsmouth Football Club, England" },
  { title: "Published Author", body: "\"There Is a Lunatic in Every Town\", Sevhage Publisher, 2017" },
  { title: "500+ Young Poets Trained", body: "Through workshops, performance classes and school programmes" },
  { title: "Literary Leadership", body: "General Manager, Abuja Literary Society · Co-Founder, Abuja International Poetry Festival" },
  { title: "Global Poetry Representation", body: "Nigeria's Ambassador to WPSO and African Cup of Slam Poetry" },
  { title: "Creative Consulting", body: "Freelance creative consultant to WIPO Nigeria Office" },
  { title: "International Performer", body: "Featured across Nigeria, UK, Belgium, South Africa, Ghana, Brazil, Kenya" },
];

const COUNTRIES: { code: string; name: string }[] = [
  { code: "ng", name: "Nigeria" },
  { code: "gb", name: "United Kingdom" },
  { code: "za", name: "South Africa" },
  { code: "gh", name: "Ghana" },
  { code: "be", name: "Belgium" },
  { code: "br", name: "Brazil" },
  { code: "ke", name: "Kenya" },
];

const AFFILIATIONS: string[] = [
  "Abuja Literary Society, Nigeria",
  "Abuja International Poetry Festival, Nigeria",
  "Pompey Poetry Party, United Kingdom",
  "World Poetry Slam Organisation, Netherlands",
  "African Cup of Slam Poetry (CASP)",
];

const sectionHeading =
  "text-xl sm:text-2xl lg:text-[1.875rem] leading-tight font-serif font-bold text-foreground mb-4 sm:mb-6";

export function AboutPageLayout({ photographer }: AboutPageLayoutProps) {
  const [pressOpen, setPressOpen] = useState(false);
  return (
    <div className="py-8 sm:py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 lg:px-12">
        {/* 1. PORTRAIT + BIO */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12">
          <div className="lg:col-span-3 space-y-10 sm:space-y-12">
            <section>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight font-serif font-bold text-foreground mb-2">
                {photographer.name}
              </h1>
              <p className="text-base sm:text-lg text-gray-600">{photographer.tagline}</p>
              {photographer.subTagline && (
                <p className="mt-1 text-sm sm:text-base text-gray-500 italic">
                  {photographer.subTagline}, England
                </p>
              )}
              <Button
                variant="outline"
                className="mt-5"
                onClick={() => setPressOpen(true)}
              >
                <FileText className="mr-2 h-4 w-4" />
                Press Kit
              </Button>
            </section>

            <section>
              <h2 className={sectionHeading}>Biography</h2>
              <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700">
                {photographer.bio}
              </p>
            </section>
          </div>

          <div className="lg:col-span-2 order-first lg:order-last">
            <div className="lg:sticky lg:top-6">
              <img
                src={photographer.portrait}
                alt={`Portrait of ${photographer.name}`}
                className="w-full h-auto rounded-sm shadow-sm object-cover aspect-[4/5]"
                loading="eager"
              />
            </div>
          </div>
        </div>

        {/* 2. ARTIST STATEMENT */}
        {photographer.statement && (
          <section className="mt-16 sm:mt-20 max-w-3xl">
            <h2 className={sectionHeading}>Artist Statement</h2>
            <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700 italic">
              {photographer.statement}
            </p>
          </section>
        )}

        {/* 2b. SECONDARY PORTRAITS */}
        <section className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <figure>
            <img
              src="/images/bash-stage.jpg"
              alt="Bash Amuneni performing live on stage"
              loading="lazy"
              className="w-full h-auto aspect-[4/3] object-cover rounded-sm shadow-sm"
            />
            <figcaption className="mt-2 text-xs sm:text-sm text-gray-500 italic">
              On stage — performance poetry
            </figcaption>
          </figure>
          <figure>
            <img
              src="/images/bash-kente.jpg"
              alt="Bash Amuneni in traditional kente cloth"
              loading="lazy"
              className="w-full h-auto aspect-[4/3] object-cover rounded-sm shadow-sm"
            />
            <figcaption className="mt-2 text-xs sm:text-sm text-gray-500 italic">
              Cultural portrait — kente
            </figcaption>
          </figure>
        </section>

        {/* 3. CAREER HIGHLIGHTS */}
        <section className="mt-16 sm:mt-20">
          <h2 className={sectionHeading}>Career Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {HIGHLIGHTS.map((h) => (
              <div
                key={h.title}
                className="border border-gray-200 rounded-sm p-5 sm:p-6 bg-white hover:shadow-sm transition-shadow"
              >
                <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-2">
                  {h.title}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-gray-700">{h.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. INTERNATIONAL PRESENCE */}
        <section className="mt-16 sm:mt-20">
          <h2 className={sectionHeading}>International Presence</h2>
          <h3 className="text-base sm:text-lg font-semibold text-foreground mb-3">
            A Voice Across Borders
          </h3>
          <p className="text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed text-gray-700 max-w-3xl">
            Bash Amuneni's poetry has crossed borders, stages, institutions and communities. His
            international presence reflects a body of work that is both deeply rooted and widely
            resonant — carrying African poetic imagination into global conversations on memory,
            culture, identity, education and human experience.
          </p>
          <div className="mt-6 sm:mt-8 grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4 sm:gap-6">
            {COUNTRIES.map((c) => (
              <div key={c.name} className="flex flex-col items-center text-center gap-2">
                <img
                  src={`https://flagcdn.com/w80/${c.code}.png`}
                  srcSet={`https://flagcdn.com/w160/${c.code}.png 2x`}
                  width={48}
                  height={36}
                  alt={`${c.name} flag`}
                  loading="lazy"
                  className="w-12 h-9 sm:w-14 sm:h-10 object-cover rounded-sm shadow-sm"
                />
                <span className="text-xs sm:text-sm text-gray-700">{c.name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 5. AFFILIATIONS */}
        <section className="mt-16 sm:mt-20">
          <h2 className={sectionHeading}>Affiliations</h2>
          <ul className="flex flex-wrap gap-2 sm:gap-3">
            {AFFILIATIONS.map((a) => (
              <li
                key={a}
                className="px-4 py-2 border border-gray-200 rounded-full text-xs sm:text-sm text-gray-700 bg-white"
              >
                {a}
              </li>
            ))}
          </ul>
        </section>

        {/* 6. CONNECT */}
        <section className="mt-16 sm:mt-20 mb-4">
          <h2 className={sectionHeading}>Connect</h2>
          <div className="flex flex-wrap gap-3 sm:gap-4">
            <a
              href={`mailto:${photographer.contact.email}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Mail className="w-4 h-4" /> Email
            </a>
            <a
              href={`tel:${photographer.contact.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Phone className="w-4 h-4" /> Call
            </a>
            {photographer.contact.twitter && (
              <a
                href={photographer.contact.twitter}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Twitter className="w-4 h-4" /> Twitter / X
              </a>
            )}
            {photographer.contact.instagram && (
              <a
                href={photographer.contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            )}
            {photographer.contact.linkedin && (
              <a
                href={photographer.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-sm text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            )}
          </div>
        </section>
      </div>
      <PressKitModal open={pressOpen} onClose={() => setPressOpen(false)} />
    </div>
  );
}
