"use client";

import React, { useMemo, useState } from "react";
import {
  SIGNATURE_CATEGORIES,
  SIGNATURE_WEDDINGS,
} from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { Expand, MapPin, Users } from "lucide-react";

export function SignatureWeddingsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredWeddings = useMemo(() => {
    if (selectedCategory === "All") return SIGNATURE_WEDDINGS;
    return SIGNATURE_WEDDINGS.filter((w) => w.category === selectedCategory);
  }, [selectedCategory]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredWeddings.map((item) => ({
        title: item.title,
        subtitle: `${item.category} · ${item.couple}`,
        location: `${item.location} (${item.guestScale})`,
        description: item.decorNote,
        image: item.image,
      })),
    [filteredWeddings]
  );

  return (
    <section
      id="signature-weddings"
      className="py-20 sm:py-28 bg-ivory text-espresso"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
              Curated Portfolio
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso">
              Our Signature{" "}
              <span className="italic text-crimson font-normal">Weddings</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-taupe leading-relaxed">
              From intimate temple mandaps to multi-day palace spectacles,
              explore bespoke wedding concepts crafted across India&apos;s most
              iconic cultural traditions.
            </p>
          </div>
        </ScrollReveal>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Signature Wedding Categories"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-12"
        >
          {SIGNATURE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer border ${
                  active
                    ? "bg-obsidian text-gold-light border-obsidian shadow-md"
                    : "bg-champagne/60 text-espresso/80 border-gold/25 hover:border-gold hover:bg-champagne"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {filteredWeddings.map((wedding, idx) => (
            <div
              key={wedding.id}
              onClick={() => setLightboxIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              className={`group relative overflow-hidden rounded-sm bg-obsidian cursor-pointer shadow-lg ${
                selectedCategory === "All"
                  ? wedding.spanClass
                  : "md:col-span-6 min-h-[360px]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={wedding.image}
                alt={`${wedding.title} - ${wedding.category}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/95 via-obsidian/35 to-obsidian/15 opacity-90 group-hover:opacity-95 transition-opacity duration-300" />

              {/* Top Category & Expand Hint */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="px-3 py-1 bg-obsidian/75 backdrop-blur-md border border-gold/35 text-gold-light text-[10px] uppercase tracking-[0.2em]">
                  {wedding.category}
                </span>
                <span className="w-9 h-9 rounded-full bg-obsidian/70 border border-gold/40 text-ivory flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              {/* Bottom Editorial Details */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7 text-ivory">
                <p className="text-xs uppercase tracking-[0.22em] text-gold-light mb-1.5">
                  {wedding.couple}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-snug">
                  {wedding.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-ivory/75 line-clamp-2 max-w-xl">
                  {wedding.decorNote}
                </p>
                <div className="mt-4 pt-3 border-t border-gold/20 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.16em] text-ivory/75">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" />
                    {wedding.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-gold" />
                    {wedding.guestScale}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
}
