export interface DecorPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  metric: string;
}

export interface SignatureWedding {
  id: string;
  title: string;
  couple: string;
  category:
    | "Royal Palace Weddings"
    | "Modern Luxury Weddings"
    | "Traditional Punjabi Weddings"
    | "Rajasthani Weddings"
    | "South Indian Weddings"
    | "Destination Weddings"
    | "Minimalist Floral Weddings"
    | "Grand Celebrity-Style Weddings";
  location: string;
  guestScale: string;
  decorNote: string;
  image: string;
  spanClass: string;
}

export interface DestinationItem {
  id: string;
  name: string;
  title: string;
  subtitle: string;
  venues: string;
  bestSeason: string;
  image: string;
}

export interface WhyChooseUsItem {
  id: string;
  title: string;
  description: string;
  iconName:
    | "Sparkles"
    | "Users"
    | "ShieldCheck"
    | "Crown"
    | "Wallet"
    | "Compass"
    | "Gem"
    | "HeartHandshake";
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
}

export type GalleryCategory =
  | "All"
  | "Wedding Decor"
  | "Haldi"
  | "Mehendi"
  | "Sangeet"
  | "Mandap"
  | "Reception"
  | "Destination Weddings";

export interface GalleryPhoto {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  venue: string;
  description: string;
  image: string;
  aspect: "landscape" | "portrait";
}

export interface TestimonialItem {
  id: string;
  couple: string;
  weddingTitle: string;
  location: string;
  quote: string;
  image: string;
}

export interface InstagramPost {
  id: string;
  caption: string;
  category: string;
  likes: string;
  image: string;
}

export const WHATSAPP_NUMBER = "919815499780";
export const DISPLAY_PHONE = "09815499780";

export const DECOR_PILLARS: DecorPillar[] = [
  {
    id: "stage-design",
    number: "01",
    title: "Architectural Stage Design",
    subtitle: "Sculpted Proportions & Gilded Horizons",
    description:
      "Every stage is engineered from bespoke architectural blueprints—blending hand-carved Rajasthani arches, mirror-polished black marble runways, and warm recessed architectural lighting to create a majestic focal point.",
    highlights: [
      "3D CAD & Unreal photorealistic pre-visualization",
      "Hand-leafed antique brass & carved jharokha facades",
      "Mirror-reflective catwalks & multi-tiered reception stages",
    ],
    image: "/images/stage-grandeur.jpg",
    metric: "60+ Custom Stage Structures Yearly",
  },
  {
    id: "chandeliers",
    number: "02",
    title: "Luxury Crystal Chandeliers",
    subtitle: "Suspended Brilliance & Candlelit Warmth",
    description:
      "From colossal tiered Bohemian crystal centerpieces to floating clouds of mogra and brass chandeliers, our lighting scenography casts an intimate, cinematic golden glow over every guest table.",
    highlights: [
      "Bespoke multi-tier Bohemian crystal & antique brass rigs",
      "Warm 2700K architectural pin-spotting for florals",
      "Suspended floral-and-crystal canopy engineering",
    ],
    image: "/images/chandeliers-orchids.jpg",
    metric: "14,000+ Hand-Strung Crystal Prisms",
  },
  {
    id: "floral-installations",
    number: "03",
    title: "Premium Floral Installations",
    subtitle: "Botanical Couture & Fragrant Heritage",
    description:
      "Our master florists sculpt monumental arches and suspended floral clouds pairing imported phalaenopsis orchids and Ecuadorian roses with fragrant Indian mogra, rajnigandha, and heirloom marigolds.",
    highlights: [
      "Fresh air-freighted blooms & local heritage temple florals",
      "Sculptural travertine & brushed brass botanical plinths",
      "Zero-foam sustainable hydration mechanics",
    ],
    image: "/images/floral-couture.jpg",
    metric: "2.5 Tons of Fresh Blooms Per Gala",
  },
  {
    id: "grand-celebrations",
    number: "04",
    title: "Grand Royal Celebrations",
    subtitle: "End-to-End Orchestration & Hospitality",
    description:
      "Beyond breathtaking aesthetics, we choreograph multi-day palace takeovers—from private charter arrivals and royal folk processions to seamless black-tie banquets for 150 to 1,500 guests.",
    highlights: [
      "Dedicated royal hospitality & VIP concierge desk",
      "Curated Sufi, classical, & celebrity entertainment production",
      "Precision timeline command across 4–5 celebration days",
    ],
    image: "/images/grand-celebration-gala.jpg",
    metric: "180+ Palace & Destination Weddings",
  },
];

export const SIGNATURE_CATEGORIES = [
  "All",
  "Royal Palace Weddings",
  "Modern Luxury Weddings",
  "Traditional Punjabi Weddings",
  "Rajasthani Weddings",
  "South Indian Weddings",
  "Destination Weddings",
  "Minimalist Floral Weddings",
  "Grand Celebrity-Style Weddings",
] as const;

export const SIGNATURE_WEDDINGS: SignatureWedding[] = [
  {
    id: "sig-udaipur",
    title: "The Lake Pichola Twilight Vows",
    couple: "Ananya & Devansh Singhania",
    category: "Royal Palace Weddings",
    location: "City Palace Courtyard, Udaipur",
    guestScale: "420 Guests",
    decorNote:
      "Hand-strung mogra curtains, floating brass urlis, and sandstone mandap bathed in twilight diyas.",
    image: "/images/udaipur-palace-mandap.jpg",
    spanClass: "md:col-span-7 md:row-span-2 min-h-[380px] md:min-h-[540px]",
  },
  {
    id: "sig-celebrity",
    title: "The Imperial Mirror & Gold Sangeet",
    couple: "Rhea & Kabir Malhotra",
    category: "Grand Celebrity-Style Weddings",
    location: "Mehrangarh Heritage Grounds, Jodhpur",
    guestScale: "650 Guests",
    decorNote:
      "Monumental gilded arch stage, 12 crystal chandeliers, and mirror-finish runway dance floor.",
    image: "/images/sangeet-rajasthan-stage.jpg",
    spanClass: "md:col-span-5 min-h-[320px]",
  },
  {
    id: "sig-punjabi",
    title: "Champagne Orchids & Anand Karaj Gala",
    couple: "Meher & Zorawar Gill",
    category: "Traditional Punjabi Weddings",
    location: "Taj Falaknuma & Private Estate, Chandigarh",
    guestScale: "520 Guests",
    decorNote:
      "Cascading white phalaenopsis reception arch beneath an antique Bohemian crystal crown.",
    image: "/images/couple-punjabi-reception.jpg",
    spanClass: "md:col-span-5 min-h-[360px]",
  },
  {
    id: "sig-south-indian",
    title: "Temple Teakwood & Kanjeevaram Muhurtham",
    couple: "Nandini & Karthik Subramanian",
    category: "South Indian Weddings",
    location: "Leela Palace Heritage Pavilion, Chennai",
    guestScale: "340 Guests",
    decorNote:
      "Carved Chettinad teakwood mandap draped in fresh jasmine garlands and glowing brass vilakkus.",
    image: "/images/couple-south-indian.jpg",
    spanClass: "md:col-span-4 min-h-[380px]",
  },
  {
    id: "sig-minimalist",
    title: "Sculptural Ivory & Travertine Conservatory",
    couple: "Tara & Arjun Mehta",
    category: "Minimalist Floral Weddings",
    location: "The Taj Mahal Palace Ballroom, Mumbai",
    guestScale: "260 Guests",
    decorNote:
      "Monochromatic botanical archways of garden roses, hydrangeas, and delphiniums on travertine plinths.",
    image: "/images/floral-couture.jpg",
    spanClass: "md:col-span-4 min-h-[380px]",
  },
  {
    id: "sig-rajasthani",
    title: "Sandstone Jharokha & Thousand-Diya Banquet",
    couple: "Padmini & Vikramaditya Rathore",
    category: "Rajasthani Weddings",
    location: "Umaid Heritage Fort Courtyard, Jodhpur",
    guestScale: "480 Guests",
    decorNote:
      "Three-tiered mogra floral chandeliers and 1,200 hand-lit brass diyas lining carved ramparts.",
    image: "/images/jodhpur-fort-diyas.jpg",
    spanClass: "md:col-span-4 min-h-[380px]",
  },
  {
    id: "sig-modern",
    title: "Obsidian Mirror & Gilded Ballroom Reception",
    couple: "Sanaaya & Vivaan Kapoor",
    category: "Modern Luxury Weddings",
    location: "The Oberoi Grand Ballroom, New Delhi",
    guestScale: "550 Guests",
    decorNote:
      "Curved architectural stage, black marble candlelit aisle, and cascading chandelier constellation.",
    image: "/images/stage-grandeur.jpg",
    spanClass: "md:col-span-7 min-h-[360px]",
  },
  {
    id: "sig-destination",
    title: "Golden Marigold Heritage Courtyard",
    couple: "Kiara & Siddharth Nair",
    category: "Destination Weddings",
    location: "Rambagh Heritage Wing, Jaipur",
    guestScale: "300 Guests",
    decorNote:
      "Sunlit sandstone arches dressed in marigold cascades, mogra tassels, and hammered brass urlis.",
    image: "/images/haldi-mehendi-courtyard.jpg",
    spanClass: "md:col-span-5 min-h-[360px]",
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "udaipur",
    name: "Udaipur",
    title: "Udaipur – Royal Palace Weddings",
    subtitle: "Floating marble palaces, lakeside sunset mandaps & royal boat baraats.",
    venues: "Taj Lake Palace · The Oberoi Udaivilas · City Palace",
    bestSeason: "October – March",
    image: "/images/udaipur-palace-mandap.jpg",
  },
  {
    id: "jaipur",
    name: "Jaipur",
    title: "Jaipur – Heritage & Royal Celebrations",
    subtitle: "Pink City grandeur, Mughal gardens & regal elephant-procession courtyards.",
    venues: "Rambagh Palace · Fairmont Jaipur · Samode Palace",
    bestSeason: "October – March",
    image: "/images/haldi-mehendi-courtyard.jpg",
  },
  {
    id: "jodhpur",
    name: "Jodhpur",
    title: "Jodhpur – Grand Fort Weddings",
    subtitle: "Dramatic cliffside forts glowing with thousand diyas & royal folk symphonies.",
    venues: "Umaid Bhawan Palace · Mehrangarh Fort · RAAS",
    bestSeason: "November – February",
    image: "/images/jodhpur-fort-diyas.jpg",
  },
  {
    id: "goa",
    name: "Goa",
    title: "Goa – Beachside Wedding Experiences",
    subtitle: "Golden-hour oceanfront mandaps, tropical botanical canopies & barefoot luxury.",
    venues: "Taj Fort Aguada · W Goa · Alila Diwa",
    bestSeason: "November – March",
    image: "/images/floral-couture.jpg",
  },
  {
    id: "kerala",
    name: "Kerala",
    title: "Kerala – Backwater & Nature Weddings",
    subtitle: "Serene lagoon pavilions, temple vilakku glow & emerald palm horizons.",
    venues: "Kumarakom Lake Resort · Taj Bekal · Grand Hyatt Bolgatty",
    bestSeason: "September – March",
    image: "/images/couple-south-indian.jpg",
  },
  {
    id: "jim-corbett",
    name: "Jim Corbett",
    title: "Jim Corbett – Luxury Resort Weddings",
    subtitle: "Misty Himalayan foothills, riverside lawns & intimate starlit celebrations.",
    venues: "Taj Corbett Resort & Spa · Jim's Jungle Retreat · Aahana",
    bestSeason: "October – April",
    image: "/images/chandeliers-orchids.jpg",
  },
  {
    id: "international",
    name: "International",
    title: "International Destinations – Exclusive Global Celebrations",
    subtitle: "Lake Como villas, Dubai desert palaces, Tuscany & royal Thailand estates.",
    venues: "Villa Balbiano · Emirates Palace · Amanpuri Phuket",
    bestSeason: "Year-Round Bespoke",
    image: "/images/grand-celebration-gala.jpg",
  },
];

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    id: "concepts",
    title: "Customized Wedding Concepts",
    description:
      "No templates—every celebration begins as a blank architectural canvas tailored to your heritage, aesthetic, and personal story.",
    iconName: "Sparkles",
  },
  {
    id: "team",
    title: "Experienced Planning Team",
    description:
      "Senior creative directors, structural architects, and hospitality leads with over a decade of executing 180+ palace weddings.",
    iconName: "Users",
  },
  {
    id: "vendors",
    title: "Trusted Vendor Network",
    description:
      "Direct access to India's finest master florists, celebrity artists, Michelin-trained caterers, and heritage palace custodians.",
    iconName: "ShieldCheck",
  },
  {
    id: "decor",
    title: "Premium Decor & Styling",
    description:
      "In-house fabrication ateliers crafting bespoke stages, Bohemian crystal rigs, and museum-grade floral sculptures.",
    iconName: "Crown",
  },
  {
    id: "budget",
    title: "Budget Management",
    description:
      "Transparent milestone-driven financial stewardship ensuring maximum visual impact and zero hidden surprises.",
    iconName: "Wallet",
  },
  {
    id: "coordination",
    title: "Seamless Coordination",
    description:
      "Precision backstage orchestration across flights, luxury fleets, hotel check-ins, and multi-venue ritual timelines.",
    iconName: "Compass",
  },
  {
    id: "detail",
    title: "Attention to Every Detail",
    description:
      "From hand-calligraphed welcome hampers to the exact petal tone of your varmala, every micro-touchpoint is curated.",
    iconName: "Gem",
  },
  {
    id: "stress-free",
    title: "Stress-Free Wedding Experience",
    description:
      "Be a guest at your own celebration—our shadow concierge teams absorb every logistical complexity quietly behind the scenes.",
    iconName: "HeartHandshake",
  },
];

export const PLANNING_PROCESS: ProcessStep[] = [
  {
    step: "01",
    title: "DISCOVER",
    description:
      "Understand your dreams, preferences and wedding vision through intimate family conversations and mood curation.",
    deliverable: "Vision Brief & Destination Shortlist",
  },
  {
    step: "02",
    title: "DESIGN",
    description:
      "Create a customized wedding concept and visual theme with bespoke 3D stage renders, chandelier maps, and floral palettes.",
    deliverable: "3D Architectural Lookbook & Storyboard",
  },
  {
    step: "03",
    title: "PLAN",
    description:
      "Coordinate venues, vendors, decor fabrication, guest hospitality, logistics and multi-day ritual celebrations seamlessly.",
    deliverable: "Master Production Schedule & RSVPs",
  },
  {
    step: "04",
    title: "CELEBRATE",
    description:
      "Execute every detail on-site with precision command and make your wedding truly unforgettable for generations.",
    deliverable: "24/7 White-Glove On-Site Direction",
  },
];

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Wedding Decor",
  "Haldi",
  "Mehendi",
  "Sangeet",
  "Mandap",
  "Reception",
  "Destination Weddings",
];

export const GALLERY_ITEMS: GalleryPhoto[] = [
  {
    id: "gal-1",
    title: "Gilded Ballroom Stage & Candlelit Runway",
    category: "Wedding Decor",
    venue: "The Oberoi Grand Ballroom, New Delhi",
    description:
      "Curved hand-leafed gold arches, black marble mirror walkway, and 400 pillar candles under Bohemian chandeliers.",
    image: "/images/stage-grandeur.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-2",
    title: "Sunlit Marigold & Brass Urli Courtyard",
    category: "Haldi",
    venue: "Rambagh Heritage Wing, Jaipur",
    description:
      "Cascading heirloom marigolds, fragrant mogra tassels, and hand-hammered brass urlis filled with rose petals.",
    image: "/images/haldi-mehendi-courtyard.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-3",
    title: "Pastel Silk & Jasmine Mehendi Lounge",
    category: "Mehendi",
    venue: "Samode Palace Gardens, Jaipur",
    description:
      "Blush organza canopies, carved teakwood diwans, and artisan floral rangoli under sandstone colonnades.",
    image: "/images/haldi-mehendi-courtyard.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-4",
    title: "Royal Rajasthan Fort Sangeet Arena",
    category: "Sangeet",
    venue: "Mehrangarh Grounds, Jodhpur",
    description:
      "Monumental gold and mirror stage surrounded by colossal crystal chandeliers and a reflective champagne dance floor.",
    image: "/images/sangeet-rajasthan-stage.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-5",
    title: "Lake Pichola Twilight Mandap",
    category: "Mandap",
    venue: "City Palace Promenade, Udaipur",
    description:
      "Carved sandstone pavilion draped in 12,000 mogra strings, crimson roses, and floating water-bowl diyas.",
    image: "/images/udaipur-palace-mandap.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-6",
    title: "Imperial Candelabra Black-Tie Banquet",
    category: "Reception",
    venue: "Taj Falaknuma Palace, Hyderabad",
    description:
      "Mirrored banquet tables dressed with towering gold candelabras, ivory floral runners, and tiered crystal lighting.",
    image: "/images/grand-celebration-gala.jpg",
    aspect: "landscape",
  },
  {
    id: "gal-7",
    title: "Orchid Cloud & Bohemian Chandelier Canopy",
    category: "Wedding Decor",
    venue: "Taj Lands End Conservatory, Mumbai",
    description:
      "Suspended clouds of white phalaenopsis orchids intertwined with warm amber fairy lights and crystal cascades.",
    image: "/images/chandeliers-orchids.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-8",
    title: "Jodhpur Heritage Jharokha Night Gala",
    category: "Destination Weddings",
    venue: "Umaid Heritage Courtyard, Jodhpur",
    description:
      "Illuminated sandstone ramparts lined with brass diyas and suspended mogra floral chandeliers.",
    image: "/images/jodhpur-fort-diyas.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-9",
    title: "Travertine & Ivory Botanical Archway",
    category: "Wedding Decor",
    venue: "Four Seasons Pavilion, Bengaluru",
    description:
      "Asymmetrical couture installation of ivory garden roses, delphiniums, and baby's breath clouds.",
    image: "/images/floral-couture.jpg",
    aspect: "portrait",
  },
  {
    id: "gal-10",
    title: "Punjabi Evening Reception Entrance",
    category: "Reception",
    venue: "Private Heritage Estate, Chandigarh",
    description:
      "Grand floral arch of white orchids and champagne roses framing the couple's formal reception walk.",
    image: "/images/couple-punjabi-reception.jpg",
    aspect: "portrait",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-1",
    couple: "Aarav & Meher Oberoi",
    weddingTitle: "3-Day Royal Palace Wedding",
    location: "Taj Lake Palace & City Palace, Udaipur",
    quote:
      "When we walked into our Sangeet courtyard and saw the crystal chandeliers suspended above the sandstone arches, we were speechless. Unique Wedding Planner didn't just plan our wedding—they turned our childhood fairytale into living architecture while keeping both families completely relaxed.",
    image: "/images/couple-royal-crimson.jpg",
  },
  {
    id: "test-2",
    couple: "Nandini & Karthik Iyer",
    weddingTitle: "Traditional South Indian Muhurtham & Reception",
    location: "The Leela Palace, Chennai",
    quote:
      "Every single detail—from the fragrance of fresh mogra strands around the carved teakwood mandap to the seamless hospitality for 340 guests flying in from four continents—felt effortless, deeply respectful of our traditions, and breathtakingly grand.",
    image: "/images/couple-south-indian.jpg",
  },
  {
    id: "test-3",
    couple: "Rhea & Zorawar Gill",
    weddingTitle: "Punjabi Heritage & Grand Ballroom Gala",
    location: "Rambagh Palace, Jaipur",
    quote:
      "Their stage design and floral team are unmatched in India. Our guests are still talking about the mirrored aisle, the thousand-diya courtyard dinner, and how warm and calm the entire team remained at 3 AM.",
    image: "/images/couple-punjabi-reception.jpg",
  },
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "ig-1",
    caption: "Twilight vows framed in mogra jasmine & lake reflections. #UdaipurPalaceWedding",
    category: "Mandap Architecture",
    likes: "4.8k",
    image: "/images/udaipur-palace-mandap.jpg",
  },
  {
    id: "ig-2",
    caption: "14,000 Bohemian crystal prisms meets cascading white phalaenopsis clouds.",
    category: "Chandelier Scenography",
    likes: "6.2k",
    image: "/images/chandeliers-orchids.jpg",
  },
  {
    id: "ig-3",
    caption: "Crimson zardozi & candlelit heritage arches at golden hour.",
    category: "Royal Couple",
    likes: "5.4k",
    image: "/images/couple-royal-crimson.jpg",
  },
  {
    id: "ig-4",
    caption: "A golden Sangeet floor reflecting sandstone arches and crystal radiance.",
    category: "Sangeet Stage",
    likes: "7.1k",
    image: "/images/sangeet-rajasthan-stage.jpg",
  },
  {
    id: "ig-5",
    caption: "Marigold & brass urlis welcoming a sunlit Haldi morning in Jaipur.",
    category: "Haldi Decor",
    likes: "3.9k",
    image: "/images/haldi-mehendi-courtyard.jpg",
  },
  {
    id: "ig-6",
    caption: "Twelve hundred hand-lit brass diyas beneath Jodhpur's royal jharokhas.",
    category: "Fort Celebration",
    likes: "5.9k",
    image: "/images/jodhpur-fort-diyas.jpg",
  },
];
