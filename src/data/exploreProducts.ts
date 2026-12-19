
export type ExploreProduct = {
  id: number;
  name: string;
  creator: string;
  category: string;
  software: string;
  fileType: string;
  price: number;
  rating: number;
  purchaseCount: number;
  image: string;
  createdAt: string;
};

export const exploreProducts: ExploreProduct[] = [
  {
    id: 1,
    name: "Modern Dashboard UI Kit",
    creator: "DesignCraft",
    category: "UI Kits",
    software: "Figma",
    fileType: "FIG",
    price: 29,
    rating: 4.9,
    purchaseCount: 245,
    image: "https://placehold.co/600x400/e9e5ff/312e81?text=Dashboard+UI+Kit",
    createdAt: "2026-12-10",
  },
  {
    id: 2,
    name: "Creative Portfolio Template",
    creator: "PixelStudio",
    category: "Templates",
    software: "Figma",
    fileType: "FIG",
    price: 24,
    rating: 4.8,
    purchaseCount: 198,
    image: "https://placehold.co/600x400/ede9fe/5b21b6?text=Portfolio+Template",
    createdAt: "2026-12-05",
  },
  {
    id: 3,
    name: "Social Media Graphics Pack",
    creator: "CreativeHub",
    category: "Graphics",
    software: "Photoshop",
    fileType: "PSD",
    price: 19,
    rating: 4.7,
    purchaseCount: 176,
    image: "https://placehold.co/600x400/f3e8ff/7e22ce?text=Graphics+Pack",
    createdAt: "2026-11-20",
  },
  {
    id: 4,
    name: "E-commerce Website Template",
    creator: "WebMaster",
    category: "Templates",
    software: "HTML",
    fileType: "HTML",
    price: 35,
    rating: 4.9,
    purchaseCount: 154,
    image: "https://placehold.co/600x400/e0e7ff/3730a3?text=Ecommerce+Template",
    createdAt: "2026-12-15",
  },
  {
    id: 5,
    name: "Mobile App UI Collection",
    creator: "UIFactory",
    category: "UI Kits",
    software: "Figma",
    fileType: "FIG",
    price: 27,
    rating: 4.8,
    purchaseCount: 132,
    image: "https://placehold.co/600x400/f5f3ff/6d28d9?text=Mobile+UI+Kit",
    createdAt: "2026-11-28",
  },
  {
    id: 6,
    name: "Developer Portfolio Source Code",
    creator: "CodeMaster",
    category: "Source Code",
    software: "Next.js",
    fileType: "ZIP",
    price: 39,
    rating: 5.0,
    purchaseCount: 121,
    image: "https://placehold.co/600x400/e0e7ff/312e81?text=Source+Code",
    createdAt: "2026-10-15",
  },
  {
    id: 7,
    name: "Premium SaaS Dashboard",
    creator: "DesignCraft",
    category: "UI Kits",
    software: "Figma",
    fileType: "FIG",
    price: 39,
    rating: 4.9,
    purchaseCount: 245,
    image: "https://placehold.co/600x400/e9e5ff/312e81?text=SaaS+Dashboard",
    createdAt: "2026-12-18",
  },
  {
    id: 8,
    name: "Ultimate Icon Collection",
    creator: "CreativeHub",
    category: "Graphics",
    software: "Illustrator",
    fileType: "AI",
    price: 15,
    rating: 4.7,
    purchaseCount: 176,
    image: "https://placehold.co/600x400/f3e8ff/7e22ce?text=Icon+Collection",
    createdAt: "2026-12-01",
  },
];
