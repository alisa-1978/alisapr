export type WorkItem = {
  name: string;
  category: string;
  description: string;
  tags: string[];
  result?: string;
  url?: string;
  image?: string;
};

/** Selected web development projects shown on the Website Development page. */
export const webWork: WorkItem[] = [
  {
    name: "Zana Motorcycles",
    category: "E-commerce & retail",
    description: "A premium motorcycle-accessories store with a custom admin portal and backend that tracks orders, payments and where every visitor comes from.",
    tags: ["Storefront", "Admin portal & APIs", "Node.js · AWS"],
    result: "₹1 Cr+ revenue processed",
    url: "https://www.zanamotorcycles.com/",
    image: "/images/work/zana-motorcycles.webp",
  },
  {
    name: "VINI IAS",
    category: "Education & ed-tech",
    description: "An end-to-end learning platform for UPSC, BPSC and State PCS aspirants: live and recorded courses, test series and Hindi/English notes, with an AI study companion that answers doubts by text, voice or photo.",
    tags: ["Razorpay payments", "Admin panel", "AI study companion", "SEO · AEO · GEO"],
    result: "10 lakh+ hours of live learning",
    url: "https://www.viniias.com/",
    image: "/images/work/vini-ias.webp",
  },
  {
    name: "Medra Finvest",
    category: "Financial services",
    description: "A bonds and fixed-income investment website connected to email, WhatsApp and spreadsheet workflows, so every lead is captured and followed up fast.",
    tags: ["Marketing website", "Lead automation", "Spreadsheet sync"],
    url: "https://medrafin.in/",
    image: "/images/work/medra-finvest.webp",
  },
  {
    name: "Ember & Oak Interiors",
    category: "Interiors & real estate · concept",
    description: "Clients tour a furnished 3D home before it's built: scroll room by room, switch finishes and lighting, see prices, get an instant budget range and book a consultation.",
    tags: ["3D walkthrough", "Live finish controls", "Cost estimator", "Booking"],
    url: "https://interior-ember-oak.vercel.app/",
    image: "/images/work/ember-oak.webp",
  },
  {
    name: "KILN Collective",
    category: "Arts & creative",
    description: "A website for a Mumbai studio space and artist collective, with an interactive 3D hero, rooms bookable by the hour, an artist roster and a brief-to-booking enquiry flow.",
    tags: ["Interactive 3D hero", "Room booking", "Artist profiles"],
    url: "https://kiln-artist-studio.vercel.app/",
    image: "/images/work/kiln-collective.webp",
  },
  {
    name: "Arcanum",
    category: "Books, media & AI",
    description: "An infinite 3D library you can walk through, with an AI librarian in English or Hindi, by voice or text, that finds books, previews them and recommends what to read next.",
    tags: ["Interactive 3D world", "AI librarian", "Voice · English & Hindi"],
    url: "https://arcanum-verse.vercel.app/",
    image: "/images/work/arcanum.webp",
  },
  {
    name: "Enterprise banking platforms",
    category: "Banking · under NDA",
    description: "Customer-facing web journeys for large, regulated banking platforms, built for security, high traffic and compliance. Client details are confidential.",
    tags: ["Secure journeys", "Performance at scale", "Security hardening"],
  },
];
