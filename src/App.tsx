import "./App.css";
import { Route, BrowserRouter as Router, Routes } from "react-router";
import { Link } from "react-router";
import Navbar from "./Components/Navbar";
import MainContent from "./Components/MainContent";
import HomeContent from "./Components/HomeContent";
import ProductPage from "./Components/ProductPage";

function App() {
  return (
    <Router>
      <main className="w-full">
        <Navbar />
        <div>
          <Routes>
            <Route path="/" element={<HomeContent />}></Route>
            <Route path="/products" element={<MainContent />}></Route>
            <Route
              path="/products/product/:id"
              element={<ProductPage />}
            ></Route>
          </Routes>
        </div>
      </main>
      <footer className="h-50 bg-blue-400 text-white flex flex-row justify-between p-4">
        <section>
          <ul>
            <li>
              <Link to={"/"}>Home</Link>
            </li>
            <li>
              <Link to={"/products"}>Products</Link>
            </li>
            <li>
              <Link to={"/About"}> About</Link>
            </li>
          </ul>
        </section>
        <section>
          <span>&copy; 2026 Manuel Zamalloa. All rights reserved.</span>
        </section>
      </footer>
    </Router>
  );
}

export default App;
