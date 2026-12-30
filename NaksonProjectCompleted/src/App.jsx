import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar.jsx";
import SplashScreen from "./Components/SplashScreen.jsx";
import Home from "./Pages/Home.jsx";
import About from "./Pages/About.jsx";
import Services from "./Pages/Services.jsx";
import Faq from "./Pages/Faq.jsx";
import Contact from "./Pages/Contact";
import Enquire from "./Pages/Enquire.jsx";
import Restaurant from "./Pages/Restaurant";
import Construction from "./Pages/Construction";
import Tech from "./Pages/Tech";
import Security from "./Pages/Security";
import Footer from "./Components/Footer";

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showSplash && <SplashScreen />}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/enquire" element={<Enquire />} />
        <Route path="/tech" element={<Tech />} />
        <Route path="/construction" element={<Construction />} />
        <Route path="/security" element={<Security />} />
        <Route path="/restaurant" element={<Restaurant />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
