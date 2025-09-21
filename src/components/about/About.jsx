"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Title from "../Title";
import me from "@/media/image.png";
import { motion } from "framer-motion";

function About() {
  const stats = [
    { label: "Projects", value: 20, bg: "bg-red-600" },
    { label: "Years of Experience", value: 4, bg: "bg-yellow-600" },
    { label: "Happy Clients", value: 12, bg: "bg-green-600" },
    { label: "Awards", value: 2, bg: "bg-purple-600" },
  ];

  const [counts, setCounts] = useState(stats.map(() => 0));

  useEffect(() => {
    const interval = setInterval(() => {
      setCounts((prev) =>
        prev.map((count, i) => (count < stats[i].value ? count + 1 : count))
      );
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background glow circles */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#00acf4]/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 -right-40 w-96 h-96 bg-[#0ef]/20 rounded-full blur-3xl animate-pulse"></div>

      <div className="w-11/12 md:w-10/12 lg:w-9/12 mx-auto">
        <Title first={"About"} second={"Me"} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center mt-10 md:mt-20">
          {/* Image Section (KEEP YOUR DESIGN EXACTLY) */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96">
              <Image
                src={me}
                alt="Me"
                className="w-full h-full rounded-full overflow-hidden bg-[#00acf4] object-cover absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                width={500}
                height={500}
              />
              <div className="circle hidden lg:flex absolute inset-0 rounded-full border border-white/50"></div>
            </div>
          </div>

          {/* Text & Stats Section */}
          <motion.div
            className="text-white"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-sm sm:text-base font-thin text-justify">
              I am a passionate <span className="text-cyan-400 font-semibold">Graphics Designer</span> who creates <span className="text-cyan-400 font-semibold">modern</span> and <span className="text-cyan-400 font-semibold">eye-catching</span> designs that help brands stand out. I combine creativity with strategy to deliver visuals that leave a lasting impact.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-5">
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  className={`w-full rounded-lg ${stat.bg} h-28 sm:h-32 flex flex-col gap-2 text-center justify-center shadow-lg hover:shadow-${stat.bg}/50 transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                >
                  <h2 className="text-4xl sm:text-5xl font-black">{counts[idx]}+</h2>
                  <span className="text-md sm:text-lg">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
