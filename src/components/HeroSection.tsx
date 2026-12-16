"use client";

import React, { useEffect, useState } from "react";
import { ArrowDownRight, Sparkles, Compass, Award } from "lucide-react";

export function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrollY(Math.min(window.scrollY, 700));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      className="relative min-h-screen flex flex-col justify-end bg-obsidian text-ivory overflow-hidden pt-28 pb-12 sm:pb-16"
    >
      {/* Parallax Background Image */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          transform: `translate3d(0, ${scrollY * 0.18}px, 0) scale(${
            1.04 + scrollY * 0.00012
          })`,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/stage-grandeur.jpg"
          alt="Opulent gilded Indian wedding stage with crystal chandeliers and floral arches"
          className="w-full h-full object-cover object-center opacity-75"
        />
      </div>

      {/* Layered Atmospheric Vignettes */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/45 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-obsidian/85 via-obsidian/30 to-transparent pointer-events-none" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-obsidian/70 border border-gold/40 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-light font-medium">
              India&apos;s Premier Royal Wedding &amp; Decor Atelier
            </span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-[1.06] text-ivory">
            Grand Celebrations,
            <br />
            <span className="italic gold-shimmer-text font-normal">
              Sculpted in Light &amp; Heritage
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-ivory/82 max-w-2xl leading-relaxed font-light">
            Bespoke architectural stage design, colossal Bohemian crystal
            chandeliers, couture floral installations, and white-glove palace
            wedding direction across Udaipur, Jaipur, Jodhpur, Goa &amp; the
            world&apos;s finest estates.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-gold text-obsidian hover:bg-gold-light transition-all duration-300 text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow-lg"
            >
              <span>Let&apos;s Plan Your Wedding</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
            <a
              href="#signature-weddings"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-ivory/35 hover:border-gold text-ivory hover:text-gold-light transition-all duration-300 text-xs uppercase tracking-[0.2em] rounded-sm backdrop-blur-sm bg-obsidian/30"
            >
              <span>Explore Signature Weddings</span>
            </a>
          </div>
        </div>

        {/* Bottom Credentials Strip */}
        <div className="mt-14 pt-8 border-t border-gold/20 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-serif text-3xl sm:text-4xl text-gold font-medium">
              180+
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory/70">
              Royal &amp; Destination Weddings
            </p>
          </div>
          <div>
            <p className="font-serif text-3xl sm:text-4xl text-gold font-medium">
              12+
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.2em] text-ivory/70">
              Years of Palace Scenography
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Compass className="w-5 h-5 text-gold mt-1 shrink-0" />
            <div>
              <p className="text-sm font-medium text-ivory">
                Udaipur · Jaipur · Mumbai
              </p>
              <p className="text-xs text-ivory/65 mt-0.5">
                Pan-India &amp; Global Estates
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-gold mt-1 shrink-0" />
            <div>
              <p className="text-sm font-medium text-ivory">
                3D Stage &amp; Floral Couture
              </p>
              <p className="text-xs text-ivory/65 mt-0.5">
                In-House Architectural Fabrication
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
