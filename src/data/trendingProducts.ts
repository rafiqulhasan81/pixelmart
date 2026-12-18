
export type TrendingProduct = {
  id: number;
  name: string;
  creator: string;
  category: string;
  price: number;
  rating: number;
  purchaseCount: number;
  image: string;
};

export const trendingProducts: TrendingProduct[] = [
  {
    id: 7,
    name: "Premium SaaS Dashboard",
    creator: "DesignCraft",
    category: "UI Kits",
    price: 39,
    rating: 4.9,
    purchaseCount: 245,
    image: "https://placehold.co/600x400/e9e5ff/312e81?text=SaaS+Dashboard",
  },
  {
    id: 8,
    name: "Modern Business Website",
    creator: "PixelStudio",
    category: "Templates",
    price: 32,
    rating: 4.8,
    purchaseCount: 198,
    image: "https://placehold.co/600x400/ede9fe/5b21b6?text=Business+Website",
  },
  {
    id: 9,
    name: "Ultimate Icon Collection",
    creator: "CreativeHub",
    category: "Graphics",
    price: 15,
    rating: 4.7,
    purchaseCount: 176,
    image: "https://placehold.co/600x400/f3e8ff/7e22ce?text=Icon+Collection",
  },
  {
    id: 10,
    name: "E-commerce UI Kit",
    creator: "UIFactory",
    category: "UI Kits",
    price: 29,
    rating: 4.9,
    purchaseCount: 154,
    image: "https://placehold.co/600x400/e0e7ff/3730a3?text=Ecommerce+UI",
  },
];

