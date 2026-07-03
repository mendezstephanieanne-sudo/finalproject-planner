import { useNavigate } from "react-router-dom";

import './LandingPage.css'

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="ambientbg-landingpage">
     

      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h1>EventEase Planner</h1>
        <p className="landingpage">Welcome to a modern conference and event planning company dedicated to making event organization simple, efficient, and stress-free. We specialize in helping clients plan conferences, seminars, workshops, corporate meetings, and special events by providing an easy-to-use planning platform. Our application allows users to select event venues, customize room setups, choose meal packages, add optional services, and calculate the total event cost in real time. At EventEase Planner, our mission is to deliver exceptional planning experiences through innovative technology, reliable service, and customer-focused solutions, ensuring every event is organized with professionalism and success.</p>

        <button onClick={() => navigate("/venue")}>
          Start Planning
        </button>
      </div>
    </div>
  );
}