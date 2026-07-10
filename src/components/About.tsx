"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, ClipboardCheck } from "lucide-react";

export default function About() {
  const corePillars = [
    {
      icon: <ShieldCheck size={28} className="text-[#5A459D]" />,
      title: "Halal Assurance",
      description: "Dedicated to preserving halal integrity across supply chains, ensuring compliance with JAKIM guidelines and international halal standards.",
      bg: "bg-[#FFF8EF]"
    },
    {
      icon: <Award size={28} className="text-[#5A459D]" />,
      title: "Food Safety & Quality",
      description: "Passionate about hygiene, hazard analysis (HACCP), GMP, and preventive controls to protect consumer health and trust.",
      bg: "bg-[#FCEEF5]"
    },
    {
      icon: <ClipboardCheck size={28} className="text-[#5A459D]" />,
      title: "Audit & Compliance",
      description: "Trained in performing detailed compliance checks, field audits, and documentation review to maintain strict industrial standards.",
      bg: "bg-[#E9E4FF]"
    }
  ];

  return (
    <section id="about" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Heading and Pillar Cards */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <div className="space-y-2">
              <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
                Professional Profile
              </h2>
              <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
                Preserving Quality & <span className="text-[#5A459D]">Halal Integrity</span>
              </h3>
            </div>
            
            <p className="font-sans text-base text-[#2B2440]/80 leading-relaxed">
              My academic foundation and practical field exposure equip me with the technical skillset needed to evaluate, audit, and safeguard industrial quality standards.
            </p>

            <div className="flex flex-col space-y-4 pt-4">
              {corePillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className={`flex gap-4 p-5 rounded-2xl border border-[#DCCEFF]/30 shadow-sm ${pillar.bg}`}
                >
                  <div className="flex-shrink-0 p-2 bg-white rounded-xl shadow-sm border border-[#DCCEFF]/20 h-fit">
                    {pillar.icon}
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-sm text-[#2B2440]">
                      {pillar.title}
                    </h4>
                    <p className="font-sans text-xs text-[#2B2440]/80 mt-1 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Bio & Core Values */}
          <div className="lg:col-span-7 space-y-6 lg:pl-6 pt-2">
            <h4 className="font-heading font-semibold text-[#2B2440] text-xl">
              About Fatin Afifah
            </h4>
            <div className="space-y-4 font-sans text-base text-[#2B2440]/80 leading-relaxed">
              <p>
                I am currently pursuing a **Bachelor in Halal Industry Management (Honours)** at **Universiti Teknologi MARA (UiTM) Shah Alam**. My academic journey has been driven by a strong passion for halal assurance, food safety, quality management, and regulatory compliance.
              </p>
              <p>
                Through hands-on academic projects, field audits, abattoir studies, and leadership experiences, I continue to bridge the gap between classroom knowledge and industrial requirements. I believe that maintaining halal integrity goes beyond a label—it is a promise of cleanliness, safety, compliance, and high quality.
              </p>
              <p>
                As a fast learner and detail-oriented student, I thrive in collaborative, team-oriented environments. I enjoy analyzing operational guidelines, conducting risk assessments, and designing compliance plans that align with JAKIM standards and food safety regulations.
              </p>
            </div>

            {/* Core Competencies Brief */}
            <div className="bg-[#FFF8EF]/50 border border-[#DCCEFF]/40 rounded-3xl p-6 mt-8">
              <h5 className="font-heading font-semibold text-[#5A459D] text-sm uppercase tracking-wider mb-4">
                Core Professional Values
              </h5>
              <div className="grid grid-cols-2 gap-4 text-sm font-sans text-[#2B2440]">
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5A459D]" />
                  <span>Detail-Oriented Review</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5A459D]" />
                  <span>Collaborative Mindset</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5A459D]" />
                  <span>Proactive Auditor</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5A459D]" />
                  <span>Continuous Learner</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
