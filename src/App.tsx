import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import VenuePage from "./pages/VenuePage";
import AddonsPage from "./pages/AddonsPage";
import MealsPage from "./pages/MealsPage";
import ShowDetailsPage from "./pages/ShowDetailsPage";
import { OrderProvider } from "./context/OrderContext";

function App() {
  return (
    <OrderProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/venue" element={<VenuePage />} />
          <Route path="/addons" element={<AddonsPage />} />
          <Route path="/meals" element={<MealsPage />} />
          <Route path="/details" element={<ShowDetailsPage />} />
        </Routes>
      </BrowserRouter>
    </OrderProvider>
  );
}

export default App;