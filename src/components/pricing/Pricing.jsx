"use client";
import React from "react";
import Title from "../Title";
import { FaCheck } from "react-icons/fa";
import { motion } from "framer-motion";

function Pricing() {
  const plans = [
    { name: "Basic", price: 99 },
    { name: "Premium", price: 149 },
    { name: "Ultimate", price: 199 },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  };

  return (
    <div id="pricing" className="py-16 sm:py-20 bg-[#081b29]">
      <div className="w-[90%] md:w-[85%] mx-auto">
        <Title first="Pricing" second="Plan" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-16 mt-10">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover="hover"
              transition={{ delay: i * 0.2 }}
              className="bg-[#072439] shadow-2xl py-6 sm:py-10 px-4 sm:px-5 rounded-2xl cursor-pointer"
            >
              <div className="text-center">
                <h2 className="text-xl sm:text-2xl text-white font-semibold">
                  {plan.name}
                </h2>
                <h1 className="text-4xl sm:text-6xl text-[#00acf4] font-bold inline-block">
                  <sup className="font-thin text-white text-sm sm:text-base inline">
                    $
                  </sup>
                  {plan.price}
                  <sub className="font-thin text-white text-xs sm:text-base">
                    /MONTHLY
                  </sub>
                </h1>
              </div>
              <ul className="mt-8 sm:mt-10 flex flex-col gap-2">
                {[
                  "5GB Bandwidth",
                  "Free Update",
                  "High Regulation Printing",
                  "Branding",
                  "Another Great Feature",
                ].map((feature, idx) => (
                  <li
                    key={idx}
                    className="font-semibold text-[#585858] flex items-center gap-3 text-sm sm:text-base"
                  >
                    <FaCheck className="text-[#00acf4] text-sm sm:text-base" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="text-center pt-8 sm:pt-10">
                <motion.button
                  whileHover={{ scale: 1.05, backgroundColor: "#00acf4", color: "#fff" }}
                  className="py-2 px-5 sm:py-2.5 sm:px-6 bg-[#112e42] font-thin rounded-3xl text-[#e8ebf2] text-sm sm:text-base"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Pricing;
