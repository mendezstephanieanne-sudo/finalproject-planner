import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PlannerPage from "./pages/PlannerPage";
import VenuePage from "./pages/VenuePage";
import AddonsPage from './pages/AddonsPage'
import MealsPage from "./pages/MealsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/planner" element={<PlannerPage />} />
        <Route path="/venue" element={<VenuePage />} />
        <Route path="/addons" element={<AddonsPage />} />
        <Route path="/meals" element={<MealsPage/>}></Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;