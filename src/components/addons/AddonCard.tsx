import type { Addon } from "../../data/addons";
import { useOrder } from "../../context/OrderContext";
import "../../styles/planner.css";

interface Props {
  addon: Addon;
}

export default function AddonCard({ addon }: Props) {
  const { addonQuantities, incrementAddon, decrementAddon } = useOrder();
  const quantity = addonQuantities[addon.id] ?? 0;

  return (
    <div className={`product-card ${quantity > 0 ? "selected" : ""}`}>
      <img src={addon.image} alt={addon.name} />
      <h3>{addon.name}</h3>
      <p className="price">₱{addon.price.toLocaleString()} each</p>
      <div className="quantity-controls">
        <button className="qty-btn" onClick={() => decrementAddon(addon.id)}>
          −
        </button>
        <span className="qty-value">{quantity}</span>
        <button className="qty-btn" onClick={() => incrementAddon(addon.id)}>
          +
        </button>
      </div>
    </div>
  );
}