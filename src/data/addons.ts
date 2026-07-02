export interface Addon {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const addons: Addon[] = [
  {
    id: 1,
    name: "Projector",
    price: 500,
    image: "/assets/addons/projector.png",
  },
  {
    id: 2,
    name: "Sound System",
    price: 800,
    image: "/assets/addons/sound.png",
  },
  {
    id: 3,
    name: "Lighting Setup",
    price: 600,
    image: "/assets/addons/lights.png",
  },
];