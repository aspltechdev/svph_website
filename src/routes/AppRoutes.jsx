import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Facilities from "../pages/Facilities/Facilities";
import Gallery from "../pages/Gallery/Gallery";
import Parking from "../pages/Parking/Parking";
import Contact from "../pages/Contact/Contact";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/facilities" element={<Facilities />} />

      <Route path="/gallery" element={<Gallery />} />

      <Route path="/parking" element={<Parking />} />

      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
};

export default AppRoutes;