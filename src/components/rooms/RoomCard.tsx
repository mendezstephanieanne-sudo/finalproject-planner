import type { Room } from "../../data/rooms";
import { useOrder } from "../../context/OrderContext";
import "../../styles/planner.css";

interface Props {
  room: Room;
}

export default function RoomCard({ room }: Props) {
  const { roomQuantities, incrementRoom, decrementRoom } = useOrder();
  const quantity = roomQuantities[room.id] ?? 0;

  return (
    <div className={`product-card ${quantity > 0 ? "selected" : ""}`}>
      <img src={room.image} alt={room.name} />
      <h3>{room.name}</h3>
      <h4>Capacity: {room.capasity}</h4>
      <p className="price">₱{room.price.toLocaleString()} each</p>
      <div className="quantity-controls">
        <button className="qty-btn" onClick={() => decrementRoom(room.id)}>
          −
        </button>
        <span className="qty-value">{quantity}</span>
        <button className="qty-btn" onClick={() => incrementRoom(room.id)}>
          +
        </button>
      </div>
    </div>
  );
}