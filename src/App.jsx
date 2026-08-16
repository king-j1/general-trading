import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Products from "./pages/Products";
import Contact from "./pages/Contact";
import Sugar from "./pages/Sugar";
import Agriculture from "./pages/Agriculture";
import FoodConsumer from "./pages/FoodConsumer";
import Healthcare from "./pages/Healthcare";

function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/sugar" element={<Sugar />} />
          <Route path="/products/agriculture" element={<Agriculture />} />
          <Route path="/products/food-consumer" element={<FoodConsumer />} />
          <Route path="/products/healthcare" element={<Healthcare />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
