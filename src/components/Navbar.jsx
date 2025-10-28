import React, { useState } from "react";
import { motion } from "framer-motion";
import "../css/Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <div className="nav-container">
        {/* Logo */}
        <div className="nav-logo">
          <img src="Logo.png" alt="Kodakarsa Logo" />
          <h2>
            <span className="blue">Koda</span>
            <span className="gold">karsa</span>
          </h2>
        </div>

        {/* Menu Links */}
        <div className={`nav-links ${open ? "open" : ""}`}>
          <a href="#home">Home</a>
          <a href="#courses">Kelas</a>
          <a href="#about">Tentang</a>
          <a href="#contact">Kontak</a>
        </div>

        {/* CTA Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="nav-cta"
        >
          Masuk
        </motion.button>

        {/* Burger Menu */}
        <div className={`burger ${open ? "toggle" : ""}`} onClick={() => setOpen(!open)}>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </motion.nav>
  );
}
