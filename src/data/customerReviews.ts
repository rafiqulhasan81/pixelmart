
export type CustomerReview = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  rating: number;
  review: string;
  product: string;
};

export const customerReviews: CustomerReview[] = [
  {
    id: 1,
    name: "Olivia Parker",
    role: "UI/UX Designer",
    avatar: "https://placehold.co/100x100/e9e5ff/312e81?text=OP",
    rating: 5,
    review:
      "I found exactly the resources I needed for my design projects. The quality and variety are impressive.",
    product: "Modern Dashboard UI Kit",
  },
  {
    id: 2,
    name: "James Wilson",
    role: "Web Developer",
    avatar: "https://placehold.co/100x100/ede9fe/5b21b6?text=JW",
    rating: 5,
    review:
      "The templates saved me hours of development time. Everything was easy to find and use.",
    product: "Modern Business Website",
  },
  {
    id: 3,
    name: "Sophia Martin",
    role: "Digital Creator",
    avatar: "https://placehold.co/100x100/f3e8ff/7e22ce?text=SM",
    rating: 4,
    review:
      "A convenient marketplace for discovering creative assets. I really enjoyed exploring the collection.",
    product: "Social Media Graphics Pack",
  },
  {
    id: 4,
    name: "Daniel Brown",
    role: "Independent Developer",
    avatar: "https://placehold.co/100x100/e0e7ff/3730a3?text=DB",
    rating: 5,
    review:
      "I appreciate having useful digital resources in one place. It makes my workflow much easier.",
    product: "Developer Portfolio Source Code",
  },
];
