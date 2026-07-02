import type { Meal } from "../../data/meals";
import { useOrder } from "../../context/OrderContext";
import "../../styles/planner.css";

interface Props {
  meal: Meal;
}

export default function MealCard({ meal }: Props) {
  const { mealSelections, toggleMeal } = useOrder();
  const selected = Boolean(mealSelections[meal.id]);

  return (
    <div className={`product-card ${selected ? "selected" : ""}`}>
      <img src={meal.image} alt={meal.name} />
      <h3>{meal.name}</h3>
      <p className="price">₱{meal.price.toLocaleString()} per person</p>
      <label className="meal-toggle">
        <input type="checkbox" checked={selected} onChange={() => toggleMeal(meal.id)} />
        <span>Select meal</span>
      </label>
    </div>
  );
}   