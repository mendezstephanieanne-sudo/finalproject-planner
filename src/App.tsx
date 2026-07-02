import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import VenuePage from "./pages/VenuePage";
import AddonsPage from './pages/AddonsPage'
import MealsPage from "./pages/MealsPage";
import ShowDetailsPage from "./pages/ShowDetailsPage";



function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/venue" element={<VenuePage />} />
        <Route path="/addons" element={<AddonsPage />} />
        <Route path="/meals" element={<MealsPage/>}></Route>
        <Route path="/details" element={<ShowDetailsPage/>}></Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;