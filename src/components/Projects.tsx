"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ShieldCheck, Cpu } from "lucide-react";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Smart Pet Feeding System",
      category: "tech",
      categoryName: "IoT / Technology",
      icon: <Cpu size={24} className="text-[#5A459D]" />,
      desc: "Developed an IoT-based smart pet feeding system that allows pet owners to feed their pets remotely using the Blynk mobile application. Supports manual, scheduled, and automatic feeding.",
      technologies: ["ESP32", "Blynk App", "Arduino IDE", "IR Sensor"],
      details: "Features manual feeding, scheduled feeding and automatic feeding through an IR sensor to prevent overfeeding and underfeeding.",
      badgeColor: "bg-[#E9E4FF] text-[#5A459D]"
    },
    {
      id: 2,
      title: "HACCP Plan Development",
      category: "safety",
      categoryName: "Food Safety / Quality",
      icon: <CheckCircle2 size={24} className="text-[#5A459D]" />,
      desc: "Developed a complete HACCP documentation and hazard analysis for a simulated food manufacturing company.",
      technologies: ["HACCP Principles", "Hazard Analysis", "CCP Identification", "Preventive Measures"],
      details: "Identified food safety hazards, determined Critical Control Points (CCPs), established critical limits, monitoring procedures, and corrective actions.",
      badgeColor: "bg-[#FFF8EF] text-[#B87A00]"
    },
    {
      id: 3,
      title: "Hygiene & Sanitation Audit",
      category: "safety",
      categoryName: "Food Safety / Quality",
      icon: <CheckCircle2 size={24} className="text-[#5A459D]" />,
      desc: "Conducted a field hygiene and sanitation audit at Maryam Cafe, UiTM Shah Alam to evaluate compliance with regulations.",
      technologies: ["Food Safety Regulations", "Audit Checklists", "Sanitation SOPs", "Report Writing"],
      details: "Evaluated compliance with food safety and hygiene requirements, documented physical inspections, and delivered action recommendations.",
      badgeColor: "bg-[#FFF8EF] text-[#B87A00]"
    },
    {
      id: 4,
      title: "Fake Halal Meat Cartel Case Study",
      category: "halal",
      categoryName: "Halal Assurance",
      icon: <ShieldCheck size={24} className="text-[#5A459D]" />,
      desc: "Analysed fake halal claims and misuse of halal logos on imported food products in Malaysia, focusing on halal integrity and consumer trust.",
      technologies: ["Halal Integrity", "JAKIM Logo Standards", "Supply Chain Compliance", "Risk Analysis"],
      details: "Investigated structural vulnerabilities in logistics, import controls, and consumer confidence solutions.",
      badgeColor: "bg-[#FCEEF5] text-[#C44D87]"
    },
    {
      id: 5,
      title: "Halal Slaughtering Management Case Study",
      category: "halal",
      categoryName: "Halal Assurance",
      icon: <ShieldCheck size={24} className="text-[#5A459D]" />,
      desc: "Analysed the challenges in halal slaughtering management of ruminants using Complex Abattoir Shah Alam as the case study.",
      technologies: ["Halal Slaughtering Standards", "Abattoir Management", "Animal Welfare", "Audit Protocols"],
      details: "Evaluated operational challenges, animal stunning methods, compliance guidelines, and quality inspection workflows.",
      badgeColor: "bg-[#FCEEF5] text-[#C44D87]"
    }
  ];

  const filteredProjects = filter === "all" 
    ? projects 
    : projects.filter(p => p.category === filter);

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "halal", name: "Halal Assurance" },
    { id: "safety", name: "Food Safety & Auditing" },
    { id: "tech", name: "IoT / Technology" }
  ];

  return (
    <section id="projects" className="py-24 bg-[#FFF8EF]/20 border-y border-[#DCCEFF]/20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
            Academic & Tech Accomplishments
          </h2>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
            Featured Projects & Case Studies
          </h3>
          <p className="font-sans text-base text-[#2B2440]/75">
            Explore a collection of key academic case studies, audits, and IoT integrations completed during my studies.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`font-sans text-sm font-semibold px-5 py-2.5 rounded-full border transition-all duration-200 ${
                filter === cat.id
                  ? "bg-[#5A459D] text-white border-[#5A459D] shadow-sm"
                  : "bg-white text-[#2B2440] border-[#DCCEFF] hover:bg-[#E9E4FF]/40"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl border border-[#DCCEFF]/60 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div className="p-6 md:p-8 space-y-4">
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${proj.badgeColor}`}>
                      {proj.categoryName}
                    </span>
                    <div className="p-2 bg-[#E9E4FF]/40 border border-[#DCCEFF]/30 rounded-xl">
                      {proj.icon}
                    </div>
                  </div>

                  <h4 className="font-heading font-bold text-lg text-[#2B2440]">
                    {proj.title}
                  </h4>
                  
                  <p className="font-sans text-sm text-[#2B2440]/80 leading-relaxed">
                    {proj.desc}
                  </p>

                  <div className="border-t border-[#DCCEFF]/30 pt-4 mt-2">
                    <p className="font-sans text-xs font-semibold text-[#5A459D] uppercase tracking-wider mb-2">
                      Key Highlights
                    </p>
                    <p className="font-sans text-xs text-[#2B2440]/75 leading-relaxed italic">
                      &ldquo;{proj.details}&rdquo;
                    </p>
                  </div>
                </div>

                {/* Tech Badges Footer */}
                <div className="p-6 md:px-8 md:pb-8 pt-0 border-t border-[#DCCEFF]/20 mt-auto bg-[#FFF8EF]/20">
                  <div className="flex flex-wrap gap-1.5 pt-4">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="font-sans text-[10px] font-medium bg-white text-[#2B2440]/80 border border-[#DCCEFF] px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
