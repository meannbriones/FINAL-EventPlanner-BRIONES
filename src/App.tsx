import { useState } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./app/store";
import { toggleModal } from "./features/plannerSlice";
import LandingPage from "./components/LandingPage";
import Navbar from "./components/NavBar";
import VenueSelection from "./components/VenueSelection";
import AddonsSelection from "./components/AddonsSelection";
import MealsSelection from "./components/MealsSelection";
import DetailsModal from "./components/DetailsModal";
import "./App.css";

function App() {
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState("Venues");
  const dispatch = useDispatch<AppDispatch>();

  if (!started) {
    return <LandingPage onStart={() => setStarted(true)} />;
  }

  return (
    <div className="app">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} onShowDetails={() => dispatch(toggleModal())} />
      <main className="main-content">
        {activeTab === "Venues" && <VenueSelection />}
        {activeTab === "Add-ons" && <AddonsSelection />}
        {activeTab === "Meals" && <MealsSelection />}
      </main>
      <DetailsModal />
    </div>
  );
}

export default App;