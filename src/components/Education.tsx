"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, BookOpen, MapPin } from "lucide-react";

export default function Education() {
  const courseWork = [
    "Halal Assurance System (HAS)",
    "Halal Audit and Standards",
    "Halal Quality Management",
    "Food Safety and Sanitation",
    "Halal Laws and Regulations",
    "Supply Chain Management in Halal Industry",
    "Islamic Jurisprudence (Fiqh Muamalat)",
    "HACCP and GMP Documentation"
  ];

  return (
    <section id="education" className="py-24 bg-gradient-to-b from-white to-[#FFF8EF]/40 border-t border-[#DCCEFF]/20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
            Academic Foundation
          </h2>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
            Education History
          </h3>
          <p className="font-sans text-base text-[#2B2440]/75">
            Developing technical excellence and strategic knowledge in Halal Industry standards.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl border border-[#DCCEFF] p-8 md:p-10 shadow-md relative overflow-hidden"
          >
            {/* Soft decorative background shape */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#E9E4FF]/40 rounded-bl-full -z-10" />

            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 p-3 bg-[#E9E4FF] text-[#5A459D] rounded-2xl h-fit border border-[#DCCEFF]/50">
                  <GraduationCap size={32} />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-[#2B2440]">
                    Bachelor in Halal Industry Management (Honours)
                  </h4>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mt-2 text-sm text-[#2B2440]/80">
                    <span className="font-semibold text-[#5A459D]">Universiti Teknologi MARA (UiTM)</span>
                    <span className="hidden sm:inline text-[#DCCEFF]">•</span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} className="text-[#5A459D]/60" />
                      Shah Alam, Selangor
                    </span>
                  </div>
                </div>
              </div>

              {/* Date Badge */}
              <div className="flex items-center gap-1.5 self-start bg-[#FFF8EF] border border-[#DCCEFF]/40 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#2B2440]/80">
                <Calendar size={14} className="text-[#5A459D]" />
                <span>Ongoing Studies</span>
              </div>
            </div>

            {/* Core Coursework Grid */}
            <div className="mt-10 border-t border-[#DCCEFF]/30 pt-8">
              <h5 className="font-heading font-semibold text-sm text-[#5A459D] uppercase tracking-wider mb-6 flex items-center gap-2">
                <BookOpen size={16} />
                <span>Key Coursework & Competencies</span>
              </h5>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {courseWork.map((course, index) => (
                  <motion.div
                    key={course}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FFF8EF]/30 hover:bg-[#E9E4FF]/30 border border-[#DCCEFF]/20 transition-colors duration-200"
                  >
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-[#5A459D] flex-shrink-0" />
                    <span className="font-sans text-sm text-[#2B2440]/90 font-medium">
                      {course}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
