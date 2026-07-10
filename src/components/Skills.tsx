"use client";

import { motion } from "framer-motion";
import { ShieldAlert, Eye, Settings, HeartHandshake } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Halal Compliance",
      icon: <ShieldAlert size={20} className="text-[#5A459D]" />,
      bg: "bg-[#FCEEF5]/50 border-[#FCEEF5]",
      skills: [
        "Halal Assurance System (HAS)",
        "JAKIM Halal Standards",
        "Halal Logistics",
        "Fiqh Muamalat (Islamic Law)",
        "Abattoir Management Studies"
      ]
    },
    {
      title: "Food Safety & Auditing",
      icon: <Eye size={20} className="text-[#5A459D]" />,
      bg: "bg-[#FFF8EF]/60 border-[#FFF8EF]",
      skills: [
        "HACCP Plan Development",
        "GMP (Good Manufacturing Practices)",
        "Hygiene & Sanitation Field Auditing",
        "Hazard Identification & Controls",
        "Critical Control Point (CCP) Testing"
      ]
    },
    {
      title: "Technical & Tools",
      icon: <Settings size={20} className="text-[#5A459D]" />,
      bg: "bg-[#E9E4FF]/50 border-[#E9E4FF]",
      skills: [
        "ESP32 Microcontroller",
        "Arduino IDE Coding",
        "Blynk IoT App Integration",
        "Technical Report Writing",
        "Data Presentation & Analytics"
      ]
    },
    {
      title: "Core Competencies",
      icon: <HeartHandshake size={20} className="text-[#5A459D]" />,
      bg: "bg-white border-[#DCCEFF]/60",
      skills: [
        "High Attention to Detail",
        "Interpersonal & Team Leadership",
        "Collaborative Problem Solving",
        "Effective Communication",
        "Organized Class Coordination"
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
            Expertise Matrix
          </h2>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
            Core Skills & Competencies
          </h3>
          <p className="font-sans text-base text-[#2B2440]/75">
            A comprehensive overview of my capabilities in halal administration, quality audit, IoT systems, and leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIdx * 0.1 }}
              className={`p-8 rounded-3xl border shadow-sm ${category.bg}`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2.5 bg-white border border-[#DCCEFF]/40 rounded-xl shadow-xs">
                  {category.icon}
                </div>
                <h4 className="font-heading font-bold text-base text-[#2B2440]">
                  {category.title}
                </h4>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (catIdx * 5 + skillIdx) * 0.03 }}
                    className="font-sans text-xs font-semibold bg-white text-[#2B2440]/90 border border-[#DCCEFF]/50 px-3.5 py-2 rounded-full shadow-xs hover:border-[#5A459D] hover:text-[#5A459D] transition-colors duration-200"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
