import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import Navbar from "./Components/Navbar";
import Sidebar from "./Components/Sidebar";
import MainContent from "./Components/MainContent";

function App() {
  return (
    <Router>
      <div className="w-full">
        <Navbar />
        <div className="h-screen flex flex-row">
          <Sidebar />
          <Routes>
            <Route path="/" element={<MainContent />}></Route>
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
