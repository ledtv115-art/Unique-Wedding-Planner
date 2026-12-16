"use client";

import React from "react";
import { ArrowDownRight, Sparkles } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";

export function RoyalCTASection() {
  return (
    <section className="relative py-28 sm:py-36 bg-obsidian text-ivory overflow-hidden">
      {/* Royal Palace Mandap Background */}
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/udaipur-palace-mandap.jpg"
          alt="Royal Udaipur lakeside palace mandap glowing at twilight"
          className="w-full h-full object-cover object-center opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/80 via-obsidian/60 to-obsidian/90" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-gold/45 bg-obsidian/65 backdrop-blur-md mb-6">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold-light">
              Private Consultations Open for 2026 – 2028
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl font-medium text-ivory leading-tight">
            Your Fairytale Wedding{" "}
            <span className="italic gold-shimmer-text font-normal">
              Begins Here.
            </span>
          </h2>

          <p className="mt-6 text-base sm:text-xl text-ivory/85 max-w-2xl mx-auto leading-relaxed font-light">
            Let&apos;s create a celebration that reflects your love story and
            stays in everyone&apos;s heart forever.
          </p>

          <div className="mt-10">
            <a
              href="#enquiry"
              className="inline-flex items-center gap-3 px-9 py-4 bg-gold text-obsidian hover:bg-gold-light transition-all duration-300 text-xs uppercase tracking-[0.22em] font-semibold rounded-sm shadow-2xl"
            >
              <span>Let&apos;s Plan Your Wedding</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
