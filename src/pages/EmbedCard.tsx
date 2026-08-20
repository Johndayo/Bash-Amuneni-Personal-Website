import { Mail, Twitter, Instagram, ExternalLink } from "lucide-react";

const PORTRAIT = "/__l5e/assets-v1/58b97d42-e25b-4910-920e-0f856f35c06a/B15.webp";
const SITE_URL = typeof window !== "undefined" ? window.location.origin : "";

const STATS = [
  { figure: "10+", label: "Years" },
  { figure: "500+", label: "Poets trained" },
  { figure: "4", label: "Continents" },
];

export default function EmbedCard() {
  return (
    <div className="min-h-screen w-full bg-background p-3 sm:p-4 flex items-start justify-center">
      <article className="w-full max-w-[640px] bg-white border border-gray-200 rounded-md shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row">
          {/* Portrait */}
          <div className="sm:w-[200px] sm:flex-shrink-0">
            <img
              src={PORTRAIT}
              alt="Bash Amuneni"
              className="w-full h-48 sm:h-full object-cover"
              loading="eager"
            />
          </div>

          {/* Content */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col">
            <h1 className="font-serif text-xl sm:text-2xl font-bold text-foreground leading-tight">
              Bash Amuneni
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-gray-600">
              Poet · Performer · Cultural Producer
            </p>
            <p className="mt-1 text-[11px] sm:text-xs text-gray-500 italic">
              2025 Poet-in-Residence, Portsmouth Football Club
            </p>

            {/* Stats */}
            <div className="mt-4 grid grid-cols-3 gap-2 border-y border-gray-200 py-3">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div className="font-serif text-base sm:text-lg font-bold text-foreground leading-none">
                    {s.figure}
                  </div>
                  <div className="mt-1 text-[10px] sm:text-xs text-gray-500 leading-tight">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Links */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <a
                href={SITE_URL || "https://bashamuneni.com"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-foreground text-background rounded-sm text-xs font-medium hover:opacity-90 transition-opacity"
              >
                Visit Site <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="mailto:basiruamuneni@gmail.com"
                aria-label="Email"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://twitter.com/Bash_Amuneni"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://instagram.com/bashamuneni"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
