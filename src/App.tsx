import "./App.css";
import Home from "./Components/Home";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import Navbar from "./Components/Navbar";

function App() {
  return (
    <Router>
      <div className="h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />}></Route>
        </Routes>
      </div>
    </Router>
  );
}

export default App;
