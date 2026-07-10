"use client";

import { ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-[#DCCEFF]/60 py-12 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
        
        {/* Left Side: Branding & Subtitle */}
        <div className="flex flex-col items-center md:items-start space-y-2 text-center md:text-left">
          <a href="#" className="font-heading font-bold text-lg text-[#2B2440]">
            Fatin <span className="text-[#5A459D] font-normal">Afifah</span>
          </a>
          <p className="font-sans text-xs text-[#2B2440]/70 max-w-sm">
            Bachelor in Halal Industry Management (Honours) Student at UiTM Shah Alam. Focused on halal assurance, food safety, and compliance.
          </p>
        </div>

        {/* Right Side: Back to Top & Copyright */}
        <div className="flex flex-col items-center md:items-end space-y-4">
          
          <button
            onClick={handleScrollToTop}
            className="p-2.5 bg-[#E9E4FF] hover:bg-[#DCCEFF] text-[#5A459D] rounded-full border border-[#DCCEFF]/40 shadow-xs transition-colors duration-200"
            aria-label="Back to Top"
          >
            <ArrowUp size={16} />
          </button>

          <p className="font-sans text-[11px] text-[#2B2440]/50 font-medium">
            &copy; {new Date().getFullYear()} Fatin Nur Afifah binti Yusof. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
