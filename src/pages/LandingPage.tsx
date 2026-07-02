import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

import './LandingPage.css'

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="ambientbg-landingpage">
     

      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h1>Conference Planner App</h1>
        <p>Plan your event rooms, meals, and add-ons easily</p>

        <button onClick={() => navigate("/venue")}>
          Start Planning
        </button>
      </div>
    </div>
  );
}