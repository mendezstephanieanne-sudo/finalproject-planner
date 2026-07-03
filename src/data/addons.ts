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
    image: "/public/projector.jpg",
  },
  {
    id: 2,
    name: "Sound System",
    price: 800,
    image: "/public/speaker.jpg",
  },
  {
    id: 3,
    name: "Lighting Setup",
    price: 700,
    image: "/public/lighting.jpg",
  },
  {
    id: 4,
    name: "Microphone",
    price: 300,
    image: "/public/mic.jpg",
  },

];