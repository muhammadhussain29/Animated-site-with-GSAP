import { asset } from "@/lib/asset";

export const NAV_LINKS = ["Projects", "Expertise", "The team", "Contact"];

export const LOADER_IMAGES = Array.from({ length: 9 }, (_, idx) => ({
  id: idx + 1,
  src: asset(`loader-${idx + 1}-removebg-preview.png`),
}));

export const PARTNER_LOGOS = Array.from({ length: 24 }, (_, idx) => ({
  id: idx + 1,
  src: asset(`part-${idx + 1}.svg`),
}));

export const EXPERTISE_COLUMNS = [
  {
    title: "STRATEGY & IDEAS",
    items: [
      "Positioning",
      "Brand platform",
      "Digital strategy",
      "Social strategy",
      "Content Marketing",
    ],
  },
  {
    title: "BRAND IDENTITY",
    items: [
      "Logo",
      "Graphic identity",
      "graphical charter",
      "Editorial charter",
      "Content creation",
      "Social media guidelines",
    ],
  },
  {
    title: "DIGITAL EXPERIENCE",
    items: [
      "UI design",
      "Audit and UX design",
      "Showcase site",
      "E-commerce site",
      "Web application",
      "Mobile app",
    ],
  },
];
