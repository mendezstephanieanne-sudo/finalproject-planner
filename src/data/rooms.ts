export interface Room {
  id: number;
  name: string;
  capasity?: number;
  price: number;
  image: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Standard Conference Room",
    capasity: 200,
    price: 5000,
    image: "/public/room1.jpeg",
  },
  {
    id: 2,
    name: "Executive Meeting Room",
    capasity: 70,
    price: 7500,
    image: "/public/room2.jpg",
  },
  {
    id: 3,
    name: "Training Room",
    capasity: 30,
    price: 9000,
    image: "/public/room3.jpg",
  },
  {
    id: 4,
    name: "Grand Conference Hall",
    capasity: 20,
    price: 12000,
    image: "/public/room4.jpg",
  },
  {
    id: 5,
    name: "VIP Event Hall",
    capasity: 15,
    price: 15000,
    image: "/public/room5.jpg",
  },
];