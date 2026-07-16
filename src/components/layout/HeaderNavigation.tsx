import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/on-stage", label: "On Stage" },
  { to: "/on-page", label: "On Page" },
  { to: "/workshops", label: "Workshops" },
  { to: "/commissions", label: "Commissions" },
  { to: "/about", label: "About" },
];

function BlockLogo() {
  return (
    <Link
      to="/"
      aria-label="Bash Amuneni — home"
      className="inline-flex items-center justify-center hover:no-underline"
      style={{
        backgroundColor: "#D0021B",
        padding: "10px 14px",
        lineHeight: 1,
      }}
    >
      <span
        className="font-sans"
        style={{
          color: "#FFFFFF",
          fontWeight: 900,
          fontStretch: "condensed",
          fontSize: "18px",
          letterSpacing: "0.02em",
          textTransform: "uppercase",
          textAlign: "center",
          display: "inline-block",
        }}
      >
        <span style={{ display: "block" }}>BASH</span>
        <span style={{ display: "block" }}>AMUNENI</span>
      </span>
    </Link>
  );
}

export function HeaderNavigation() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const handleNavClick = () => setIsMenuOpen(false);

  return (
    <header
      className="w-screen relative left-1/2 -translate-x-1/2"
      style={{ backgroundColor: "#111111" }}
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-6 h-[72px]">
        <BlockLogo />

        {/* Desktop nav */}
        <nav className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link ${isActive(link.to) ? "is-active" : ""}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                to="/commissions"
                className="inline-flex items-center px-4 py-2 text-[13px] uppercase tracking-[0.14em] hover:no-underline"
                style={{
                  border: "1px solid rgba(255,255,255,0.4)",
                  color: "#FFFFFF",
                }}
              >
                Booking & Enquiries
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile hamburger */}
        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <button
                className="p-2 -m-2"
                aria-label="Open navigation menu"
                aria-expanded={isMenuOpen}
                style={{ color: "#FFFFFF" }}
              >
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[280px] p-0 border-0"
              style={{ backgroundColor: "#111111", color: "#FFFFFF" }}
            >
              <div className="flex items-center justify-between p-4">
                <BlockLogo />
                <button
                  onClick={() => setIsMenuOpen(false)}
                  aria-label="Close menu"
                  style={{ color: "#FFFFFF" }}
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="px-6 pt-4">
                <ul className="flex flex-col gap-5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={handleNavClick}
                        className={`nav-link ${isActive(link.to) ? "is-active" : ""}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  <li className="pt-4">
                    <Link
                      to="/commissions"
                      onClick={handleNavClick}
                      className="inline-flex items-center px-4 py-2 text-[13px] uppercase tracking-[0.14em] hover:no-underline"
                      style={{
                        border: "1px solid rgba(255,255,255,0.4)",
                        color: "#FFFFFF",
                      }}
                    >
                      Booking & Enquiries
                    </Link>
                  </li>
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
