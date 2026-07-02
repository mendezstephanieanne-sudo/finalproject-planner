import { addons } from "../../data/addons";
import AddonCard from "./AddonCard";

export default function AddonList() {
  return (
    <div className="section-card">
      <h2>Available Addons</h2>
      <div className="card-grid">
        {addons.map((addon) => (
          <AddonCard key={addon.id} addon={addon} />
        ))}
      </div>
    </div>
  );
}