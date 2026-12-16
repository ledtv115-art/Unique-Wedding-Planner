"use client";

import React from "react";
import { INSTAGRAM_POSTS } from "@/data/weddingData";
import { ScrollReveal } from "./ScrollReveal";
import { Heart } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";

export function InstagramFeedSection() {
  return (
    <section className="py-16 sm:py-24 bg-ivory text-espresso border-t border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-2">
                Live From Our Atelier
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-espresso">
                Follow{" "}
                <span className="italic text-crimson font-normal">
                  @uniqueweddingplanner
                </span>
              </h2>
            </div>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-gold/45 hover:bg-obsidian hover:text-gold-light hover:border-obsidian transition-colors text-xs uppercase tracking-[0.18em] font-medium rounded-sm self-start sm:self-auto"
            >
              <InstagramIcon className="w-4 h-4" />
              <span>Join on Instagram</span>
            </a>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.id}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm bg-obsidian"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-obsidian/75 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-3 flex flex-col justify-between text-ivory">
                <span className="text-[9px] uppercase tracking-[0.2em] text-gold-light">
                  {post.category}
                </span>
                <p className="text-[11px] leading-snug line-clamp-3 text-ivory/90">
                  {post.caption}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] text-gold-light">
                  <Heart className="w-3 h-3 fill-gold text-gold" />
                  {post.likes}
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
