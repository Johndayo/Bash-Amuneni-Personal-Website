import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

const NAV = [
  { label: "Biography", href: "/biography" },
  { label: "Works", href: "/works" },
  { label: "Awards and Honors", href: "/awards" },
  { label: "Press & Media", href: "/press" },
];

export function HeaderNavigation() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="w-full"
      style={{ backgroundColor: "#1F1F1F" }}
    >
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 flex items-center justify-between" style={{ minHeight: 90 }}>
        {/* Red block logo */}
        <Link to="/biography" className="logo-block" aria-label="Bash Amuneni — home">
          <span>Bash</span>
          <span>Amuneni</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {NAV.map((n) => (
            <NavLink
              key={n.href}
              to={n.href}
              className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="md:hidden text-white p-2"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ backgroundColor: "#1F1F1F" }}
        >
          {NAV.map((n) => (
            <NavLink
              key={n.href}
              to={n.href}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `nav-link ${isActive ? "is-active" : ""}`}
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
