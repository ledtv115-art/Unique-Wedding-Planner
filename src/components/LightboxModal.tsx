"use client";

import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export interface LightboxItem {
  title: string;
  subtitle?: string;
  location?: string;
  description: string;
  image: string;
}

interface LightboxModalProps {
  items: LightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (newIndex: number) => void;
}

export function LightboxModal({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, items.length, onClose, onChangeIndex]);

  if (activeIndex === null || !items[activeIndex]) return null;
  const current = items[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/95 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl bg-obsidian-soft border border-gold/25 rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close image viewer"
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-obsidian/80 border border-gold/40 text-ivory hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Image Stage */}
        <div className="lg:col-span-8 relative bg-black flex items-center justify-center min-h-[340px] max-h-[75vh]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.image}
            alt={current.title}
            className="w-full h-full max-h-[75vh] object-contain"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous photograph"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-obsidian/75 border border-gold/30 text-ivory hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                aria-label="Next photograph"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-obsidian/75 border border-gold/30 text-ivory hover:bg-gold hover:text-obsidian flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Editorial Details */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-obsidian-soft text-ivory border-t lg:border-t-0 lg:border-l border-gold/15">
          <div>
            {current.subtitle && (
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold font-medium mb-3">
                {current.subtitle}
              </p>
            )}
            <h3 className="font-serif text-2xl sm:text-3xl font-medium text-ivory leading-snug">
              {current.title}
            </h3>
            {current.location && (
              <div className="mt-3 flex items-center gap-2 text-sm text-gold-light/85">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                <span>{current.location}</span>
              </div>
            )}
            <div className="my-6 h-px w-16 bg-gold/40" />
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-gold/15 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-ivory/60">
            <span>
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <a
              href="#enquiry"
              onClick={onClose}
              className="text-gold hover:text-gold-light transition-colors font-medium"
            >
              Enquire Similar Concept →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
