import { meals } from "../../data/meals";
import MealCard from "./MealCard";

export default function MealList() {
  return (
    <div className="section-card">
      <h2>Meal Packages</h2>
      <div className="card-grid">
        {meals.map((meal) => (
          <MealCard key={meal.id} meal={meal} />
        ))}
      </div>
    </div>
  );
}