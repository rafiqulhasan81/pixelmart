
export type Product = {
  id: number;
  name: string;
  creator: string;
  category: string;
  price: number;
  rating: number;
  image: string;
};

export const featuredProducts: Product[] = [
  {
    id: 1,
    name: "Modern Dashboard UI Kit",
    creator: "DesignCraft",
    category: "UI Kits",
    price: 29,
    rating: 4.9,
    image: "https://placehold.co/600x400/e9e5ff/312e81?text=Dashboard+UI+Kit",
  },
  {
    id: 2,
    name: "Creative Portfolio Template",
    creator: "PixelStudio",
    category: "Templates",
    price: 24,
    rating: 4.8,
    image: "https://placehold.co/600x400/ede9fe/5b21b6?text=Portfolio+Template",
  },
  {
    id: 3,
    name: "Social Media Graphics Pack",
    creator: "CreativeHub",
    category: "Graphics",
    price: 19,
    rating: 4.7,
    image: "https://placehold.co/600x400/f3e8ff/7e22ce?text=Graphics+Pack",
  },
  {
    id: 4,
    name: "E-commerce Website Template",
    creator: "WebMaster",
    category: "Templates",
    price: 35,
    rating: 4.9,
    image: "https://placehold.co/600x400/e0e7ff/3730a3?text=Ecommerce+Template",
  },
  {
    id: 5,
    name: "Mobile App UI Collection",
    creator: "UIFactory",
    category: "UI Kits",
    price: 27,
    rating: 4.8,
    image: "https://placehold.co/600x400/f5f3ff/6d28d9?text=Mobile+UI+Kit",
  },
  {
    id: 6,
    name: "Developer Portfolio Source Code",
    creator: "CodeMaster",
    category: "Source Code",
    price: 39,
    rating: 5.0,
    image: "https://placehold.co/600x400/e0e7ff/312e81?text=Source+Code",
  },
];
