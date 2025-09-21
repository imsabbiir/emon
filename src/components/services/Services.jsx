"use client";
import React from "react";
import Title from "../Title";
import { FaPaintBrush, FaLaptopCode, FaCamera, FaPenNib, FaPalette, FaMobileAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Services() {
  const services = [
    { icon: <FaPaintBrush />, title: "Creative Design", desc: "Unique and modern graphic designs that bring your brand to life." },
    { icon: <FaLaptopCode />, title: "Web Graphics", desc: "Custom web banners, UI elements, and digital assets for your projects." },
    { icon: <FaCamera />, title: "Photo Editing", desc: "High-quality image retouching, background removal, and enhancements." },
    { icon: <FaPenNib />, title: "Logo Design", desc: "Minimal, professional, and memorable logos tailored to your brand." },
    { icon: <FaPalette />, title: "Brand Identity", desc: "Full brand kits including typography, color schemes, and guidelines." },
    { icon: <FaMobileAlt />, title: "Social Media Graphics", desc: "Creative posts, ads, and covers designed for all social platforms." },
  ];

  // Framer Motion variants
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  return (
    <div id="services" className="py-16 sm:py-20 bg-gradient-to-b from-[#0b2a4a] to-[#072439]">
      <div className="w-[90%] md:w-[85%] mx-auto">
        <Title first="My" second="Services" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-10 mt-10">
          {services.map((service, i) => (
            <motion.div
              key={i}
              className="bg-[#072439] shadow-2xl rounded-2xl p-6 sm:p-8 text-center cursor-pointer"
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hover"
              transition={{ delay: i * 0.1, type: "spring", stiffness: 100 }}
            >
              <div className="flex justify-center mb-4 h-20 w-20 items-center rounded-full bg-[#00acf4] text-white text-4xl mx-auto">
                {service.icon}
              </div>
              <h3 className="text-2xl font-semibold text-white mb-2">{service.title}</h3>
              <p className="text-[#b0b3b8] text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Services;
