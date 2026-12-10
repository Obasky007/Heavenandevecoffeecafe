// Heaven & Eve Coffee Café — brand constants
// Verify operating details with the business before publishing changes to them.

export const site = {
  url: "https://heavenandevecafe.vercel.app",
  name: "HEAVEN & EVE",
  fullLegalName: "Heaven & Eve Coffee Café",
  tagline: "Heaven and Eve sent us down to build a playground in your mouth.",
  description:
    "An intimate coffee and lifestyle destination on the Lagos mainland — slow mornings, good conversations, and coffee worth staying for.",
  location: {
    line1: "2b Doyin Omololu Street",
    line2: "off Demurin Street, Alapere",
    district: "Ketu, Kosofe",
    city: "Lagos",
    postalCode: "100244",
    country: "Nigeria",
  },
  hours: [
    { day: "Monday", note: "Closed" },
    { day: "Tuesday", time: "8:30 AM — 10:00 PM" },
    { day: "Wednesday", time: "8:30 AM — 10:00 PM" },
    { day: "Thursday", time: "8:30 AM — 10:00 PM" },
    { day: "Friday", time: "8:30 AM — 10:00 PM" },
    { day: "Saturday", time: "8:30 AM — 10:00 PM" },
    { day: "Sunday", time: "12:00 PM — 11:00 PM" },
  ],
  contact: {
    whatsapp: "2347033637329",
    phone: "2347033637329",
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
