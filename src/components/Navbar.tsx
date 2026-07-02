import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <h2 className="logo">Conference Planner</h2>

      <div className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>
          Home
        </Link>

        <Link
          to="/planner"
          className={location.pathname === "/planner" ? "active" : ""}
        >
          Planner
        </Link>

        <Link
          to="/venue"
          className={location.pathname === "/venue" ? "active" : ""}
        >
          Venue
        </Link>

        <Link
          to="/addons"
          className={location.pathname === "/addons" ? "active" : ""}
        >
          Addons
        </Link>

        <Link
          to="/meals"
          className={location.pathname === "/meals" ? "active" : ""}
        >
          Meals
        </Link>

        <Link
          to="/details"
          className={location.pathname === "/details" ? "active" : ""}
        >
          Show Details
        </Link>
      </div>
    </nav>
  );
}