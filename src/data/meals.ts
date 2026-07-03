export interface Meal {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const meals: Meal[] = [
  {
    id: 1,
    name: "Breakfast",
    price: 200,
    image: "/assets/meals/buffet.jpg",
  },
  {
    id: 2,
    name: "Lunch",
    price: 500,
    image: "/assets/meals/snacks.jpg",
  },
  {
    id: 3,
    name: "Snack",
    price: 700,
    image: "/assets/meals/plated.jpg",
  },
    {
    id: 4,
    name: "Dinner",
    price: 1000,
    image: "/assets/meals/dinner.jpg",
  },
];