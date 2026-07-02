export interface Meal {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const meals: Meal[] = [
  {
    id: 1,
    name: "Buffet",
    price: 1200,
    image: "/assets/meals/buffet.jpg",
  },
  {
    id: 2,
    name: "Snacks",
    price: 300,
    image: "/assets/meals/snacks.jpg",
  },
  {
    id: 3,
    name: "Plated Meal",
    price: 700,
    image: "/assets/meals/plated.jpg",
  },
];