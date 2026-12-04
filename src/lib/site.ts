// Heaven & Eve Coffee Café — brand constants
// All facts verified via public web search (Instagram bio, review sites).
// Anything unknown is left as a clearly-marked placeholder.

export const site = {
  name: "HEAVEN & EVE",
  fullLegalName: "Heaven & Eve Coffee Café",
  tagline: "Heaven and Eve sent us down to build a playground in your mouth.",
  description:
    "An intimate coffee and lifestyle destination on the Lagos mainland — slow mornings, good conversations, and coffee worth staying for.",
  // Verified via Instagram bio + multiple review sources
  location: {
    line1: "2b Doyin Omololu Street",
    line2: "off Demurin Street, Alapere",
    district: "Ketu, Kosofe",
    city: "Lagos",
    postalCode: "100244",
    country: "Nigeria",
  },
  // Hours verified via Instagram bio + italawa.com.ng + Google review sources.
  // Some sources differ on Sunday close time; we use the Instagram bio as primary.
  hours: [
    { day: "Monday", note: "Closed" },
    { day: "Tuesday", time: "8:30 AM — 10:00 PM" },
    { day: "Wednesday", time: "8:30 AM — 10:00 PM" },
    { day: "Thursday", time: "8:30 AM — 10:00 PM" },
    { day: "Friday", time: "8:30 AM — 10:00 PM" },
    { day: "Saturday", time: "8:30 AM — 10:00 PM" },
    { day: "Sunday", time: "12:00 PM — 11:00 PM" },
  ],
  // Verified average spend per person — NOT per-item prices
  averageSpendNote: "Average spend per person from ₦2,500",
  contact: {
    whatsapp: "", // To be supplied by Heaven & Eve team
    email: "", // To be supplied by Heaven & Eve team
  },
  social: {
    instagram: "https://www.instagram.com/heavenandevecoffeecafe/",
    instagramHandle: "@heavenandevecoffeecafe",
    x: "https://x.com/heavenandeveCC",
    xHandle: "@heavenandeveCC",
  },
  maps: {
    // Google Maps search query (no fixed place ID verified)
    directions:
      "https://www.google.com/maps/search/?api=1&query=Heaven+%26+Eve+Coffee+Cafe+2b+Doyin+Omololu+Street+Alapere+Ketu+Lagos",
  },
} as const;

export type Site = typeof site;
