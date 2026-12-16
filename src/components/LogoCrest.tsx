import React from "react";

interface LogoCrestProps {
  tone?: "light" | "dark";
  compact?: boolean;
}

export function LogoCrest({ tone = "light", compact = false }: LogoCrestProps) {
  const textColor = tone === "light" ? "text-ivory" : "text-espresso";
  const subColor = tone === "light" ? "text-gold-light/85" : "text-taupe";

  return (
    <div className="inline-flex items-center gap-3 select-none">
      {/* Bespoke Indian Royal Arch + Mandala Monogram SVG */}
      <svg
        width={compact ? "38" : "44"}
        height={compact ? "38" : "44"}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <circle
          cx="32"
          cy="32"
          r="29"
          stroke="#C89D54"
          strokeWidth="1.2"
          strokeDasharray="2 3"
        />
        <circle cx="32" cy="32" r="24" stroke="#C89D54" strokeWidth="1" />
        {/* Cusped Mughal/Rajasthani Arch */}
        <path
          d="M18 46V29C18 22 24 18 32 13C40 18 46 22 46 29V46"
          stroke="#C89D54"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Monogram U & W */}
        <path
          d="M24 25V34C24 38.4 27.6 41.5 32 41.5C36.4 41.5 40 38.4 40 34V25"
          stroke={tone === "light" ? "#FAF6EE" : "#1C1613"}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M27.5 27L30 35L32 29.5L34 35L36.5 27"
          stroke="#C89D54"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="32" cy="10" r="1.6" fill="#C89D54" />
      </svg>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-lg sm:text-xl font-semibold tracking-[0.14em] uppercase ${textColor}`}
        >
          Unique Wedding Planner
        </span>
        {!compact && (
          <span
            className={`mt-1 text-[10px] font-sans uppercase tracking-[0.32em] ${subColor}`}
          >
            Royal Wedding Atelier
          </span>
        )}
      </div>
    </div>
  );
}
