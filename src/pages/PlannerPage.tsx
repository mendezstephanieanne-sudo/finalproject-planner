import { useState } from "react";
import Navbar from "../components/Navbar";

import RoomList from "../components/rooms/RoomList";
import AddonList from "../components/addons/AddonList";
import MealList from "../components/Meals/MealList";

import type { Room } from "../data/rooms";
import type { Addon } from "../data/addons";
import type { Meal } from "../data/meals";

export default function PlannerPage() {
  const [room, setRoom] = useState<Room | null>(null);
  const [addons, setAddons] = useState<Addon[]>([]);
  const [meal, setMeal] = useState<Meal | null>(null);

  const total =
    (room?.price || 0) +
    addons.reduce((sum, a) => sum + a.price, 0) +
    (meal?.price || 0);

  return (
    <div style={{ padding: 20 }}>
      <Navbar />

      <h1>Conference Planner</h1>

      {/* ROOM */}
      <RoomList onSelectRoom={setRoom} />

      {/* ADDONS */}
      <AddonList onChange={setAddons} />

      {/* MEALS */}
      <MealList onSelect={setMeal} />

      {/* SUMMARY */}
      <div
        style={{
          marginTop: 30,
          padding: 20,
          border: "2px solid black",
          borderRadius: 10,
        }}
      >
        <h2>TOTAL COST FOR THE EVENT</h2>

        <p>
          <b>Room:</b> {room?.name || "None"}
        </p>

        <p>
          <b>Meal:</b> {meal?.name || "None"}
        </p>

        <p>
          <b>Addons:</b>{" "}
          {addons.length > 0
            ? addons.map((a) => a.name).join(", ")
            : "None"}
        </p>

        <hr />

        <h2>Total Cost: ₱{total}</h2>
      </div>
    </div>
  );
}