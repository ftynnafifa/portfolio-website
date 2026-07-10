"use client";

import { motion } from "framer-motion";
import { Briefcase, Users, Calendar, Award } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Aspiring Halal Executive / Trainee",
      company: "Halal Industry & Food Safety Sector",
      type: "Industrial Training Preparation",
      duration: "Present",
      icon: <Briefcase size={20} />,
      points: [
        "Preparing for industrial placement to apply Halal Assurance Systems (HAS) and JAKIM guidelines.",
        "Deepening knowledge in standard operating procedures (SOP), GMP, and HACCP compliance.",
        "Building capabilities in managing halal certification applications and audit reports."
      ],
      color: "border-l-2 border-[#5A459D]"
    },
    {
      role: "Student Leader & Class Representative",
      company: "Universiti Teknologi MARA (UiTM)",
      type: "Leadership & Collaboration",
      duration: "Ongoing",
      icon: <Users size={20} />,
      points: [
        "Liaising between academic faculty and student cohorts to coordinate seminars, presentations, and events.",
        "Organizing student group discussions and field study visits, ensuring group project coordination.",
        "Developing effective soft skills: communication, conflict resolution, time management, and group leadership."
      ],
      color: "border-l-2 border-[#DCCEFF]"
    },
    {
      role: "Lead Field Auditor (Simulated)",
      company: "Hygiene & Sanitation Field Audit Project",
      type: "Academic Experience",
      duration: "Academic Term Study",
      icon: <Award size={20} />,
      points: [
        "Led a team audit at Maryam Cafe, UiTM Shah Alam to evaluate compliance with local food safety and hygiene guidelines.",
        "Conducted hazard inspection, recorded deficiencies, and proposed correction programs.",
        "Drafted the comprehensive final Audit Report and presented findings to faculty panels."
      ],
      color: "border-l-2 border-[#FFF8EF]"
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
            My Journey
          </h2>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
            Experience & Leadership
          </h3>
          <p className="font-sans text-base text-[#2B2440]/75">
            Developing professional readiness and leadership capabilities through academic projects and student initiatives.
          </p>
        </div>

        <div className="max-w-3xl mx-auto relative pl-6 border-l border-[#DCCEFF]/60 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="relative group"
            >
              {/* Timeline marker */}
              <div className="absolute -left-[38px] top-1.5 bg-white border border-[#DCCEFF] p-1.5 rounded-full text-[#5A459D] group-hover:bg-[#E9E4FF] transition-all duration-300 shadow-sm">
                {exp.icon}
              </div>

              {/* Content Card */}
              <div className="bg-white p-6 md:p-8 rounded-3xl border border-[#DCCEFF]/50 shadow-sm hover:shadow-md transition-all duration-300 bg-gradient-to-br from-white to-[#FFF8EF]/20">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
                  <div>
                    <h4 className="font-heading font-bold text-lg text-[#2B2440] group-hover:text-[#5A459D] transition-colors">
                      {exp.role}
                    </h4>
                    <p className="font-sans text-sm font-semibold text-[#5A459D] mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-start sm:items-end gap-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2B2440]/60">
                      <Calendar size={12} className="text-[#5A459D]" />
                      {exp.duration}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#E9E4FF] text-[#5A459D] px-2 py-0.5 rounded-full border border-[#DCCEFF]/40">
                      {exp.type}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {exp.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2 text-sm text-[#2B2440]/80 leading-relaxed font-sans">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#DCCEFF] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
