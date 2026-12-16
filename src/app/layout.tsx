import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Unique Wedding Planner | Luxury Indian Wedding Planners & Bespoke Decor Atelier",
  description:
    "India's premier luxury wedding planning & architectural decor house specializing in royal palace weddings, sculptural stage design, Bohemian crystal chandeliers, couture floral installations, and grand destination celebrations across Udaipur, Jaipur, Jodhpur, Goa & worldwide.",
  keywords: [
    "Luxury Indian Wedding Planner",
    "Royal Palace Weddings Udaipur",
    "Bespoke Wedding Stage Design",
    "Crystal Chandeliers Wedding Decor",
    "Premium Floral Installations India",
    "Destination Weddings Jaipur Jodhpur Goa Kerala",
  ],
  openGraph: {
    title: "Unique Wedding Planner | Royal Indian Wedding Architecture & Celebrations",
    description:
      "Bespoke stage design, luxury crystal chandeliers, couture floral installations, and unforgettable royal Indian weddings.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-ivory text-espresso selection:bg-gold/30">
        {children}
      </body>
    </html>
  );
}
