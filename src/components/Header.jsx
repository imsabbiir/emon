"use client"; // Next.js App Router

import React, { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Services", href: "#services" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Testimonial", href: "#testimonial" },
  { name: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, staggerChildren: 0.1 } },
  };

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-[#081b29] shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold text-cyan-600">Emon.</div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setActive(link.name)}
              className={`relative font-medium transition-colors duration-300 ${
                active === link.name
                  ? "text-cyan-600 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-full after:bg-cyan-600"
                  : "text-gray-300 hover:text-cyan-600"
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-3xl text-cyan-600 focus:outline-none"
        >
          {menuOpen ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={menuVariants}
            className="md:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <motion.ul className="flex flex-col p-4 space-y-3">
              {navLinks.map((link) => (
                <motion.li key={link.name} variants={linkVariants}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setActive(link.name);
                      setMenuOpen(false);
                    }}
                    className={`block px-2 py-1 rounded-md font-medium transition-colors duration-300 ${
                      active === link.name
                        ? "text-cyan-600 bg-cyan-50"
                        : "text-gray-700 hover:text-cyan-600"
                    }`}
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
