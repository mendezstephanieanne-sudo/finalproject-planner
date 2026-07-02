import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div>
      <Navbar />

      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h1>Conference Planner App</h1>
        <p>Plan your event rooms, meals, and add-ons easily</p>

        <button onClick={() => navigate("/planner")}>
          Start Planning
        </button>
      </div>
    </div>
  );
}