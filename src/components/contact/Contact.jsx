"use client";
import React from "react";
import Title from "../Title";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section id="contact" className="py-20 relative bg-[#081b29]">
      <div className="w-[90%] md:w-[85%] mx-auto">
        <Title first="Get In" second="Touch" />

        <div className="grid md:grid-cols-2 gap-10 mt-12">
          {/* Left Content */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="flex flex-col justify-center text-center md:text-left space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Let’s work on your next <span className="text-[#00acf4]">project</span>
            </h2>
            <p className="text-[#b0b3b8] leading-relaxed">
              Have a project in mind? Whether it’s a custom logo, brand identity,
              or something unique that doesn’t fit my existing plans — drop me a
              message and let’s discuss.
            </p>

            {/* Contact Info */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center gap-4 text-[#b0b3b8]">
                <FaPhoneAlt className="text-[#00acf4]" />
                <span>+01300881263</span>
              </div>
              <div className="flex items-center gap-4 text-[#b0b3b8]">
                <FaEnvelope className="text-[#00acf4]" />
                <span>it7emon@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-[#b0b3b8]">
                <FaMapMarkerAlt className="text-[#00acf4]" />
                <span>Birabo, Rupganj, Narayanganj, Dhaka</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white/5 backdrop-blur-md rounded-2xl shadow-2xl p-6 sm:p-10 space-y-6 border border-white/10"
          >
            {/* Name */}
            <div className="relative">
              <input
                id="name"
                type="text"
                required
                className="peer w-full bg-transparent border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-[#00acf4] py-3"
                placeholder="Your Name"
              />
              <label
                htmlFor="name"
                className="absolute left-0 top-3 text-gray-400 text-sm transition-all pointer-events-none
                  peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base 
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#00acf4]"
              >
                Your Name
              </label>
            </div>

            {/* Email */}
            <div className="relative">
              <input
                id="email"
                type="email"
                required
                className="peer w-full bg-transparent border-b-2 border-gray-500 text-white placeholder-transparent focus:outline-none focus:border-[#00acf4] py-3"
                placeholder="Email Address"
              />
              <label
                htmlFor="email"
                className="absolute left-0 top-3 text-gray-400 text-sm transition-all pointer-events-none
                  peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-500 peer-placeholder-shown:text-base 
                  peer-focus:-top-2 peer-focus:text-xs peer-focus:text-[#00acf4]"
              >
                Email Address
              </label>
            </div>

            {/* Service */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Select Service</label>
              <select className="w-full bg-[#112e42]/70 text-white border border-gray-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00acf4]">
                <option value="">Choose a service</option>
                <option value="design">Creative Design</option>
                <option value="logo">Logo Design</option>
                <option value="branding">Brand Identity</option>
                <option value="social">Social Media Graphics</option>
                <option value="custom-service">Custom / Other</option>
              </select>
            </div>

            {/* Plan */}
            <div>
              <label className="block text-gray-400 text-sm mb-2">Select Plan</label>
              <select className="w-full bg-[#112e42]/70 text-white border border-gray-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00acf4]">
                <option value="">Choose a plan</option>
                <option value="basic">Basic - $99</option>
                <option value="premium">Premium - $149</option>
                <option value="ultimate">Ultimate - $199</option>
                <option value="custom-plan">Custom (Small / Large Project)</option>
              </select>
            </div>

            {/* Custom Details */}
            <div>
              <textarea
                rows="4"
                placeholder="Describe your project requirements..."
                className="w-full bg-[#112e42]/70 text-white border resize-none border-gray-500 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-[#00acf4] placeholder-gray-400"
              ></textarea>
            </div>

            {/* Submit */}
            <div className="text-center md:text-right">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px #00acf4" }}
                className="px-8 py-3 cursor-pointer bg-gradient-to-r from-[#00acf4] to-[#007bbf] rounded-3xl text-white font-medium shadow-lg transition-transform"
              >
                Send Message
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
