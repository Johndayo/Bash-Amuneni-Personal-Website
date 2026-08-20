import { Link } from "react-router-dom";
import { Linkedin, Instagram, Twitter, ArrowRight } from "lucide-react";

const ROLES = ["Poet", "Performer", "Cultural Producer", "Educator"];

export function SiteFooter() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const phone = data.get("phone");
    const message = data.get("message");
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`
    );
    window.location.href = `mailto:basiruamuneni@gmail.com?subject=${encodeURIComponent(
      "Enquiry from bashamuneni.com"
    )}&body=${body}`;
  };

  return (
    <footer className="dot-grid-dark text-white mt-16 sm:mt-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left */}
        <div className="flex flex-col justify-between gap-10">
          <div>
            <span className="section-label">Contact Me</span>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Ways to Connect
            </h2>
          </div>

          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/bash-portrait.jpg"
                alt="Bash Amuneni"
                className="w-11 h-11 rounded-full object-cover ring-1 ring-white/20"
              />
              <span className="text-white font-semibold">Bash Amuneni</span>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {ROLES.map((r, i) => (
                <span
                  key={r}
                  className={`pill ${
                    ["", "pill--muted", "", "pill--muted"][i]
                  }`}
                >
                  {r}
                </span>
              ))}
            </div>
            <p className="mt-6 text-xs text-white/50">
              © 2025 Bash Amuneni. All rights reserved.
              <span className="mx-3 opacity-40">·</span>
              <Link to="/press-kit" className="hover:opacity-80">Press Kit</Link>
            </p>
          </div>
        </div>

        {/* Right */}
        <div>
          <a
            href="mailto:basiruamuneni@gmail.com"
            className="text-white text-base font-medium hover:opacity-80"
          >
            basiruamuneni@gmail.com
          </a>
          <div className="mt-4 flex items-center gap-3">
            {[
              { href: "https://www.linkedin.com/in/bash-amuneni/", Icon: Linkedin, label: "LinkedIn" },
              { href: "https://www.instagram.com/bashamuneni/", Icon: Instagram, label: "Instagram" },
              { href: "https://x.com/Bash_Amuneni", Icon: Twitter, label: "X" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white"
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
