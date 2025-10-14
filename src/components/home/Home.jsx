"use client";
import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { motion } from "framer-motion";

function Home() {
  const socialIcons = [
    <FaFacebookF />,
    <FaInstagram />,
    <FaLinkedinIn />,
    <FaGithub />,
  ];

  return (
    <section id="home" className="w-full bg-[#081b29] text-white relative overflow-hidden">
      <div className="w-11/12 md:w-4/5 mx-auto">
        <div className="flex flex-col justify-center relative min-h-screen py-12 md:py-0">
          {/* Intro Text */}
          <div className="text-center md:text-left">
            {/* Name */}
            <motion.h1
              className="text-4xl sm:text-5xl md:text-6xl font-bold leading-snug md:leading-tight"
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Hi, I'm <span className="text-cyan-400">Sahriar Hasan.</span>
            </motion.h1>

            {/* Typewriter / Subtitle */}
            <motion.div
              className="relative w-fit mx-auto md:mx-0 mt-4"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-stroke typewriter">
                Graphics Designer.
              </span>
            </motion.div>

            {/* Paragraph */}
            <motion.p 
              className="text-sm sm:text-base font-thin text-justify"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }} 
            >
              I am a passionate <span className="text-cyan-400 font-semibold">Graphics Designer</span> who creates <span className="text-cyan-400 font-semibold">modern</span> and <span className="text-cyan-400 font-semibold">eye-catching</span> designs that help brands stand out. I combine creativity with strategy to deliver visuals that leave a lasting impact.
            </motion.p>
            
            {/* Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 sm:gap-5 justify-center md:justify-start mt-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
            >
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn1 w-full sm:w-auto"
              >
                Hire Me
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="btn btn2 w-full sm:w-auto"
              >
                Let's Talk
              </motion.button>
            </motion.div>
          </div>

          {/* Social Icons */}
          <motion.div
            className="absolute bottom-8 md:bottom-12 left-1/2 md:left-0 transform -translate-x-1/2 md:translate-x-0 flex gap-4 md:gap-5"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.2,
                },
              },
            }}
          >
            {socialIcons.map((Icon, idx) => (
              <motion.div
                key={idx}
                className="h-10 w-10 border-2 border-cyan-400 rounded-full flex items-center justify-center cursor-pointer text-cyan-400 transition-all duration-300 ease-in-out hover:bg-cyan-400 hover:text-[#081b29]"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
                whileHover={{ scale: 1.2 }}
              >
                {Icon}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Home;
