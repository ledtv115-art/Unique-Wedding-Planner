"use client";

import React, { useMemo, useState } from "react";
import {
  GALLERY_FILTERS,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import { LightboxModal, type LightboxItem } from "./LightboxModal";
import { Expand, MapPin } from "lucide-react";

export function WeddingGallerySection() {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const lightboxItems: LightboxItem[] = useMemo(
    () =>
      filteredItems.map((item) => ({
        title: item.title,
        subtitle: item.category,
        location: item.venue,
        description: item.description,
        image: item.image,
      })),
    [filteredItems]
  );

  return (
    <section id="gallery" className="py-20 sm:py-28 bg-ivory text-espresso">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
              Visual Anthology
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso">
              Wedding{" "}
              <span className="italic text-crimson font-normal">Gallery</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-taupe leading-relaxed">
              Every ritual holds its own visual poetry—from sunlit marigold
              mornings to crystal-lit reception galas.
            </p>
          </div>
        </ScrollReveal>

        {/* Gallery Category Filters */}
        <div
          role="tablist"
          aria-label="Wedding Gallery Categories"
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12"
        >
          {GALLERY_FILTERS.map((filter) => {
            const active = activeFilter === filter;
            return (
              <button
                key={filter}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`px-4 py-2 rounded-sm text-xs uppercase tracking-[0.16em] transition-all duration-300 cursor-pointer border ${
                  active
                    ? "bg-crimson text-ivory border-crimson shadow-md"
                    : "bg-transparent text-espresso/80 border-gold/30 hover:border-crimson hover:text-crimson"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* High-Resolution Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setLightboxIndex(idx);
                }
              }}
              className={`group relative overflow-hidden rounded-sm bg-obsidian cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 ${
                item.aspect === "landscape" && activeFilter === "All" && idx === 0
                  ? "sm:col-span-2 lg:col-span-2 h-[380px] sm:h-[440px]"
                  : "h-[380px] sm:h-[440px]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={`${item.title} - ${item.category}`}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 bg-obsidian/75 backdrop-blur-md border border-gold/35 text-gold-light text-[10px] uppercase tracking-[0.2em]">
                  {item.category}
                </span>
                <span className="w-9 h-9 rounded-full bg-obsidian/70 border border-gold/40 text-ivory flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-ivory">
                <h3 className="font-serif text-2xl font-medium leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-gold-light/90">
                  <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                  <span>{item.venue}</span>
                </p>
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
