import { useState } from "react";
import { rooms, type Room } from "../../data/rooms";
import RoomCard from "./RoomCard";

interface Props {
  onSelectRoom: (room: Room) => void;
}

export default function RoomList({ onSelectRoom }: Props) {
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  const handleSelect = (room: Room) => {
    setSelectedRoom(room);
    onSelectRoom(room);
  };

  return (
    <div>
      <h2>Rooms</h2>
      <div style={{ display: "flex", gap: 10 }}>
        {rooms.map((room) => (
          <RoomCard
            key={room.id}
            room={room}
            selected={selectedRoom?.id === room.id}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}