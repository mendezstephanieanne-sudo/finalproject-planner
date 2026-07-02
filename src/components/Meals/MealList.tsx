import { useState } from "react";
import { meals } from "../../data/meals";
import type { Meal } from "../../data/meals";
import MealCard from "./MealCard";

interface Props {
  onSelect: (meal: Meal) => void;
}

export default function MealList({ onSelect }: Props) {
  const [selectedMeal, setSelectedMeal] = useState<Meal | null>(null);

  const handleSelect = (meal: Meal) => {
    setSelectedMeal(meal);
    onSelect(meal);
  };

  return (
    <div>
      <h2>Meals</h2>
      <div style={{ display: "flex", gap: 10 }}>
        {meals.map((meal) => (
          <MealCard
            key={meal.id}
            meal={meal}
            selected={selectedMeal?.id === meal.id}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}