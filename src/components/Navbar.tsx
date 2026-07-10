"use client";

import { useState, useEffect } from "react";
import { Mail, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-[#DCCEFF]/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#" className="font-heading font-semibold text-xl tracking-tight text-[#2B2440]">
          Fatin <span className="text-[#5A459D] font-normal">Afifah</span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden lg:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[#2B2440]/80 hover:text-[#5A459D] font-sans text-sm font-medium transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            className="flex items-center gap-2 bg-[#E9E4FF] hover:bg-[#DCCEFF] text-[#5A459D] font-sans font-medium text-sm px-4 py-2 rounded-full border border-[#DCCEFF]/50 transition-all duration-200"
          >
            <Mail size={16} />
            <span>Connect</span>
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="lg:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-[#2B2440] hover:text-[#5A459D] focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-md border-b border-[#DCCEFF]/40 shadow-lg py-6 px-8 flex flex-col space-y-4 transition-all duration-200">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[#2B2440]/95 hover:text-[#5A459D] font-heading font-medium text-lg py-1 transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 bg-[#E9E4FF] hover:bg-[#DCCEFF] text-[#5A459D] font-sans font-semibold py-3 rounded-xl border border-[#DCCEFF] transition-colors"
          >
            <Mail size={18} />
            <span>Get in Touch</span>
          </a>
        </div>
      )}
    </nav>
  );
}
