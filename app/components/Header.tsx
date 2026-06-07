"use client";

import { useState, useEffect } from "react";
import { Menu, X, Home } from "lucide-react";
import { BUSINESS } from "@/lib/config";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "How We Help", href: "#how-we-help" },
  { label: "Projects", href: "#projects" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md border-b border-gray-100"
          : "bg-white/95 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 group"
            onClick={close}
          >
            <div className="w-9 h-9 bg-navy rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-gold transition-colors duration-200">
              <Home className="w-4.5 h-4.5 text-white" strokeWidth={2} />
            </div>
            <div className="leading-tight">
              <span className="font-serif font-bold text-navy text-lg block leading-none">
                {BUSINESS.name}
              </span>
              <span className="text-xs text-gray-400 hidden sm:block">
                Real Estate Solutions
              </span>
            </div>
          </a>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-charcoal hover:text-navy transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center bg-navy text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-navy-600 transition-colors"
            >
              Get Help Today
            </a>
            <button
              className="md:hidden p-2 rounded-lg text-charcoal hover:bg-cream-dark transition-colors"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-100 py-3 space-y-0.5 pb-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-3 py-3 text-sm font-medium text-charcoal hover:bg-cream rounded-lg transition-colors"
                onClick={close}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 px-3">
              <a
                href="#contact"
                className="block text-center bg-navy text-white text-sm font-semibold px-5 py-3 rounded-xl hover:bg-navy-600 transition-colors"
                onClick={close}
              >
                Get Help Today
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
