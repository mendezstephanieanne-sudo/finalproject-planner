

export interface Room {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Standard Conference Room",
    price: 5000,
    image: "/public/room1.jpeg",
  },
  {
    id: 2,
    name: "Executive Meeting Room",
    price: 7500,
    image: "/public/room2.jpg",
  },
  {
    id: 3,
    name: "Training Room",
    price: 9000,
    image: "/public/room3.jpg",
  },
  {
    id: 4,
    name: "Grand Conference Hall",
    price: 12000,
    image: "/public/room4.jpg",
  },
  {
    id: 5,
    name: "VIP Event Hall",
    price: 15000,
    image: "/public/room5.jpg",
  },
];