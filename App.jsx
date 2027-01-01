
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Product from "./pages/Product";
import Sensors from "./pages/Sensors";
import Customization from "./pages/Customization";
import Installation from "./pages/Installation";
import Manuals from "./pages/Manuals";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";

import MainLayout from "./layouts/MainLayout";

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/product" element={<Product />} />
        <Route path="/sensors" element={<Sensors />} />
        <Route path="/customization" element={<Customization />} />
        <Route path="/installation" element={<Installation />} />
        <Route path="/manuals" element={<Manuals />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}

export default App;
