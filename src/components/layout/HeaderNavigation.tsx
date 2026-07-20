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

export function HeaderNavigation() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="w-full bg-background">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12 flex items-center justify-between h-16 sm:h-20">
        <Link to="/" aria-label="Bash Amuneni — Home" className="hover:opacity-100">
          <span className="text-[20px] sm:text-[22px] font-bold tracking-tight text-foreground">
            Bash
          </span>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link ${isActive(link.to) ? "is-active" : ""}`}
                >
                  {link.label}
                  <span aria-hidden className="text-[10px] opacity-60">↓</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:hidden">
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <button className="p-2 -m-2 text-foreground" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] p-0 bg-background border-0">
              <div className="flex items-center justify-between p-5">
                <span className="text-[22px] font-bold">Bash</span>
                <button onClick={() => setIsMenuOpen(false)} aria-label="Close">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="px-6 pt-2">
                <ul className="flex flex-col gap-5">
                  {NAV_LINKS.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        onClick={() => setIsMenuOpen(false)}
                        className={`nav-link text-base ${isActive(link.to) ? "is-active" : ""}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
