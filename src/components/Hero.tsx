"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-gradient-to-br from-[#FFF8EF] via-white to-[#FCEEF5]">
      {/* Decorative background shapes */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#E9E4FF]/40 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#FCEEF5]/50 rounded-full blur-3xl -z-10" />
      <div className="absolute top-10 right-1/4 w-48 h-48 bg-[#FFF8EF]/80 rounded-full blur-2xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12">
        
        {/* Left Column: Text Content */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex self-center lg:self-start items-center gap-2 bg-[#E9E4FF]/60 border border-[#DCCEFF] px-4 py-1.5 rounded-full text-[#5A459D] font-sans text-xs font-semibold uppercase tracking-wider"
          >
            <span>Aspiring Halal Executive</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-[#2B2440] leading-tight"
          >
            Fatin Nur Afifah <br className="hidden sm:inline" />
            <span className="text-[#5A459D]">binti Yusof</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-lg text-[#2B2440]/80 leading-relaxed max-w-xl mx-auto lg:mx-0"
          >
            Bachelor in Halal Industry Management (Honours) student at Universiti Teknologi MARA (UiTM) Shah Alam. Focused on halal assurance, food safety, quality compliance, and integrity.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-5 rounded-2xl bg-white/70 border border-[#DCCEFF]/50 shadow-sm max-w-xl mx-auto lg:mx-0"
          >
            <h2 className="font-heading font-semibold text-[#5A459D] text-sm uppercase tracking-wider mb-2 text-center lg:text-left">
              Career Objective
            </h2>
            <p className="font-sans text-sm text-[#2B2440]/90 leading-relaxed italic text-center lg:text-left">
              &ldquo;To apply my technical knowledge in halal standards, quality auditing, and food safety compliance in a progressive corporate environment, contributing to the preservation of halal integrity and industrial standards.&rdquo;
            </p>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
          >
            <a
              href="#projects"
              className="flex items-center justify-center gap-2 bg-[#5A459D] hover:bg-[#4D3A88] text-white font-sans font-semibold px-6 py-3.5 rounded-full shadow-md transition-all duration-200 hover:translate-x-1"
            >
              <span>View Projects</span>
              <ArrowRight size={18} />
            </a>

            <button
              disabled
              className="group relative flex items-center justify-center gap-2 bg-white text-[#2B2440]/50 border border-[#DCCEFF] font-sans font-semibold px-6 py-3.5 rounded-full cursor-not-allowed transition-all duration-200"
            >
              <Download size={18} />
              <span>Download CV</span>
              <span className="absolute -top-3 right-4 bg-[#FCEEF5] text-[#5A459D] text-[10px] font-bold border border-[#DCCEFF] px-2 py-0.5 rounded-full">
                Coming Soon
              </span>
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-[#2B2440]/70"
          >
            <span className="font-sans text-xs font-semibold uppercase tracking-wider text-[#2B2440]/50">
              Let&apos;s connect:
            </span>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#5A459D] transition-colors p-2 bg-white rounded-full border border-[#DCCEFF]/40 shadow-sm flex items-center justify-center"
              title="LinkedIn (Coming Soon)"
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="mailto:ftynnafifa04@gmail.com"
              className="hover:text-[#5A459D] transition-colors p-2 bg-white rounded-full border border-[#DCCEFF]/40 shadow-sm"
              title="Email Fatin"
            >
              <Mail size={20} />
            </a>
          </motion.div>
        </div>

        {/* Right Column: Profile Photo Placeholder */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
            className="relative"
          >
            {/* Elegant outer rings */}
            <div className="absolute inset-0 rounded-3xl border border-[#DCCEFF] rotate-3 scale-105" />
            <div className="absolute inset-0 rounded-3xl border border-[#E9E4FF] -rotate-3 scale-102 bg-gradient-to-tr from-[#E9E4FF]/40 to-[#FCEEF5]/40" />

            {/* Profile Card wrapper */}
            <div className="relative bg-white p-4 rounded-3xl border border-[#DCCEFF] shadow-xl max-w-xs sm:max-w-sm">
              <div className="w-64 h-80 rounded-2xl bg-gradient-to-br from-[#E9E4FF] via-white to-[#FCEEF5] flex flex-col items-center justify-center relative overflow-hidden border border-[#DCCEFF]/30">
                <Image
                  src="/images/profile-fatin.png"
                  alt="Fatin Nur Afifah binti Yusof"
                  fill
                  sizes="(max-width: 768px) 100vw, 256px"
                  className="object-cover"
                  priority
                />

                {/* Professional Name badge on mockup */}
                <div className="absolute bottom-6 left-0 right-0 text-center px-4">
                  <div className="inline-block bg-white/90 backdrop-blur-sm border border-[#DCCEFF] py-1.5 px-4 rounded-full shadow-sm">
                    <p className="font-heading font-semibold text-xs text-[#2B2440]">
                      Fatin Afifah
                    </p>
                    <p className="font-sans text-[9px] text-[#5A459D] font-medium tracking-wide">
                      UiTM Shah Alam
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
