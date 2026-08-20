import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/layout/PageHeader";
import { SEO } from "@/components/seo/SEO";
import { Mail, Phone, Twitter, Instagram, Linkedin, Download, ArrowRight } from "lucide-react";

const WHATSAPP_NUMBER = "+447721523500";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace(/\+/g, "")}`;
const PROFILE_PDF_URL = "/profile.pdf";

const SERVICES = [
  { title: "Poetry Performances", body: "For festivals, conferences, ceremonies, launches, commemorations and cultural events" },
  { title: "Commissioned Poetry", body: "Custom poems for institutions, brands, campaigns, public events, memorials and special occasions" },
  { title: "Creative Writing Workshops", body: "Facilitation for schools, universities, literary groups, youth organisations and creative communities" },
  { title: "Performance Coaching", body: "Training in voice, delivery, stage presence, memorisation, rhythm, emotional control and audience connection" },
  { title: "Poetry Slam Preparation", body: "Coaching for students, young poets and emerging spoken word artists preparing for competitions" },
  { title: "Literary Consulting", body: "Support for literary programming, poetry events, festivals, curriculum development and creative projects" },
  { title: "Audiobook Narration", body: "Narration services for literary, educational and creative audio projects" },
];

const INSTITUTIONS = [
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

export default function Commissions() {
  return (
    <Layout>
      <SEO
        title="Commissions & Engagements — Bash Amuneni"
        description="Bash Amuneni accepts commissions, performances and residencies from cultural institutions."
        type="website"
      />

      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <PageHeader
          label="Commissions"
          title="Commissions & Engagements"
          intro="Bash Amuneni accepts commissions, performances and residencies from cultural institutions, festivals, universities and civic bodies."
        />
      </div>

      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 mt-6">
        <figure className="overflow-hidden rounded-2xl">
          <img
            src="/__l5e/assets-v1/437292f2-6ec7-4e5d-b085-eb40eeb7b01a/Bash_Pic_2.jpeg"
            alt="Bash Amuneni seated beside a shelf of African literature, holding a copy of Dream Count by Chimamanda Ngozi Adichie"
            className="w-full h-[300px] sm:h-[460px] object-cover object-top"
            loading="lazy"
          />
        </figure>
      </section>


      {/* Services */}
      <section className="dot-grid-light">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <span className="section-label">Services</span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">What I Offer</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES.map((s, i) => (
              <article key={s.title} className="bg-white rounded-2xl p-6">
                <span className={`pill ${i === 0 ? "pill--dark" : "pill--muted"} w-8 h-8 justify-center p-0 text-xs font-semibold`}>
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-[color:var(--muted-foreground)]">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Institutions */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">Partners</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Institutions & Partners</h2>
        <div className="mt-10 flex flex-wrap gap-3">
          {INSTITUTIONS.map((name, i) => (
            <span key={name} className={`pill ${["", "pill--muted", "", "pill--muted"][i % 4]}`}>
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Enquiry */}
      <section className="dot-grid-dark">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24 text-white">
          <span className="section-label">Enquiry</span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight text-white">Make an Enquiry</h2>
          <p className="mt-4 text-white/70 max-w-2xl">
            For performances, commissioned poetry, workshops, festival appearances, literary consulting and collaborations.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.preventDefault();
              const win = window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
              if (!win) window.top!.location.href = WHATSAPP_URL;
            }}
            className="mt-8 arrow-btn arrow-btn--light inline-flex"
          >
            Start a Conversation
            <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
          </a>

        </div>
      </section>

      {/* Direct contact */}
      <section className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <span className="section-label">Direct</span>
        <h2 className="mt-5 text-3xl sm:text-4xl font-bold tracking-tight">Direct Contact</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="mailto:basiruamuneni@gmail.com" className="pill"><Mail className="w-4 h-4" /> basiruamuneni@gmail.com</a>
          <a href="tel:+447721523500" className="pill"><Phone className="w-4 h-4" /> +44 7721 523500</a>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <a href="https://x.com/Bash_Amuneni" target="_blank" rel="noopener noreferrer" className="pill"><Twitter className="w-4 h-4" /> X / Twitter</a>
          <a href="https://www.instagram.com/bashamuneni/" target="_blank" rel="noopener noreferrer" className="pill"><Instagram className="w-4 h-4" /> Instagram</a>
          <a href="https://www.linkedin.com/in/bash-amuneni/" target="_blank" rel="noopener noreferrer" className="pill"><Linkedin className="w-4 h-4" /> LinkedIn</a>
        </div>

        <div className="mt-10">
          <a href={PROFILE_PDF_URL} target="_blank" rel="noopener noreferrer" className="arrow-btn inline-flex">
            <Download className="w-4 h-4 ml-2" />
            Download Profile
            <span className="arrow-btn__icon"><ArrowRight className="w-4 h-4" /></span>
          </a>
        </div>
      </section>
    </Layout>
  );
}
