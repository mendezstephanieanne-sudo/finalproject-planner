import RoomList from "../components/rooms/RoomList";
import Navbar from "../components/Navbar";

import type { Room } from "../data/rooms";
import { useState } from "react";

export default function VenuePage() {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [room, setRoom] = useState<Room | null>(null);

  return (
    <div style={{ padding: 20 }}>
      <Navbar></Navbar>

      <h1>Venue</h1>

      <RoomList onSelectRoom={setSelectedRoom} />

  

     
    </div>
  );
}