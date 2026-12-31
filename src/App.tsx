import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import Navbar from "./Components/Navbar";
import MainContent from "./Components/MainContent";
import HomeContent from "./Components/HomeContent";

function App() {
  return (
    <Router>
      <div className="w-full">
        <Navbar />
        <div>
          <Routes>
            <Route path="/" element={<HomeContent />}></Route>
            <Route path="/products" element={<MainContent />}></Route>
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
