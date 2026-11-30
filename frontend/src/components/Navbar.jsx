import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/packages", label: "Packages" },
  { to: "/contact", label: "Contact" }
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { settings } = useSettings();

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors duration-150 ${
      isActive
        ? "text-gold font-semibold"
        : "text-cream/90 hover:text-gold"
    }`;

  return (
    <header className="sticky top-0 z-40 bg-burgundy border-b border-gold/40 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo & Brand Name */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
            onClick={() => setMenuOpen(false)}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-gold bg-burgundy-dark flex items-center justify-center text-gold font-display font-bold text-lg shadow-inner">
              अ
            </div>
            <div>
              <div className="font-display text-lg sm:text-xl font-bold text-cream tracking-wide group-hover:text-gold transition-colors">
                {settings.business_name}
              </div>
              <div className="text-xs text-gold font-medium tracking-wider">
                {settings.business_name_hindi}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${settings.phone}`}
              className="inline-flex items-center gap-1.5 text-sm text-cream/90 hover:text-gold transition-colors"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>{settings.phone}</span>
            </a>
            <Link
              to="/enquire"
              className="px-5 py-2.5 rounded-lg bg-gold text-burgundy font-semibold text-sm hover:bg-gold-light transition-colors shadow-sm"
            >
              Enquire Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-cream hover:text-gold hover:bg-burgundy-light transition-colors"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-burgundy-dark border-t border-gold/30 px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-burgundy-light text-gold"
                    : "text-cream hover:bg-burgundy-light/60 hover:text-gold"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-gold/20 flex flex-col gap-2.5">
            <Link
              to="/enquire"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center px-4 py-3 rounded-lg bg-gold text-burgundy font-semibold text-base hover:bg-gold-light transition-colors"
            >
              Enquire Now
            </Link>
            <a
              href={`tel:${settings.phone}`}
              className="w-full text-center inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gold/50 text-cream text-sm hover:bg-burgundy-light"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>Call {settings.phone}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
