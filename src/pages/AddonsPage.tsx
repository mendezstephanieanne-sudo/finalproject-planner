import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import AddonList from "../components/addons/AddonList";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

export default function AddonsPage() {
  const { addonTotal, orderLines } = useOrder();

  return (
    <div className="page-shell">
      <div className="page-card">
        <Navbar />
        <div className="page-header">
          <div>
            <h1>Addons Selection</h1>
            <p>Select the equipment and services you need for the event.</p>
          </div>
          <Link to="/meals" className="step-link">
            Continue to Meals
          </Link>
        </div>

        <AddonList />

        <div className="summary-card">
          <h3>Addon Summary</h3>
          <ul className="summary-list">
            {orderLines
              .filter((item) => item.category === "addon")
              .map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>₱{item.total.toLocaleString()}</span>
                </li>
              ))}
          </ul>
          <div className="summary-total">Addon Total: ₱{addonTotal.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}