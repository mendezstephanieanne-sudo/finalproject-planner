import { useState } from "react";
import Navbar from "../components/Navbar";

import type { Meal } from "../data/meals";
import MealList from "../components/Meals/MealList";

function MealsPage()
{
     const [meal, setMeal] = useState<Meal | null>(null);

    return(
        <div style={{ padding: 20 }}>
            <Navbar></Navbar>

        {/* MEALS */}
              <MealList onSelect={setMeal} />

        </div>
    )
}

export default MealsPage;