import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { GraduationCap, Menu, X } from "lucide-react";
import { studentProfile } from "../data/profileData";

interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

const navItems: NavItem[] = [
  { label: "Beranda", to: "/", end: true },
  { label: "Tugas Kuliah", to: "/tugas" },
  { label: "Portofolio", to: "/proyek" },
  { label: "Direktori API", to: "/direktori" },
];

/**
 * Sticky top navigation bar with student identity badge and responsive mobile drawer.
 */
export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  const toggleMobileMenu = (): void => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = (): void => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Left: Identity */}
          <Link
            to="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2.5 rounded-lg px-1.5 py-1 transition-all duration-200 hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-900 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-slate-900">
                {studentProfile.shortName}
              </span>
              <span className="hidden sm:inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-medium text-slate-700 border border-slate-200">
                {studentProfile.nim}
              </span>
            </div>
          </Link>

          {/* Right: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Navigasi utama">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  [
                    "px-3 py-2 text-sm transition-all duration-200 rounded-t-md focus:outline-none focus:ring-2 focus:ring-blue-600",
                    isActive
                      ? "text-blue-900 font-semibold border-b-2 border-blue-900"
                      : "text-slate-600 font-medium hover:text-blue-700 hover:bg-slate-50 border-b-2 border-transparent",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 hover:text-blue-900 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <div
          className={[
            "md:hidden overflow-hidden transition-all duration-200 ease-in-out",
            isMobileMenuOpen ? "max-h-64 pb-4 opacity-100" : "max-h-0 opacity-0",
          ].join(" ")}
        >
          <nav className="flex flex-col gap-1 pt-2 border-t border-slate-100" aria-label="Navigasi mobile">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMobileMenu}
                className={({ isActive }) =>
                  [
                    "px-3 py-2.5 rounded-lg text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-600",
                    isActive
                      ? "bg-blue-50 text-blue-900 font-semibold border-l-4 border-blue-900"
                      : "text-slate-600 font-medium hover:bg-slate-50 hover:text-blue-700",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
