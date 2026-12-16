"use client";

import React, { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { LogoCrest } from "./LogoCrest";
import { WHATSAPP_NUMBER } from "@/data/weddingData";

const NAV_LINKS = [
  { label: "Craft & Decor", href: "#craftsmanship" },
  { label: "Signature Weddings", href: "#signature-weddings" },
  { label: "Destinations", href: "#destinations" },
  { label: "Process", href: "#process" },
  { label: "Gallery", href: "#gallery" },
  { label: "Stories", href: "#testimonials" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Namaste Unique Wedding Planner, I would like to schedule a private consultation for our upcoming wedding celebration."
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        scrolled
          ? "bg-obsidian/92 backdrop-blur-lg border-b border-gold/20 py-3 shadow-xl"
          : "bg-gradient-to-b from-obsidian/85 via-obsidian/45 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <a href="#top" aria-label="Unique Wedding Planner Home">
          <LogoCrest tone="light" />
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.2em] text-ivory/85 hover:text-gold transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-gold/40 text-gold-light hover:bg-gold/15 transition-colors text-xs uppercase tracking-[0.16em]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>WhatsApp</span>
          </a>
          <a
            href="#enquiry"
            className="inline-flex items-center px-5 py-2.5 rounded-sm bg-gold text-obsidian hover:bg-gold-light transition-colors text-xs uppercase tracking-[0.18em] font-semibold"
          >
            Plan Your Wedding
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="lg:hidden p-2 text-ivory hover:text-gold transition-colors cursor-pointer"
        >
          {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-obsidian/98 backdrop-blur-xl border-b border-gold/25 px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-2 text-sm uppercase tracking-[0.2em] text-ivory/90 hover:text-gold border-b border-gold/10"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-sm border border-gold/45 text-gold-light text-xs uppercase tracking-[0.18em]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Concierge</span>
            </a>
            <a
              href="#enquiry"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center px-5 py-3 rounded-sm bg-gold text-obsidian text-xs uppercase tracking-[0.18em] font-semibold"
            >
              Let&apos;s Plan Your Wedding
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
