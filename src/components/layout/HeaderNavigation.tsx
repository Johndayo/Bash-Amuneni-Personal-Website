import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/on-stage", label: "On Stage" },
  { to: "/on-page", label: "On Page" },
  { to: "/workshops", label: "Workshops" },
  { to: "/commissions", label: "Commissions" },
  { to: "/about", label: "About" },
];

export function HeaderNavigation() {
  const { photographer } = usePortfolio();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  if (!photographer) return null;

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const handleNavClick = () => setIsMenuOpen(false);
  const hidePrefixPaths = ["/about", "/on-stage", "/on-page", "/workshops", "/commissions"];
  const isHome = location.pathname === "/" || hidePrefixPaths.some((p) => location.pathname.startsWith(p));

  return (
    <div className="relative w-full">
      <div className="flex items-end justify-between mb-2">
        <div className="flex justify-between md:justify-start w-full md:w-fit md:flex-col gap-4">
          <Link to="/" className="flex-shrink-0">
            <h1 className="font-sans text-2xl sm:text-[2.1rem] lg:text-[2.4rem] leading-tight font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity">
              {photographer.name}
            </h1>
          </Link>

          {/* Mobile hamburger */}
          <div className="sm:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 -m-2 hover:opacity-70 transition-opacity"
                  aria-label="Open navigation menu"
                  aria-expanded={isMenuOpen}
                >
                  <Menu className="h-6 w-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[280px]">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                </SheetHeader>
                <nav className="mt-8">
                  <ul className="flex flex-col gap-6">
                    {NAV_LINKS.map((link) => (
                      <li key={link.to}>
                        <Link
                          to={link.to}
                          onClick={handleNavClick}
                          className={`text-lg transition-all duration-200 ${
                            isActive(link.to)
                              ? "font-semibold text-foreground"
                              : "font-normal text-muted-foreground hover:text-gray-700"
                          }`}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    <li className="mt-8 pt-6 border-t">
                      <div className="flex flex-col gap-3 text-sm text-muted-foreground">
                        <a
                          href={`mailto:${photographer.contact.email}`}
                          className="hover:text-foreground transition-colors"
                        >
                          {isHome ? "" : "e: "}{photographer.contact.email}
                        </a>
                        <a
                          href={`tel:${photographer.contact.phone}`}
                          className="hover:text-foreground transition-colors"
                        >
                          {isHome ? "" : "m: "}{photographer.contact.phone}
                        </a>
                      </div>
                    </li>
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>

          {/* Desktop nav */}
          <nav className="hidden sm:block">
            <ul className="flex flex-row flex-wrap gap-4 sm:gap-5 lg:gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`text-sm sm:text-base lg:text-[1.0625rem] leading-[1.375rem] transition-all duration-200 ${
                      isActive(link.to)
                        ? "font-semibold text-foreground"
                        : "font-normal text-muted-foreground hover:text-gray-700"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contact - desktop */}
        <div className="hidden md:flex flex-col items-end gap-1 text-sm lg:text-[0.9375rem] text-muted-foreground">
          <a href={`mailto:${photographer.contact.email}`} className="hover:text-foreground transition-colors py-1">
            {isHome ? "" : "e: "}{photographer.contact.email}
          </a>
          <a href={`tel:${photographer.contact.phone}`} className="hover:text-foreground transition-colors py-1">
            {isHome ? "" : "m: "}{photographer.contact.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
