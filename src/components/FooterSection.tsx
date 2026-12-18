import React from "react";
import { LogoCrest } from "./LogoCrest";
import { WHATSAPP_NUMBER, DISPLAY_PHONE } from "@/data/weddingData";
import {
  MessageCircle,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import {
  InstagramIcon,
  FacebookIcon,
  PinterestIcon,
  YoutubeIcon,
} from "./SocialIcons";

export function FooterSection() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    "Namaste Unique Wedding Planner! I would like to connect with your luxury wedding planning team."
  )}`;

  return (
    <>
      <footer className="bg-obsidian text-ivory border-t border-gold/25 pt-16 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-gold/15">
            {/* Brand + About Us */}
            <div className="lg:col-span-4 space-y-5">
              <LogoCrest tone="light" />
              <p className="font-serif italic text-lg text-gold-light">
                &ldquo;Where Royal Indian Heritage Meets Architectural
                Grandeur.&rdquo;
              </p>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.24em] text-gold font-semibold mb-2">
                  About Us
                </h4>
                <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  Unique Wedding Planner is an established luxury Indian wedding planning
                  &amp; bespoke decor house renowned for monumental stage
                  design, Bohemian crystal chandeliers, couture floral
                  installations, and seamless multi-day palace celebrations.
                </p>
              </div>
              {/* Social Icons: Instagram, Facebook, Pinterest, YouTube */}
              <div className="flex items-center gap-3 pt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-ivory/80 hover:bg-gold hover:text-obsidian transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-ivory/80 hover:bg-gold hover:text-obsidian transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://pinterest.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Pinterest"
                  className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-ivory/80 hover:bg-gold hover:text-obsidian transition-colors"
                >
                  <PinterestIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-full border border-gold/30 flex items-center justify-center text-ivory/80 hover:bg-gold hover:text-obsidian transition-colors"
                >
                  <YoutubeIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm text-ivory/75">
                <li>
                  <a href="#top" className="hover:text-gold transition-colors">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#signature-weddings"
                    className="hover:text-gold transition-colors"
                  >
                    Signature Weddings
                  </a>
                </li>
                <li>
                  <a
                    href="#why-choose-us"
                    className="hover:text-gold transition-colors"
                  >
                    Why Choose Us
                  </a>
                </li>
                <li>
                  <a
                    href="#process"
                    className="hover:text-gold transition-colors"
                  >
                    Planning Process
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="hover:text-gold transition-colors"
                  >
                    Wedding Gallery
                  </a>
                </li>
                <li>
                  <a
                    href="#testimonials"
                    className="hover:text-gold transition-colors"
                  >
                    Client Stories
                  </a>
                </li>
              </ul>
            </div>

            {/* Wedding Services */}
            <div className="lg:col-span-3">
              <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-4">
                Wedding Services
              </h4>
              <ul className="space-y-2.5 text-sm text-ivory/75">
                <li>
                  <a
                    href="#craftsmanship"
                    className="hover:text-gold transition-colors"
                  >
                    Architectural Stage Design
                  </a>
                </li>
                <li>
                  <a
                    href="#craftsmanship"
                    className="hover:text-gold transition-colors"
                  >
                    Luxury Crystal Chandeliers
                  </a>
                </li>
                <li>
                  <a
                    href="#craftsmanship"
                    className="hover:text-gold transition-colors"
                  >
                    Premium Floral Installations
                  </a>
                </li>
                <li>
                  <a
                    href="#craftsmanship"
                    className="hover:text-gold transition-colors"
                  >
                    Mandap &amp; Sangeet Scenography
                  </a>
                </li>
                <li>
                  <a
                    href="#enquiry"
                    className="hover:text-gold transition-colors"
                  >
                    Royal Guest Hospitality
                  </a>
                </li>
              </ul>
            </div>

            {/* Destination Weddings & Contact */}
            <div className="lg:col-span-3 space-y-5">
              <div>
                <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-3">
                  Destination Weddings
                </h4>
                <p className="text-xs text-ivory/75 leading-relaxed">
                  Udaipur · Jaipur · Jodhpur · Goa · Kerala · Jim Corbett · Lake
                  Como &amp; Dubai
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-[0.22em] text-gold font-semibold mb-3">
                  Contact Details
                </h4>
                <div className="space-y-2 text-xs text-ivory/80">
                  <p className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-gold shrink-0" />
                    <a
                      href={`tel:${DISPLAY_PHONE}`}
                      className="hover:text-gold transition-colors"
                    >
                      {DISPLAY_PHONE}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>concierge@uniqueweddingplanner.in</span>
                  </p>
                  <p className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                    <span>
                      Heritage Flagship Atelier, Fateh Sagar Promenade, Udaipur
                      · Mumbai · New Delhi
                    </span>
                  </p>
                </div>
              </div>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#25D366] text-obsidian hover:bg-[#1ebe5d] transition-colors text-xs uppercase tracking-[0.16em] font-semibold rounded-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Concierge</span>
              </a>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/55">
            <p>
              © {new Date().getFullYear()} Unique Wedding Planner Luxury Weddings &amp;
              Decor Atelier. All rights reserved.
            </p>
            <p className="tracking-[0.16em] uppercase">
              Crafted for Royal Indian Celebrations
            </p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Quick Concierge Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Unique Wedding Planner on WhatsApp"
        className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#25D366] text-obsidian hover:bg-[#1ebe5d] shadow-2xl transition-transform hover:scale-105 text-xs font-semibold uppercase tracking-[0.14em]"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </>
  );
}
