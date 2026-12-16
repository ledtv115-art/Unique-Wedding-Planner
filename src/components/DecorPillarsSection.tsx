"use client";

import React, { useState } from "react";
import { DECOR_PILLARS } from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import { Check, ArrowRight } from "lucide-react";

export function DecorPillarsSection() {
  const [activeId, setActiveId] = useState(DECOR_PILLARS[0].id);
  const active =
    DECOR_PILLARS.find((pillar) => pillar.id === activeId) ?? DECOR_PILLARS[0];

  return (
    <section
      id="craftsmanship"
      className="py-20 sm:py-28 bg-obsidian text-ivory border-t border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">
                The Atelier Craftsmanship
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ivory leading-tight">
                Four Pillars of{" "}
                <span className="italic text-gold-light font-normal">
                  Architectural Grandeur
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ivory/75 max-w-xl leading-relaxed">
              We unite structural engineering, heirloom Indian floral artistry,
              and theatrical chandelier lighting to transform historic forts and
              grand ballrooms into living works of art.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive Pillar Selector */}
          <div className="lg:col-span-5 space-y-3">
            {DECOR_PILLARS.map((pillar) => {
              const isSelected = pillar.id === active.id;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActiveId(pillar.id)}
                  className={`w-full text-left p-5 sm:p-6 rounded-sm border transition-all duration-300 cursor-pointer ${
                    isSelected
                      ? "bg-obsidian-soft border-gold shadow-lg"
                      : "bg-transparent border-gold/15 hover:border-gold/45 hover:bg-obsidian-soft/50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span
                        className={`font-serif text-2xl ${
                          isSelected ? "text-gold" : "text-ivory/40"
                        }`}
                      >
                        {pillar.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-xl sm:text-2xl text-ivory font-medium">
                          {pillar.title}
                        </h3>
                        <p className="text-xs uppercase tracking-[0.18em] text-gold-light/75 mt-1">
                          {pillar.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`w-4 h-4 shrink-0 transition-transform ${
                        isSelected
                          ? "text-gold translate-x-1"
                          : "text-ivory/35"
                      }`}
                    />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Spotlight */}
          <div className="lg:col-span-7">
            <div className="bg-obsidian-soft border border-gold/25 rounded-sm overflow-hidden shadow-2xl">
              <div className="relative h-72 sm:h-96 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={active.image}
                  src={active.image}
                  alt={active.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-soft via-transparent to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4">
                  <span className="px-3 py-1 bg-obsidian/80 border border-gold/40 text-gold-light text-[11px] uppercase tracking-[0.22em] backdrop-blur-sm">
                    {active.metric}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-base text-ivory/85 leading-relaxed">
                  {active.description}
                </p>

                <ul className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-gold/15">
                  {active.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-ivory/75 leading-snug"
                    >
                      <Check className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
