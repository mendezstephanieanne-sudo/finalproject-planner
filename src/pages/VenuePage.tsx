import { Link } from "react-router-dom";
import RoomList from "../components/rooms/RoomList";
import Navbar from "../components/Navbar";
import { useOrder } from "../context/OrderContext";
import "../styles/planner.css";

export default function VenuePage() {
  const { venueTotal, orderLines } = useOrder();

  return (
    <div className="page-shell">
      <div className="page-card">
        <Navbar />
        <div className="page-header">
          <div>
            <h1>Venue Selection</h1>
            <p>Choose the conference rooms you want to reserve and set the quantity for each.</p>
          </div>
          <Link to="/addons" className="step-link">
            Continue to Addons
          </Link>
        </div>

        <RoomList />

        <div className="summary-card">
          <h3>Venue Summary</h3>
          <ul className="summary-list">
            {orderLines
              .filter((item) => item.category === "venue")
              .map((item) => (
                <li key={item.id}>
                  <span>{item.name}</span>
                  <span>₱{item.total.toLocaleString()}</span>
                </li>
              ))}
          </ul>
          <div className="summary-total">Venue Total: ₱{venueTotal.toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
}