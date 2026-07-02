import { rooms } from "../../data/rooms";
import RoomCard from "./RoomCard";

export default function RoomList() {
  return (
    <div className="section-card">
      <h2>Available Venues</h2>
      <div className="card-grid">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}