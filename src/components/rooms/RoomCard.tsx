import type { Room } from "../../data/rooms";

interface Props {
  room: Room;
  selected: boolean;
  onSelect: (room: Room) => void;
}

export default function RoomCard({ room, selected, onSelect }: Props) {
  return (
    <div
      onClick={() => onSelect(room)}
      style={{
        border: selected ? "3px solid green" : "1px solid #ccc",
        padding: 10,
        cursor: "pointer",
        width: 200,
        borderRadius: 10,
      }}
    >
      <img
        src={room.image}
        alt={room.name}
        style={{ width: "100%", height: 120, objectFit: "cover" }}
      />
      <h3>{room.name}</h3>
      <p>₱{room.price}</p>
    </div>
  );
}