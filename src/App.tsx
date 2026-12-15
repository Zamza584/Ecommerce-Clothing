import "./App.css";
import Home from "./Components/Home";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import { FilterProvider } from "./Components/FilterContext";

function App() {
  return (
    <Router>
      <div className="h-screen">
        <Navbar />
        <Sidebar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
