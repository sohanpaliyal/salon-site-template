/**
 * ONE FILE TO EDIT PER CLIENT.
 * Change the values below (name, city, phone, rating, services, photos)
 * and the whole site, SEO tags and Google business schema update with it.
 * The address, phone, hours, prices, reviews and photos below are DEMO values:
 * replace them with the client's real details before showing or going live.
 */

export type Service = {
  title: string;
  description: string;
  price: string; // e.g. "From ₹499". Leave "" to hide.
  image?: string; // path in /public, e.g. "/images/haircut.jpg"
};

export type Review = { quote: string; author: string };

/** Free-licence demo photo from Unsplash. Swap for the client's own photos. */
const u = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export const business = {
  name: "Glow",
  nameSuffix: ".salon", // small text after the logo name; "" to hide
  category: "Beauty salon",
  city: "Jaipur",
  address: "24, Ashok Marg, C-Scheme",
  postalCode: "302001",
  country: "IN",

  phone: "+91 98765 43210", // shown on the site
  whatsapp: "919876543210", // digits only, with country code
  whatsappMessage: "Hi! I'd like to book an appointment.",

  rating: "4.9",
  reviewCount: "1,200",
  googleReviewsUrl: "https://www.google.com/maps/search/?api=1&query=Glow+salon+Jaipur", // link to the Google listing
  instagram: "", // full URL, or "" to hide

  hours: [
    { days: "Mon – Sat", time: "10:00 AM – 8:30 PM" },
    { days: "Sunday", time: "11:00 AM – 7:00 PM" },
  ],

  hero: {
    heading: "Look Good, Feel Good, Repeat.",
    subheading:
      "{city}'s favourite salon for hair, skin and nails, trusted by {reviews}+ happy clients.",
    badge: "Hair, skin, nails and bridal",
    avatars: [
      u("photo-1580489944761-15a19d654956"),
      u("photo-1494790108377-be9c29b29330"),
      u("photo-1604072366595-e75dc92d6bdc"),
    ],
    images: {
      left: u("photo-1629397685944-7073f5589754"), // or a local file: "/images/hero-left.jpg"
      center: u("photo-1544005313-94ddf0286df2"),
      right: u("photo-1633681926022-84c23e8cb2d6"),
    },
  },

  services: [
    {
      title: "Haircut & Styling",
      description: "Precision cuts, blow-dry and styling for every hair type.",
      price: "From ₹499",
      image: u("photo-1634449571010-02389ed0f9b0"),
    },
    {
      title: "Colour & Highlights",
      description: "Global colour, balayage and highlights with ammonia-free options.",
      price: "From ₹1,999",
      image: u("photo-1580618672591-eb180b1a973f"),
    },
    {
      title: "Facials & Skin",
      description: "Clean-ups, glow facials and treatments for oily, dry and combination skin.",
      price: "From ₹1,299",
      image: u("photo-1552693673-1bf958298935"),
    },
    {
      title: "Nails & Bridal",
      description: "Manicure, pedicure, nail art and complete bridal packages.",
      price: "From ₹699",
      image: u("photo-1632345031435-8727f6897d53"),
    },
  ] as Service[],

  trustStatement:
    "Certified stylists, sterilised tools and premium brands, so every visit feels like a treat.",

  experience: {
    heading: "Your visit, done right",
    image: u("photo-1647462741268-e5724e5886c0"),
    points: [
      "A free consultation before every service",
      "Products matched to your hair and skin type",
      "Fresh towels and sterilised tools for every client",
      "Easy booking on WhatsApp, no waiting",
      "Aftercare tips so your look lasts longer",
    ],
  },

  // DEMO review. Paste 1–3 real reviews from the client's Google listing
  // (or set to [] to show the rating only). Never publish made-up reviews on a live site.
  reviews: [
    {
      quote:
        "Best salon experience I've had in years. The stylist actually listened, the place is spotless and my colour came out exactly how I wanted.",
      author: "Priya S.",
    },
  ] as Review[],

  seo: {
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com", // the live URL, used for sitemap & canonical (set by CI)
    title: "{name} | Best salon in {city}",
    description:
      "{name} in {city}: haircuts, colour, facials, nails and bridal makeup. Rated {rating}★ by {reviews}+ clients. Book on WhatsApp.",
  },
};

/** Replaces {name} {city} {rating} {reviews} in any text from the config. */
export function fill(text: string): string {
  return text
    .replaceAll("{name}", business.name)
    .replaceAll("{city}", business.city)
    .replaceAll("{rating}", business.rating)
    .replaceAll("{reviews}", business.reviewCount);
}

export function whatsappLink(message = business.whatsappMessage): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function telLink(): string {
  return `tel:${business.phone.replace(/[^\d+]/g, "")}`;
}
