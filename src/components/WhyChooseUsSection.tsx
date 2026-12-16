"use client";

import React from "react";
import { WHY_CHOOSE_US, type WhyChooseUsItem } from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import {
  Sparkles,
  Users,
  ShieldCheck,
  Crown,
  Wallet,
  Compass,
  Gem,
  HeartHandshake,
} from "lucide-react";

const ICON_MAP: Record<
  WhyChooseUsItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Sparkles,
  Users,
  ShieldCheck,
  Crown,
  Wallet,
  Compass,
  Gem,
  HeartHandshake,
};

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="py-20 sm:py-28 bg-champagne/45 text-espresso"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
              The Aurelia Standard
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight">
              Your Vision. Our Expertise.{" "}
              <span className="italic text-crimson font-normal">
                An Extraordinary Celebration.
              </span>
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <ScrollReveal key={item.id} delayMs={idx * 65}>
                <div className="group h-full p-7 bg-ivory border border-gold/25 hover:border-gold rounded-sm shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
                  <div className="w-12 h-12 rounded-full bg-champagne border border-gold/35 flex items-center justify-center text-crimson group-hover:bg-obsidian group-hover:text-gold transition-colors duration-300 mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl font-medium text-espresso leading-snug mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-taupe leading-relaxed flex-1">
                    {item.description}
                  </p>
                  <div className="mt-5 h-px w-10 bg-gold/40 group-hover:w-full transition-all duration-500" />
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
