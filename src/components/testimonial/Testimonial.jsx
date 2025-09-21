"use client";
import React from "react";
import Title from "../Title";
import { FaQuoteLeft } from "react-icons/fa";
import { motion } from "framer-motion";

function Reviews() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Startup Founder",
      review:
        "Working with you was a fantastic experience. My brand identity looks professional and truly represents my business!",
      img: "https://i.pravatar.cc/100?img=1",
    },
    {
      name: "Michael Brown",
      role: "Marketing Manager",
      review:
        "The social media graphics were exactly what we needed — creative, modern, and delivered on time.",
      img: "https://i.pravatar.cc/100?img=2",
    },
    {
      name: "Emily Davis",
      role: "Photographer",
      review:
        "I loved the logo design! It’s unique, memorable, and I get compliments on it all the time.",
      img: "https://i.pravatar.cc/100?img=3",
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    hover: { scale: 1.03, transition: { duration: 0.3 } },
  };

  return (
    <section id="testimonial" className="py-20 bg-[#081b29]">
      <div className="w-[90%] md:w-[85%] mx-auto">
        <Title first="Client" second="Reviews" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hover"
              transition={{ delay: i * 0.2 }}
              className="bg-[#072439] shadow-2xl rounded-2xl p-6 relative cursor-pointer"
            >
              <FaQuoteLeft className="text-[#00acf4] text-2xl mb-4" />
              <p className="text-[#b0b3b8] text-sm sm:text-base leading-relaxed">
                {t.review}
              </p>
              <div className="flex items-center gap-4 mt-6">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-2 border-[#00acf4]"
                />
                <div>
                  <h4 className="text-white font-semibold">{t.name}</h4>
                  <span className="text-[#00acf4] text-sm">{t.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Reviews;
