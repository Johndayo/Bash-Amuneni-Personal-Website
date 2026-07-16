import { Twitter, Instagram } from "lucide-react";

export function SiteFooter() {
  return (
    <footer
      className="w-screen relative left-1/2 -translate-x-1/2 mt-20 sm:mt-32"
      style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-3 sm:items-start">
          {/* Brand */}
          <div>
            <p
              className="font-serif"
              style={{ color: "#FAF8F5", fontSize: "26px", fontWeight: 400, letterSpacing: "-0.01em" }}
            >
              Bash Amuneni
            </p>
            <p className="mt-3 text-sm" style={{ color: "rgba(250,248,245,0.65)" }}>
              © 2025 All rights reserved
            </p>
          </div>

          {/* Contact */}
          <div className="text-sm space-y-2">
            <p
              className="font-sans uppercase mb-3"
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgba(250,248,245,0.55)",
              }}
            >
              Contact
            </p>
            <p>
              <a
                href="mailto:basiruamuneni@gmail.com"
                style={{ color: "#FAF8F5" }}
                className="hover:underline underline-offset-4"
              >
                basiruamuneni@gmail.com
              </a>
            </p>
            <p>
              <a
                href="tel:+447721523500"
                style={{ color: "#FAF8F5" }}
                className="hover:underline underline-offset-4"
              >
                +44 7721 523500
              </a>
            </p>
          </div>

          {/* Social */}
          <div>
            <p
              className="font-sans uppercase mb-3"
              style={{
                fontSize: "11px",
                letterSpacing: "0.18em",
                color: "rgba(250,248,245,0.55)",
              }}
            >
              Elsewhere
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://x.com/Bash_Amuneni"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter)"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] hover:no-underline"
                style={{ border: "1px solid rgba(250,248,245,0.3)", color: "#FAF8F5" }}
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://www.instagram.com/bashamuneni/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-[2px] hover:no-underline"
                style={{ border: "1px solid rgba(250,248,245,0.3)", color: "#FAF8F5" }}
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
