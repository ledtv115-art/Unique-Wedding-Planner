"use client";

import React, { useState } from "react";
import { ScrollReveal } from "./ScrollReveal";
import { WHATSAPP_NUMBER, DISPLAY_PHONE } from "@/data/weddingData";
import {
  CheckCircle2,
  MessageCircle,
  Send,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const WEDDING_FUNCTIONS = [
  "Haldi",
  "Mehendi",
  "Sangeet",
  "Wedding & Mandap",
  "Reception",
  "Welcome Dinner / Pool Party",
];

const BUDGET_TIERS = [
  "₹75 Lakhs – ₹1.5 Crore",
  "₹1.5 Crore – ₹3 Crore",
  "₹3 Crore – ₹6 Crore",
  "₹6 Crore+ (Royal Palace Takeover)",
];

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  weddingDate: string;
  weddingCity: string;
  preferredVenue: string;
  budget: string;
  guestCount: string;
  functions: string[];
  details: string;
}

const INITIAL_FORM: FormState = {
  fullName: "",
  phone: "",
  email: "",
  weddingDate: "",
  weddingCity: "",
  preferredVenue: "",
  budget: BUDGET_TIERS[1],
  guestCount: "",
  functions: ["Sangeet", "Wedding & Mandap", "Reception"],
  details: "",
};

export function EnquiryFormSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);

  const toggleFunction = (fnName: string) => {
    setForm((prev) => ({
      ...prev,
      functions: prev.functions.includes(fnName)
        ? prev.functions.filter((f) => f !== fnName)
        : [...prev.functions, fnName],
    }));
  };

  const buildWhatsAppLink = () => {
    const summary = [
      "Namaste Unique Wedding Planner! Here is our wedding enquiry:",
      form.fullName ? `Name: ${form.fullName}` : "",
      form.phone ? `Phone: ${form.phone}` : "",
      form.weddingDate ? `Wedding Date: ${form.weddingDate}` : "",
      form.weddingCity ? `City: ${form.weddingCity}` : "",
      form.preferredVenue ? `Venue: ${form.preferredVenue}` : "",
      form.budget ? `Budget: ${form.budget}` : "",
      form.guestCount ? `Guests: ${form.guestCount}` : "",
      form.functions.length
        ? `Functions: ${form.functions.join(", ")}`
        : "",
      form.details ? `Notes: ${form.details}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(summary)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="enquiry"
      className="py-20 sm:py-28 bg-ivory text-espresso border-t border-gold/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Concierge & WhatsApp Panel */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold mb-3">
                Bespoke Consultation
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium text-espresso leading-tight">
                Begin Your{" "}
                <span className="italic text-crimson font-normal">
                  Royal Enquiry
                </span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-taupe leading-relaxed">
                Share your celebration dates, destination aspirations, and decor
                vision. Our senior creative directors respond within 24 hours
                with a tailored consultation dossier.
              </p>

              {/* Prominent WhatsApp Enquiry Card */}
              <div className="mt-8 p-6 sm:p-7 bg-obsidian text-ivory rounded-sm border border-gold/30 shadow-xl">
                <p className="text-[11px] uppercase tracking-[0.26em] text-gold font-medium mb-2">
                  Instant Concierge Access
                </p>
                <h3 className="font-serif text-2xl text-ivory font-medium">
                  Prefer Direct WhatsApp Planning?
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-ivory/75 leading-relaxed">
                  Connect immediately with our principal wedding planner on
                  WhatsApp—your filled enquiry preferences will pre-populate
                  automatically.
                </p>
                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-obsidian font-semibold text-xs uppercase tracking-[0.18em] rounded-sm transition-colors shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enquire on WhatsApp Now</span>
                </a>
              </div>

              {/* Studio Coordinates */}
              <div className="mt-8 space-y-4 pt-6 border-t border-gold/25 text-sm text-espresso/85">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gold mt-1 shrink-0" />
                  <div>
                    <a
                      href={`tel:${DISPLAY_PHONE}`}
                      className="font-medium hover:text-gold transition-colors"
                    >
                      {DISPLAY_PHONE}
                    </a>
                    <p className="text-xs text-taupe">
                      Mon – Sat, 10:00 AM – 7:30 PM IST
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gold mt-1 shrink-0" />
                  <div>
                    <p className="font-medium">concierge@uniqueweddingplanner.in</p>
                    <p className="text-xs text-taupe">
                      Private appointments &amp; palace site visits
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gold mt-1 shrink-0" />
                  <div>
                    <p className="font-medium">
                      Udaipur · Mumbai · New Delhi
                    </p>
                    <p className="text-xs text-taupe">
                      Design Ateliers &amp; Fabrication Studios
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7">
            <div className="bg-champagne/35 border border-gold/30 p-6 sm:p-10 rounded-sm shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-5">
                  <div className="w-16 h-16 rounded-full bg-obsidian text-gold mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-3xl text-espresso font-medium">
                    Namaste {form.fullName || "Guest"}, Your Enquiry Is Received
                  </h3>
                  <p className="text-sm sm:text-base text-taupe max-w-md mx-auto leading-relaxed">
                    Our creative director will reach out within 24 hours to
                    discuss your{" "}
                    <span className="font-medium text-espresso">
                      {form.weddingCity || "upcoming"}
                    </span>{" "}
                    celebration. You can also continue directly on WhatsApp
                    below.
                  </p>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-[#25D366] text-obsidian font-semibold text-xs uppercase tracking-[0.18em] rounded-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Details via WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setForm(INITIAL_FORM);
                        setSubmitted(false);
                      }}
                      className="px-6 py-3 border border-gold/45 text-xs uppercase tracking-[0.18em] text-espresso hover:bg-obsidian hover:text-ivory transition-colors rounded-sm cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        placeholder="e.g. Aarav & Meera Kapoor"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        placeholder="+91 98XXX XXXXX"
                        value={form.phone}
                        onChange={(e) =>
                          setForm({ ...form, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="weddingDate"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Wedding Date *
                      </label>
                      <input
                        id="weddingDate"
                        type="date"
                        required
                        value={form.weddingDate}
                        onChange={(e) =>
                          setForm({ ...form, weddingDate: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="weddingCity"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Wedding City *
                      </label>
                      <input
                        id="weddingCity"
                        type="text"
                        required
                        placeholder="Udaipur, Jaipur, Goa, Mumbai..."
                        value={form.weddingCity}
                        onChange={(e) =>
                          setForm({ ...form, weddingCity: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preferredVenue"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Preferred Venue
                      </label>
                      <input
                        id="preferredVenue"
                        type="text"
                        placeholder="Taj Lake Palace, Rambagh, Undecided..."
                        value={form.preferredVenue}
                        onChange={(e) =>
                          setForm({ ...form, preferredVenue: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Wedding Budget *
                      </label>
                      <select
                        id="budget"
                        value={form.budget}
                        onChange={(e) =>
                          setForm({ ...form, budget: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      >
                        {BUDGET_TIERS.map((tier) => (
                          <option key={tier} value={tier}>
                            {tier}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="guestCount"
                        className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                      >
                        Expected Guest Count *
                      </label>
                      <input
                        id="guestCount"
                        type="number"
                        min={20}
                        required
                        placeholder="e.g. 350"
                        value={form.guestCount}
                        onChange={(e) =>
                          setForm({ ...form, guestCount: e.target.value })
                        }
                        className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm"
                      />
                    </div>
                  </div>

                  {/* Wedding Functions Required */}
                  <div>
                    <span className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2.5">
                      Wedding Functions Required
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {WEDDING_FUNCTIONS.map((fnName) => {
                        const selected = form.functions.includes(fnName);
                        return (
                          <button
                            key={fnName}
                            type="button"
                            onClick={() => toggleFunction(fnName)}
                            className={`px-3.5 py-2 rounded-sm text-xs tracking-wide transition-colors cursor-pointer border ${
                              selected
                                ? "bg-obsidian text-gold-light border-obsidian"
                                : "bg-ivory text-espresso/80 border-gold/30 hover:border-obsidian"
                            }`}
                          >
                            {fnName}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Additional Details */}
                  <div>
                    <label
                      htmlFor="details"
                      className="block text-xs uppercase tracking-[0.16em] text-espresso/80 font-medium mb-2"
                    >
                      Additional Details
                    </label>
                    <textarea
                      id="details"
                      rows={4}
                      placeholder="Tell us about your stage design aesthetic, chandelier preferences, floral inspirations, or hospitality expectations..."
                      value={form.details}
                      onChange={(e) =>
                        setForm({ ...form, details: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-ivory border border-gold/30 focus:border-obsidian focus:outline-none text-sm rounded-sm resize-y"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      className="flex-1 inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-obsidian text-gold-light hover:bg-crimson hover:text-ivory transition-colors text-xs uppercase tracking-[0.2em] font-semibold rounded-sm cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Request Private Consultation</span>
                    </button>
                    <a
                      href={buildWhatsAppLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-4 border border-obsidian text-espresso hover:bg-obsidian hover:text-ivory transition-colors text-xs uppercase tracking-[0.18em] font-semibold rounded-sm"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
