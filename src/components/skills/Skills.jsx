"use client";
import React, { useEffect, useState } from "react";
import Title from "../Title";
import { motion, useAnimation } from "framer-motion";
import { FaFigma } from "react-icons/fa";
import {
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiCanva,
  SiTailwindcss,
} from "react-icons/si";

const skills = [
  { name: "Adobe Photoshop", icon: <SiAdobephotoshop />, level: 90 },
  { name: "Adobe Illustrator", icon: <SiAdobeillustrator />, level: 85 },
  { name: "Figma / UI Design", icon: <FaFigma />, level: 80 },
  { name: "Canva", icon: <SiCanva />, level: 75 },
  { name: "Web Design (Tailwind CSS)", icon: <SiTailwindcss />, level: 70 },
];

function Skills() {
  const [animatedLevels, setAnimatedLevels] = useState(skills.map(() => 0));
  const controls = useAnimation();

  useEffect(() => {
    controls.start("visible");
    const timer = setTimeout(() => {
      setAnimatedLevels(skills.map((s) => s.level));
    }, 500);
    return () => clearTimeout(timer);
  }, [controls]);

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  return (
    <section id="skills" className="py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#00acf4]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-[#0ef]/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="w-[90%] md:w-[85%] mx-auto relative z-10">
        <Title first="My" second="Skills" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12 items-center">
          {/* Why Choose Me */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="bg-[#072439]/70 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-[#00acf4]/20 hover:scale-105 transition-transform duration-300"
          >
            <h3 className="text-3xl font-bold bg-gradient-to-r from-[#00acf4] to-[#0ef] text-transparent bg-clip-text">
              Why Choose Me?
            </h3>
            <p className="text-[#b0b3b8] mt-4 leading-relaxed">
              I craft{" "}
              <span className="text-white font-semibold">innovative</span>,{" "}
              <span className="text-white font-semibold">memorable</span>, and{" "}
              <span className="text-white font-semibold">
                results-driven visuals
              </span>{" "}
              that boost your brand identity.
            </p>
            <ul className="mt-6 space-y-4 text-[#b0b3b8]">
              {[
                "Pixel-perfect creative designs with clarity",
                "Strong branding & storytelling",
                "Expertise in digital + print media",
                "Designs tailored to target audience",
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <span className="text-[#00acf4] text-xl">⚡</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Skills Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative bg-[#072439]/60 border border-[#00acf4]/20 rounded-2xl p-6 shadow-xl hover:shadow-[#00acf4]/40 backdrop-blur-xl group cursor-pointer"
              >
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-4xl text-[#00acf4] group-hover:text-[#0ef] transition-colors duration-300 drop-shadow-glow mb-3 flex justify-center"
                >
                  {skill.icon}
                </motion.div>

                <h4 className="text-white text-center font-semibold text-lg">
                  {skill.name}
                </h4>

                {/* Circular Progress */}
                <motion.div
                  className="relative w-24 h-24 mx-auto mt-4"
                  
                >
                  <svg className="w-full h-full -rotate-90">
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="#0a2f4d"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <circle
                      cx="48"
                      cy="48"
                      r="40"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      fill="transparent"
                      strokeDasharray={2 * Math.PI * 40}
                      strokeDashoffset={
                        2 * Math.PI * 40 -
                        (animatedLevels[index] / 100) * 2 * Math.PI * 40
                      }
                      strokeLinecap="round"
                      className="transition-all duration-[2000ms] ease-out"
                    />
                    <defs>
                      <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#00acf4" />
                        <stop offset="100%" stopColor="#0ef" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                    {animatedLevels[index]}%
                  </span>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
