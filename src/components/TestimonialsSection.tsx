"use client";

import React from "react";
import { TESTIMONIALS } from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import { Quote, MapPin } from "lucide-react";

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-20 sm:py-28 bg-champagne/40 text-espresso border-t border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
              Reflections From Our Couples
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso">
              Beautiful Memories.{" "}
              <span className="italic text-crimson font-normal">
                Beautiful Words.
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item, idx) => (
            <ScrollReveal key={item.id} delayMs={idx * 100}>
              <article className="h-full bg-ivory border border-gold/25 rounded-sm overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col">
                <div className="relative h-80 overflow-hidden bg-obsidian">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.couple}
                    className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 text-ivory">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-gold-light">
                      {item.weddingTitle}
                    </p>
                    <h3 className="font-serif text-2xl font-medium mt-0.5">
                      {item.couple}
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <Quote className="w-7 h-7 text-gold/70 mb-4" />
                    <p className="text-sm sm:text-base text-espresso/85 leading-relaxed italic font-serif text-lg">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gold/20 flex items-center gap-2 text-xs text-taupe uppercase tracking-[0.16em]">
                    <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
                    <span>{item.location}</span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
