"use client";

import { motion } from "framer-motion";
import { ShieldAlert, GraduationCap, FileCheck } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "Food Handler Training Certification",
      institution: "Ministry of Health (MOH) Malaysia Approved Training",
      status: "Certified",
      icon: <FileCheck className="text-[#5A459D]" size={24} />,
      desc: "Mandatory training on food hygiene, safe food preparation, sanitation, and prevention of foodborne diseases.",
      badgeBg: "bg-[#FFF8EF] text-[#B87A00]"
    },
    {
      title: "HACCP & GMP Awareness Study",
      institution: "Universiti Teknologi MARA (UiTM)",
      status: "Academic Accomplishment",
      icon: <GraduationCap className="text-[#5A459D]" size={24} />,
      desc: "Comprehensive academic study on Hazard Analysis Critical Control Point (HACCP) planning, GMP documentation, and implementation guidelines.",
      badgeBg: "bg-[#E9E4FF] text-[#5A459D]"
    },
    {
      title: "Typhoid Vaccination Compliance",
      institution: "Klinik Kesihatan Shah Alam",
      status: "Compliant & Active",
      icon: <ShieldAlert className="text-[#5A459D]" size={24} />,
      desc: "Valid health and immunization compliance required for active field auditing, food handling, and abattoir operations.",
      badgeBg: "bg-[#FCEEF5] text-[#C44D87]"
    }
  ];

  return (
    <section id="certifications" className="py-24 bg-[#FFF8EF]/20 border-y border-[#DCCEFF]/20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
            Professional Credentials
          </h2>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
            Certifications & Compliance
          </h3>
          <p className="font-sans text-base text-[#2B2440]/75">
            Key professional certifications, vaccinations, and training accomplishments validating my readiness for active operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-[#DCCEFF]/60 p-6 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#E9E4FF] via-[#DCCEFF] to-[#FCEEF5]" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-[#E9E4FF]/40 border border-[#DCCEFF]/30 rounded-2xl">
                    {cert.icon}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${cert.badgeBg}`}>
                    {cert.status}
                  </span>
                </div>

                <h4 className="font-heading font-bold text-base text-[#2B2440]">
                  {cert.title}
                </h4>
                
                <p className="font-sans text-xs text-[#2B2440]/80 leading-relaxed font-semibold">
                  {cert.institution}
                </p>

                <p className="font-sans text-xs text-[#2B2440]/75 leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
