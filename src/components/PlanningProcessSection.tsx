"use client";

import React from "react";
import { PLANNING_PROCESS } from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";

export function PlanningProcessSection() {
  return (
    <section
      id="process"
      className="py-20 sm:py-28 bg-obsidian text-ivory border-y border-gold/15"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold font-medium mb-3">
                From First Sketch To Grand Finale
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-ivory">
                Our Planning{" "}
                <span className="italic text-gold-light font-normal">
                  Process
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-ivory/75 max-w-lg leading-relaxed">
              A disciplined four-stage journey engineered to protect your peace
              of mind while turning monumental creative ideas into reality.
            </p>
          </div>
        </ScrollReveal>

        {/* Horizontal 4-Step Timeline */}
        <div className="relative">
          {/* Desktop Connecting Hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-11 left-0 right-0 h-px bg-gradient-to-r from-gold/10 via-gold/60 to-gold/10"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLANNING_PROCESS.map((step, idx) => (
              <ScrollReveal key={step.step} delayMs={idx * 100}>
                <div className="relative flex flex-col h-full">
                  {/* Step Node */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="relative z-10 w-22 h-22 rounded-full bg-obsidian-soft border border-gold/50 flex flex-col items-center justify-center shadow-lg">
                      <span className="font-serif text-2xl font-semibold text-gold">
                        {step.step}
                      </span>
                      <span className="text-[9px] uppercase tracking-[0.22em] text-ivory/60">
                        Phase
                      </span>
                    </div>
                  </div>

                  <div className="p-6 bg-obsidian-soft/80 border border-gold/20 rounded-sm flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl text-ivory font-medium tracking-wide">
                        {step.step} – {step.title}
                      </h3>
                      <p className="mt-3 text-sm text-ivory/78 leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                    <p className="mt-6 pt-4 border-t border-gold/15 text-[11px] uppercase tracking-[0.18em] text-gold-light">
                      {step.deliverable}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
