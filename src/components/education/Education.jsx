"use client";
import React from "react";
import Title from "../Title";
import { SlCalender } from "react-icons/sl";
import { motion } from "framer-motion";

const educationData = [
  {
    year: "2015 - 2017",
    title: "SSC - Hazi Ahmed Ali High School",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui ipsum in omnis eveniet eos mollitia.",
  },
  {
    year: "2017 - 2019",
    title: "HSC - Salimuddin University",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil necessitatibus possimus facilis delectus culpa.",
  },
  {
    year: "2020 - Present",
    title: "Degree - Salimuddin University",
    desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In odio culpa, reprehenderit ut quasi accusamus perferendis.",
  },
];

const experienceData = [
  {
    year: "2019 - 2020",
    title: "Computer Operator - Dish And Cable",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis temporibus ratione quo, alias asperiores ea?",
  },
  {
    year: "2020 - 2021",
    title: "Operator - Kairos Shows and Fashion",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Nihil necessitatibus possimus facilis delectus culpa.",
  },
  {
    year: "2022 - Present",
    title: "Computer Operator - BlockTech",
    desc: "Lorem ipsum dolor sit, amet consectetur adipisicing elit. In odio culpa, reprehenderit ut quasi accusamus perferendis.",
  },
];

const timelineItem = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0 },
};

function Education() {
  return (
    <section id="education" className="py-20 relative">
      <div className="w-9/10 md:w-[85%] mx-auto">
        <Title first={"My"} second={"Journey"} />

        <div className="grid md:grid-cols-2 gap-20 mt-10">
          {/* Education */}
          <div>
            <h3 className="text-4xl font-bold text-white mb-6">Education</h3>
            <div className="border-l-2 border-cyan-400 relative">
              {educationData.map((edu, idx) => (
                <motion.div
                  key={idx}
                  className="relative px-6 mb-8"
                  variants={timelineItem}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                >
                  <span className="absolute -left-3 top-0 w-6 h-6 bg-cyan-400 rounded-full border-2 border-white"></span>
                  <div className="p-5 border border-cyan-400 rounded-lg bg-[#072439] hover:bg-[#0a2b42] transition-all duration-300 cursor-pointer">
                    <div className="flex items-center text-cyan-400 text-sm mb-2">
                      <SlCalender /> <span className="ml-2">{edu.year}</span>
                    </div>
                    <h4 className="text-xl text-white font-semibold">{edu.title}</h4>
                    <p className="text-xs text-[#ddd] mt-1">{edu.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h3 className="text-4xl font-bold text-white mb-6">Experience</h3>
            <div className="border-l-2 border-cyan-400 relative">
              {experienceData.map((exp, idx) => (
                <motion.div
                  key={idx}
                  className="relative px-6 mb-8"
                  variants={timelineItem}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.2 }}
                >
                  <span className="absolute -left-3 top-0 w-6 h-6 bg-cyan-400 rounded-full border-2 border-white"></span>
                  <div className="p-5 border border-cyan-400 rounded-lg bg-[#072439] hover:bg-[#0a2b42] transition-all duration-300 cursor-pointer">
                    <div className="flex items-center text-cyan-400 text-sm mb-2">
                      <SlCalender /> <span className="ml-2">{exp.year}</span>
                    </div>
                    <h4 className="text-xl text-white font-semibold">{exp.title}</h4>
                    <p className="text-xs text-[#ddd] mt-1">{exp.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Education;
