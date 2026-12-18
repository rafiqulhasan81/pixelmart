
export type FeaturedCreator = {
  id: number;
  name: string;
  username: string;
  bio: string;
  avatar: string;
  publishedProducts: number;
  rating: number;
};

export const featuredCreators: FeaturedCreator[] = [
  {
    id: 1,
    name: "Alex Morgan",
    username: "alexdesign",
    bio: "UI/UX designer creating modern digital experiences.",
    avatar: "https://placehold.co/160x160/e9e5ff/312e81?text=AM",
    publishedProducts: 24,
    rating: 4.9,
  },
  {
    id: 2,
    name: "Sophia Williams",
    username: "sophiacreates",
    bio: "Creative designer specializing in graphics and branding.",
    avatar: "https://placehold.co/160x160/ede9fe/5b21b6?text=SW",
    publishedProducts: 18,
    rating: 4.8,
  },
  {
    id: 3,
    name: "Daniel Carter",
    username: "danielcodes",
    bio: "Full-stack developer sharing useful tools and templates.",
    avatar: "https://placehold.co/160x160/f3e8ff/7e22ce?text=DC",
    publishedProducts: 32,
    rating: 5.0,
  },
  {
    id: 4,
    name: "Emma Wilson",
    username: "emmaillustrates",
    bio: "Digital artist passionate about illustrations and visual design.",
    avatar: "https://placehold.co/160x160/e0e7ff/3730a3?text=EW",
    publishedProducts: 15,
    rating: 4.7,
  },
];
