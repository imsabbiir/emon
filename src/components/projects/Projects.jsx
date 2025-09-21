"use client";
import React, { useState } from "react";
import Title from "../Title";
import { motion, AnimatePresence } from "framer-motion";

const projectsData = [
  { id: 1, title: "Creative Logo Design", category: "Logo", img: "https://picsum.photos/500/300?random=1" },
  { id: 2, title: "E-commerce Website Banner", category: "Web", img: "https://picsum.photos/500/300?random=2" },
  { id: 3, title: "Brand Identity Kit", category: "Branding", img: "https://picsum.photos/500/300?random=3" },
  { id: 4, title: "Social Media Campaign", category: "Social Media", img: "https://picsum.photos/500/300?random=4" },
  { id: 5, title: "Portfolio Website UI", category: "Web", img: "https://picsum.photos/500/300?random=5" },
  { id: 6, title: "Event Poster Design", category: "Logo", img: "https://picsum.photos/500/300?random=6" },
];

const categories = ["All", "Logo", "Web", "Social Media", "Branding"];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  // Framer Motion variants for project cards
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    exit: { opacity: 0, y: 20, transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <section id="projects" className="py-20 bg-[#081b29]">
      <div className="w-[90%] md:w-[85%] mx-auto">
        <Title first="My" second="Projects" />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-[#00acf4] text-white"
                  : "bg-[#072439] text-[#b0b3b8] hover:bg-[#0a2f4d] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                layout
                className="relative group overflow-hidden rounded-2xl shadow-2xl hover:shadow-[#00acf4]/40 transition-transform hover:-translate-y-2 cursor-pointer"
              >
                <motion.img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-60 object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <h3 className="text-white text-lg font-semibold text-center px-2">{project.title}</h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export default Projects;
