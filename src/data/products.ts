export type ProductCategory = "Hats" | "Shirts" | "Arm Sleeves" | "Divot Tools";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  tagline: string;
  description: string;
  detailsNote: string;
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
    price: 38,
    image: "/images/hat.jpg",
    tagline: "Structured 5-panel performance crown with braided fairway rope.",
    description:
      "Our signature course cap. Built with water-repellent technical poly, a crisp emerald braided rope, and low-profile tonal HB crest embroidery.",
    detailsNote: "Ships within 2 to 3 business days",
    sizes: ["OSFA", "S/M", "L/XL"],
    colorways: ["Obsidian / Emerald", "Chalk / Obsidian"],
    specs: [
      "Structured 5-panel mid-crown silhouette",
      "Moisture-wicking interior sweatband",
      "Laser-perforated back panels for airflow",
      "Adjustable back closure for a locked-in fit",
    ],
    badge: "Bestseller",
  },
  {
    id: "hb-fairway-polo",
    name: "Fairway Performance Polo",
    category: "Shirts",
    price: 74,
    image: "/images/polo.jpg",
    tagline: "Athletic 4-way stretch technical knit with structured blade collar.",
    description:
      "Our flagship tour polo. Engineered for full swing mobility with breathable micro-perforated jacquard fabric and matte black snap placket.",
    detailsNote: "Ships within 2 to 3 business days",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colorways: ["Tour Emerald", "Matte Obsidian"],
    specs: [
      "88% recycled polyester / 12% elastane 4-way stretch",
      "UPF 50+ sun protection and anti-odor finish",
      "Stay-flat structured collar that holds shape all 18",
      "Athletic tour fit through the shoulders and chest",
    ],
    badge: "New",
  },
  {
    id: "hb-clubhouse-tee",
    name: "Clubhouse Heavyweight Tee",
    category: "Shirts",
    price: 44,
    image: "/images/tee.jpg",
    tagline: "280gsm combed cotton boxy fit for range sessions and off-course.",
    description:
      "Our lifestyle tee. Cut in a relaxed modern athletic block with heavyweight chalk cotton and minimalist architectural golf crest print.",
    detailsNote: "Ships within 2 to 3 business days",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colorways: ["Chalk White", "Deep Fairway"],
    specs: [
      "280gsm 100% ring-spun combed cotton",
      "Thick ribbed collar with reinforced shoulder seams",
      "Relaxed modern drape built for range to clubhouse",
      "Garment-washed for a soft, broken-in feel",
    ],
    badge: "New",
  },
  {
    id: "hb-uv-arm-sleeves",
    name: "UV Compression Arm Sleeves",
    category: "Arm Sleeves",
    price: 28,
    image: "/images/sleeves.jpg",
    tagline: "UPF 50+ cooling knit pair with silicone upper grip band.",
    description:
      "Sun-shield compression sleeves. Lightweight cooling yarn keeps arms protected during hot afternoon rounds without restricting your takeaway.",
    detailsNote: "Ships within 2 to 3 business days",
    sizes: ["S/M", "L/XL"],
    colorways: ["Obsidian / Volt", "Chalk / Emerald"],
    specs: [
      "Sold as a matched left and right pair",
      "UPF 50+ cooling nylon-spandex compression knit",
      "No-slip micro-silicone bicep grip strip",
      "Four-way stretch that moves with your swing",
    ],
    badge: "New",
  },
  {
    id: "hb-milled-divot-tool",
    name: "Milled Switchblade Divot Tool",
    category: "Divot Tools",
    price: 34,
    image: "/images/divot.jpg",
    tagline: "CNC-anodized aluminum repair tool with magnetic ball marker.",
    description:
      "Our pocket hardware. Precision-milled matte black chassis with a spring-loaded switchblade fork and flush magnetic ball marker.",
    detailsNote: "Ships within 2 to 3 business days",
    sizes: ["Standard + Marker"],
    colorways: ["Anodized Black / Emerald", "Brushed Slate / Volt"],
    specs: [
      "6061-T6 CNC-milled anodized aluminum body",
      "Push-button folding dual-prong stainless fork",
      "Recessed neodymium magnetic ball marker included",
      "Pocket clip for easy access on every hole",
    ],
    badge: "Bestseller",
  },
];
