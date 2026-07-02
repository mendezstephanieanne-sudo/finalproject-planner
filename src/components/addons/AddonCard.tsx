import type { Addon } from "../../data/addons";

interface Props {
  addon: Addon;
  selected: boolean;
  onToggle: (addon: Addon) => void;
}

export default function AddonCard({ addon, selected, onToggle }: Props) {
  return (
    <div
      onClick={() => onToggle(addon)}
      style={{
        border: selected ? "3px solid blue" : "1px solid #ccc",
        padding: 10,
        cursor: "pointer",
        width: 200,
        borderRadius: 10,
      }}
    >
      <img
        src={addon.image}
        alt={addon.name}
        style={{ width: "100%", height: 120, objectFit: "cover" }}
      />
      <h3>{addon.name}</h3>
      <p>₱{addon.price}</p>
    </div>
  );
}