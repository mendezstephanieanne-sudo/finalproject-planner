import type { Meal } from "../../data/meals";

interface Props {
  meal: Meal;
  selected: boolean;
  onSelect: (meal: Meal) => void;
}

export default function MealCard({ meal, selected, onSelect }: Props) {
  return (
    <div
      onClick={() => onSelect(meal)}
      style={{
        border: selected ? "3px solid orange" : "1px solid #ccc",
        padding: 10,
        cursor: "pointer",
        width: 200,
        borderRadius: 10,
      }}
    >
      <img
        src={meal.image}
        alt={meal.name}
        style={{ width: "100%", height: 120, objectFit: "cover" }}
      />
      <h3>{meal.name}</h3>
      <p>₱{meal.price}</p>
    </div>
  );
}   