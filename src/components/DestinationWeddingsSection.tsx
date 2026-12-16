"use client";

import React from "react";
import { DESTINATIONS } from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import { Compass, Calendar, ArrowUpRight } from "lucide-react";

export function DestinationWeddingsSection() {
  return (
    <section
      id="destinations"
      className="py-20 sm:py-28 bg-obsidian-soft text-ivory border-y border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">
                Iconic Venues &amp; Estates
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ivory leading-tight">
                Destination{" "}
                <span className="italic text-gold-light font-normal">
                  Weddings
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ivory/75 max-w-xl leading-relaxed">
              From floating Rajasthani lake palaces and historic desert forts to
              emerald backwaters and global châteaux—we hold privileged
              production access to the world&apos;s finest celebration settings.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Top Row (Udaipur, Jaipur, Jodhpur) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-6">
          {DESTINATIONS.slice(0, 3).map((dest, idx) => (
            <ScrollReveal
              key={dest.id}
              delayMs={idx * 90}
              className={idx === 0 ? "lg:col-span-6" : "lg:col-span-3"}
            >
              <div className="group relative h-[420px] sm:h-[460px] rounded-sm overflow-hidden border border-gold/20 bg-obsidian">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent" />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-obsidian/75 backdrop-blur-md border border-gold/35 text-[10px] uppercase tracking-[0.2em] text-gold-light">
                    <Calendar className="w-3 h-3 text-gold" />
                    {dest.bestSeason}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-medium leading-snug">
                    {dest.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-ivory/80 leading-relaxed">
                    {dest.subtitle}
                  </p>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-gold-light/90 border-t border-gold/20 pt-3">
                    {dest.venues}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Second Row (Goa, Kerala, Jim Corbett, International) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DESTINATIONS.slice(3).map((dest, idx) => (
            <ScrollReveal key={dest.id} delayMs={idx * 80}>
              <div className="group relative h-[360px] rounded-sm overflow-hidden border border-gold/20 bg-obsidian">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.image}
                  alt={dest.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/50 to-transparent" />

                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-obsidian/75 backdrop-blur-md border border-gold/35 text-[10px] uppercase tracking-[0.18em] text-gold-light">
                    <Compass className="w-3 h-3 text-gold" />
                    {dest.name}
                  </span>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3 className="font-serif text-xl sm:text-2xl text-ivory font-medium leading-snug">
                    {dest.title}
                  </h3>
                  <p className="mt-2 text-xs text-ivory/75 leading-relaxed line-clamp-2">
                    {dest.subtitle}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-gold/20 flex items-center justify-between text-[10px] uppercase tracking-[0.15em] text-gold-light/90">
                    <span className="truncate pr-2">{dest.venues}</span>
                    <a
                      href="#enquiry"
                      aria-label={`Plan a wedding in ${dest.name}`}
                      className="shrink-0 text-gold hover:text-ivory transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
