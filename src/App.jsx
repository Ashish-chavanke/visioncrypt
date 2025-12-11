import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Tools from "./components/Tools";
import About from "./components/About";
import Contact from "./components/Contact";
import Premium from "./components/Premium";
import PasswordEncryptor from "./components/Password";
import ExifTool from "./components/exif";

// ⭐ Existing Hide tool
import Hide from "./components/hide";

// ⭐ NEW Vision Stego Scanner Tool
import VisionStegoScanner from "./components/vision";   

// ⭐ NEW OSINT Tracker Tool
import OsintTracker from "./components/osnit";   // <-- Your saved file

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Hero />} />
        <Route path="/tools" element={<Tools />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Password Creator Tool Route */}
        <Route path="/tool/password-creator" element={<PasswordEncryptor />} />

        {/* EXIF / Metadata Cleaner Tool */}
        <Route path="/tool/metadata-cleaner" element={<ExifTool />} />
        <Route path="/tool/exif" element={<ExifTool />} />

        {/* ⭐ Hide Data in Image Tool */}
        <Route path="/tool/stego-hide" element={<Hide />} />

        {/* ⭐ Vision Stego Scanner Tool */}
        <Route path="/tool/vision-stego" element={<VisionStegoScanner />} />

        {/* ⭐ OSINT Username Tracker Tool */}
        <Route path="/tool/osint-username" element={<OsintTracker />} />   {/* <-- Added */}
      </Routes>
    </Router>
  );
};

export default App;
