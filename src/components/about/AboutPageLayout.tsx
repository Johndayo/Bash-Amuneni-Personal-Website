import { useState } from 'react';
import { PhotographerProfile } from '@/types/photographer';
import { Mail, Phone, Twitter, Instagram, Linkedin, FileText, ArrowRight } from 'lucide-react';
import { PressKitModal } from '@/components/press/PressKitModal';
import { ImageLightbox } from '@/components/media/ImageLightbox';
import { SmartImage } from '@/components/media/SmartImage';


interface AboutPageLayoutProps {
  photographer: PhotographerProfile;
}

const HIGHLIGHTS = [
  { title: "10+ Years", body: "A decade of writing, teaching and performing across African, European and global stages" },
  { title: "Poet-in-Residence", body: "2025, Portsmouth Football Club, England" },
  { title: "Published Author", body: "There Is a Lunatic in Every Town, Sevhage Publisher, 2017" },
  { title: "500+ Young Poets Trained", body: "Through workshops, performance classes and school programmes" },
  { title: "Literary Leadership", body: "General Manager, Abuja Literary Society · Co-Founder, Abuja International Poetry Festival" },
  { title: "Global Representation", body: "Nigeria's Ambassador to WPSO and African Cup of Slam Poetry" },
  { title: "Creative Consulting", body: "Creative consultant to the WIPO Nigeria Office" },
  { title: "International Performer", body: "Featured across Nigeria, UK, Belgium, South Africa, Ghana, Brazil, Kenya" },
];

const COUNTRIES = [
  { code: "ng", name: "Nigeria" },
  { code: "gb", name: "United Kingdom" },
  { code: "za", name: "South Africa" },
  { code: "gh", name: "Ghana" },
  { code: "be", name: "Belgium" },
  { code: "br", name: "Brazil" },
  { code: "ke", name: "Kenya" },
];

const AFFILIATIONS = [
  "Abuja Literary Society, Nigeria",
  "Abuja International Poetry Festival, Nigeria",
  "Pompey Poetry Party, United Kingdom",
  "World Poetry Slam Organisation, Netherlands",
  "African Cup of Slam Poetry (CASP)",
];

export function AboutPageLayout({ photographer }: AboutPageLayoutProps) {
  const [pressOpen, setPressOpen] = useState(false);
  const [portraitOpen, setPortraitOpen] = useState(false);
  return (

    <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 pb-16">
      {/* Portrait + bio */}
      <section className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        <div className="lg:col-span-2 order-first lg:order-last flex justify-center">
          <div className="dashed-ring w-64 h-64 sm:w-80 sm:h-80 lg:sticky lg:top-8">
            <button
              type="button"
              onClick={() => setPortraitOpen(true)}
              aria-label={`View portrait of ${photographer.name} full screen`}
              className="block w-full h-full rounded-full overflow-hidden cursor-zoom-in"
            >
              <SmartImage
                src={photographer.portrait}
                alt={`Portrait of ${photographer.name}`}
                rounded="rounded-full"
                wrapperClassName="w-full h-full"
                className="w-full h-full rounded-full object-cover transition-transform duration-500 hover:scale-105"
                fallbackLabel="Portrait unavailable"
              />
            </button>
          </div>
        </div>

        <div className="lg:col-span-3 space-y-10">
          <div>
            <p className="text-base text-[color:var(--muted-foreground)]">{photographer.tagline}</p>
            {photographer.subTagline && (
              <p className="mt-1 text-sm text-[color:var(--muted-foreground)]/80 italic">
                {photographer.subTagline}
              </p>
            )}
            <button
              onClick={() => setPressOpen(true)}
              className="mt-6 arrow-btn"
            >
              <FileText className="w-4 h-4 ml-2" />
              Press Kit
              <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
            </button>
          </div>

          <div>
            <span className="section-label">Biography</span>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-foreground/80">
              {photographer.bio}
            </p>
          </div>

          {photographer.statement && (
            <div>
              <span className="section-label">Artist Statement</span>
              <p className="mt-5 text-base leading-relaxed text-foreground/80 italic">
                {photographer.statement}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Highlights */}
      <section className="mt-20">
        <span className="section-label">Career</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Career Highlights</h2>
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HIGHLIGHTS.map((h, i) => (
            <div key={h.title} className="bg-[color:var(--surface)] rounded-2xl p-6">
              <div className="flex items-center gap-3">
                <span className={`pill ${i === 0 ? "pill--dark" : "pill--muted"} w-8 h-8 justify-center p-0 text-xs font-semibold`}>
                  {i + 1}
                </span>
                <h3 className="text-lg font-semibold">{h.title}</h3>
              </div>
              <p className="mt-3 text-sm text-[color:var(--muted-foreground)]">{h.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* International presence */}
      <section className="mt-20">
        <span className="section-label">Presence</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">A Voice Across Borders</h2>
        <p className="mt-4 text-base text-[color:var(--muted-foreground)] max-w-3xl">
          Bash Amuneni's poetry has crossed borders, stages, institutions and communities — carrying
          African poetic imagination into global conversations on memory, culture and human experience.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {COUNTRIES.map((c) => (
            <span key={c.code} className="pill">
              <img
                src={`https://flagcdn.com/w40/${c.code}.png`}
                alt=""
                className="w-5 h-3.5 object-cover rounded-sm"
              />
              {c.name}
            </span>
          ))}
        </div>
      </section>

      {/* Affiliations */}
      <section className="mt-20">
        <span className="section-label">Affiliations</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Where I Serve</h2>
        <ul className="mt-8 flex flex-wrap gap-3">
          {AFFILIATIONS.map((a, i) => (
            <li key={a}>
              <span className={`pill ${["", "pill--muted", "", "pill--muted", ""][i % 5]}`}>{a}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Connect */}
      <section className="mt-20">
        <span className="section-label">Connect</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Get in Touch</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${photographer.contact.email}`} className="pill"><Mail className="w-4 h-4" />Email</a>
          <a href={`tel:${photographer.contact.phone}`} className="pill"><Phone className="w-4 h-4" />Call</a>
          {photographer.contact.twitter && (
            <a href={photographer.contact.twitter} target="_blank" rel="noopener noreferrer" className="pill"><Twitter className="w-4 h-4" />X / Twitter</a>
          )}
          {photographer.contact.instagram && (
            <a href={photographer.contact.instagram} target="_blank" rel="noopener noreferrer" className="pill"><Instagram className="w-4 h-4" />Instagram</a>
          )}
          {photographer.contact.linkedin && (
            <a href={photographer.contact.linkedin} target="_blank" rel="noopener noreferrer" className="pill"><Linkedin className="w-4 h-4" />LinkedIn</a>
          )}
        </div>
      </section>

      <PressKitModal open={pressOpen} onClose={() => setPressOpen(false)} />
      <ImageLightbox
        items={[{ src: photographer.portrait, alt: `Portrait of ${photographer.name}`, caption: photographer.tagline }]}
        index={portraitOpen ? 0 : null}
        onClose={() => setPortraitOpen(false)}
        onIndexChange={() => {}}
      />

    </div>
  );
}
