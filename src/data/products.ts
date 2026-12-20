export type ProductCategory = "Hats" | "Shirts" | "Arm Sleeves" | "Divot Tools";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  examplePrice: number;
  image: string;
  tagline: string;
  description: string;
  leadTimeNote: string;
  sizes: string[];
  colorways: string[];
  specs: string[];
  badge: string;
}

export const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Hats",
  "Shirts",
  "Arm Sleeves",
  "Divot Tools",
];

export const PRODUCTS: Product[] = [
  {
    id: "hb-tour-rope-cap",
    name: "Tour Rope Cap",
    category: "Hats",
    examplePrice: 38,
    image: "/images/hat.jpg",
    tagline: "Structured 5-panel performance crown with braided fairway rope.",
    description:
      "Placeholder design for Highbrid's signature course cap. Built with water-repellent technical poly, a crisp emerald braided rope, and low-profile tonal HB crest embroidery.",
    leadTimeNote: "Example lead time: 7 to 10 business days after order",
    sizes: ["OSFA", "S/M", "L/XL"],
    colorways: ["Obsidian / Emerald", "Chalk / Obsidian"],
    specs: [
      "Structured 5-panel mid-crown silhouette",
      "Moisture-wicking interior sweatband",
      "Laser-perforated back panels for airflow",
      "Made to order once your order is placed",
    ],
    badge: "Placeholder Design",
  },
  {
    id: "hb-fairway-polo",
    name: "Fairway Performance Polo",
    category: "Shirts",
    examplePrice: 74,
    image: "/images/polo.jpg",
    tagline: "Athletic 4-way stretch technical knit with structured blade collar.",
    description:
      "Placeholder design for Highbrid's flagship tour polo. Engineered for full swing mobility with breathable micro-perforated jacquard fabric and matte black snap placket.",
    leadTimeNote: "Example lead time: 8 to 12 business days after order",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colorways: ["Tour Emerald", "Matte Obsidian"],
    specs: [
      "88% recycled polyester / 12% elastane 4-way stretch",
      "UPF 50+ sun protection and anti-odor finish",
      "Stay-flat structured collar that holds shape all 18",
      "Made to order with zero deadstock inventory",
    ],
    badge: "Placeholder Design",
  },
  {
    id: "hb-clubhouse-tee",
    name: "Clubhouse Heavyweight Tee",
    category: "Shirts",
    examplePrice: 44,
    image: "/images/tee.jpg",
    tagline: "280gsm combed cotton boxy fit for range sessions and off-course.",
    description:
      "Placeholder design for Highbrid's lifestyle tee. Cut in a relaxed modern athletic block with heavyweight chalk cotton and minimalist architectural golf crest print.",
    leadTimeNote: "Example lead time: 7 to 10 business days after order",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colorways: ["Chalk White", "Deep Fairway"],
    specs: [
      "280gsm 100% ring-spun combed cotton",
      "Thick ribbed collar with reinforced shoulder seams",
      "Relaxed modern drape built for range to clubhouse",
      "Printed and finished to order",
    ],
    badge: "Placeholder Design",
  },
  {
    id: "hb-uv-arm-sleeves",
    name: "UV Compression Arm Sleeves",
    category: "Arm Sleeves",
    examplePrice: 28,
    image: "/images/sleeves.jpg",
    tagline: "UPF 50+ cooling knit pair with silicone upper grip band.",
    description:
      "Placeholder design for Highbrid's sun-shield compression sleeves. Lightweight cooling yarn keeps arms protected during hot afternoon rounds without restricting your takeaway.",
    leadTimeNote: "Example lead time: 7 to 10 business days after order",
    sizes: ["S/M", "L/XL"],
    colorways: ["Obsidian / Volt", "Chalk / Emerald"],
    specs: [
      "Sold as a matched left and right pair",
      "UPF 50+ cooling nylon-spandex compression knit",
      "No-slip micro-silicone bicep grip strip",
      "Crafted to order in small production runs",
    ],
    badge: "Placeholder Design",
  },
  {
    id: "hb-milled-divot-tool",
    name: "Milled Switchblade Divot Tool",
    category: "Divot Tools",
    examplePrice: 34,
    image: "/images/divot.jpg",
    tagline: "CNC-anodized aluminum repair tool with magnetic ball marker.",
    description:
      "Placeholder design for Highbrid's pocket hardware. Precision-milled matte black chassis with a spring-loaded switchblade fork and flush magnetic ball marker.",
    leadTimeNote: "Example lead time: 8 to 12 business days after order",
    sizes: ["Standard + Marker"],
    colorways: ["Anodized Black / Emerald", "Brushed Slate / Volt"],
    specs: [
      "6061-T6 CNC-milled anodized aluminum body",
      "Push-button folding dual-prong stainless fork",
      "Recessed neodymium magnetic ball marker included",
      "Produced to order for each batch",
    ],
    badge: "Placeholder Design",
  },
];
