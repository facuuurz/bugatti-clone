import type { ModelCard, MaisonCard, FooterColumn, LiveCard } from "@/types/content";

export const models: ModelCard[] = [
  {
    slug: "tourbillon",
    name: "Tourbillon",
    eyebrow: "Timeless elegance and speed",
    href: "/en/models/tourbillon",
    wordmark: "/logos/tourbillon.png",
    image: "/images/card-tourbillon.jpg",
    video: "/videos/tourbillon.mp4",
  },
  {
    slug: "w16-mistral",
    name: "W16 Mistral",
    eyebrow: "Inspired by a legendary Wind",
    href: "/en/models/w16-mistral",
    wordmark: "/logos/mistral.png",
    image: "/images/card-w16mistral.jpg",
    video: "/videos/w16mistral.mp4",
  },
  {
    slug: "bolide",
    name: "Bolide",
    eyebrow: "La Pur Sang Des Automobiles",
    href: "/en/models/bolide",
    wordmark: "/logos/bolide.png",
    image: "/images/card-bolide.jpg",
    video: "/videos/bolide.mp4",
  },
  {
    slug: "chiron",
    name: "Chiron",
    eyebrow: "Facets Of Performance",
    href: "/en/models/chiron",
    wordmark: "/logos/chiron.png",
    image: "/images/card-chiron.jpg",
  },
  {
    slug: "divo",
    name: "Divo",
    eyebrow: "Modern Coachbuilding At Its Best",
    href: "/en/models/divo",
    wordmark: "/logos/divo.png",
    image: "/images/card-divo.jpg",
  },
  {
    slug: "centodieci",
    name: "Centodieci",
    eyebrow: "Reminiscence Of An Icon",
    href: "/en/models/centodieci",
    wordmark: "/logos/centodieci.png",
    image: "/images/card-centodieci.jpg",
  },
];

export const maisonCards: MaisonCard[] = [
  {
    title: "Discover BUGATTI",
    image: "/images/maison-discover.jpg",
    href: "/en/about/discover-bugatti",
    alt: "a group of cars are parked in front of a castle",
  },
  {
    title: "Our History",
    image: "/images/maison-history.jpg",
    href: "/en/classic-icons/historic-models",
    alt: "a blue car is driving down a road with trees in the background",
  },
  {
    title: "Careers at BUGATTI",
    image: "/images/maison-careers.jpg",
    href: "/en/about/careers",
    alt: "a woman wearing a molsystem shirt works on a car",
  },
];

export const liveCards: LiveCard[] = [
  { image: "/images/card-tourbillon.jpg", likes: "32K", comments: "152", isVideo: true },
  { image: "/images/card-chiron.jpg", likes: "95K", comments: "284", isVideo: false },
  { image: "/images/card-bolide.jpg", likes: "47K", comments: "121", isVideo: true },
  { image: "/images/card-divo.jpg", likes: "61K", comments: "203", isVideo: false },
];

export const footerColumns: FooterColumn[] = [
  {
    title: "Hyper Sports Cars",
    links: [
      { label: "TOURBILLON", href: "/en/models/tourbillon" },
      { label: "W16 MISTRAL", href: "/en/models/w16-mistral" },
      { label: "BOLIDE", href: "/en/models/bolide" },
      { label: "CHIRON", href: "/en/model-landing/chiron-models" },
      { label: "LA VOITURE NOIRE", href: "/en/models/la-voiture-noire" },
      { label: "DIVO", href: "/en/models/divo" },
      { label: "CENTODIECI", href: "/en/models/centodieci" },
    ],
  },
  {
    title: "La Marque",
    links: [
      { label: "Discover BUGATTI", href: "/en/about/discover-bugatti" },
      { label: "Careers", href: "/en/about/careers" },
      { label: "Newsroom", href: "https://newsroom.bugatti.com" },
      { label: "Classic Icons", href: "/en/classic-icons/overview" },
      { label: "Historic Models", href: "/en/classic-icons/historic-models" },
      { label: "Racing Legends", href: "/en/about/racing-legends" },
      { label: "Les Patrons", href: "/en/about/les-patrons" },
      { label: "La Maison Pur Sang", href: "/en/about/la-maison-pur-sang" },
      { label: "Sur Mesure", href: "/en/about/sur-mesure" },
      { label: "Dealer Finder", href: "/en/partners" },
      { label: "Contact", href: "/en/about/contact" },
    ],
  },
  {
    title: "Lifestyle",
    links: [
      { label: "Art of Living", href: "/en/lifestyle/art-of-living" },
      { label: "Apparel & Accessories", href: "/en/lifestyle/apparel-accessories" },
      { label: "Watches & Jewellery", href: "/en/lifestyle/watches-jewellery" },
      { label: "Collectibles & Model Cars", href: "/en/lifestyle/collectibles-model-cars" },
      { label: "Store", href: "https://bugatti.store" },
    ],
  },
  {
    title: "Customer Service",
    links: [
      { label: "Individual Service and Contact", href: "/en/customer-service/overview" },
      { label: "Maintenance", href: "/en/customer-service/maintenance" },
      { label: "Service Partner Network", href: "/en/customer-service/service-partner-network" },
      { label: "Passeport Tranquillité", href: "/en/customer-service/passeport-tranquillit" },
      { label: "Warranty", href: "/en/customer-service/warranty" },
      { label: "Roadside Assistance", href: "/en/customer-service/roadside-assistance" },
      { label: "Genuine Parts", href: "/en/customer-service/genuine-parts" },
      { label: "BUGATTI Accessories", href: "/en/customer-service/accessories" },
    ],
  },
];

export const legalLinks = [
  "Legal Notice",
  "Privacy Policy",
  "Cookie Policy",
  "Privacy Settings",
  "Compliance & Whistleblower",
  "Fuel Consumption",
  "Modern Slavery Statement",
  "Gender Equality Index",
];
