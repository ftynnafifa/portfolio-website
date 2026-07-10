"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  const contactDetails = [
    {
      icon: <Mail size={20} className="text-[#5A459D]" />,
      title: "Email Address",
      value: "ftynnafifa04@gmail.com",
      href: "mailto:ftynnafifa04@gmail.com"
    },
    {
      icon: <Phone size={20} className="text-[#5A459D]" />,
      title: "Phone Number",
      value: "+60 11-3196 7441",
      href: "tel:+601131967441"
    },
    {
      icon: <MapPin size={20} className="text-[#5A459D]" />,
      title: "Location",
      value: "Shah Alam, Selangor, Malaysia",
      href: null
    }
  ];

  return (
    <section id="contact" className="py-24 bg-[#FFF8EF]/20 border-t border-[#DCCEFF]/20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-2">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#5A459D]">
            Get In Touch
          </h2>
          <h3 className="font-heading font-bold text-3xl sm:text-4xl text-[#2B2440]">
            Contact & Inquiry
          </h3>
          <p className="font-sans text-base text-[#2B2440]/75">
            Feel free to connect for opportunities, collaborations, or inquiries in Halal Industry and Quality Management.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
          
          {/* Left Column: Contact details and professional promise */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h4 className="font-heading font-bold text-xl text-[#2B2440]">
                Let&apos;s discuss how I can add value
              </h4>
              <p className="font-sans text-sm text-[#2B2440]/80 leading-relaxed">
                Whether you represent a corporate compliance audit firm, a halal food producer, or a logistics provider, I would love to connect and contribute my skills.
              </p>
            </div>

            <div className="space-y-4">
              {contactDetails.map((detail) => (
                <div 
                  key={detail.title}
                  className="flex gap-4 p-4 bg-white border border-[#DCCEFF]/40 rounded-2xl shadow-xs"
                >
                  <div className="flex-shrink-0 p-2.5 bg-[#E9E4FF]/60 border border-[#DCCEFF]/30 rounded-xl h-fit">
                    {detail.icon}
                  </div>
                  <div>
                    <h5 className="font-heading font-semibold text-xs text-[#2B2440]/55 uppercase tracking-wider">
                      {detail.title}
                    </h5>
                    {detail.href ? (
                      <a 
                        href={detail.href}
                        className="font-sans text-sm font-semibold text-[#2B2440] hover:text-[#5A459D] transition-colors mt-1 block"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <span className="font-sans text-sm font-semibold text-[#2B2440] mt-1 block">
                        {detail.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}

              {/* LinkedIn status */}
              <div className="flex gap-4 p-4 bg-white border border-[#DCCEFF]/40 rounded-2xl shadow-xs opacity-80">
                <div className="flex-shrink-0 p-2.5 bg-[#E9E4FF]/60 border border-[#DCCEFF]/30 rounded-xl h-fit text-[#5A459D] flex items-center justify-center">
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
                </div>
                <div className="relative w-full">
                  <h5 className="font-heading font-semibold text-xs text-[#2B2440]/55 uppercase tracking-wider">
                    LinkedIn
                  </h5>
                  <span className="font-sans text-sm font-semibold text-[#2B2440]/40 mt-1 block">
                    linkedin.com (Coming Soon)
                  </span>
                  <span className="absolute right-0 top-0 text-[9px] font-bold bg-[#FCEEF5] text-[#5A459D] px-2 py-0.5 rounded-full border border-[#DCCEFF]/40">
                    Inactive
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-3xl border border-[#DCCEFF] shadow-sm">
            <h4 className="font-heading font-bold text-lg text-[#2B2440] mb-6">
              Send a Direct Message
            </h4>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-12 text-center"
              >
                <div className="p-4 bg-[#E9E4FF] text-[#5A459D] rounded-full mb-4 border border-[#DCCEFF]">
                  <CheckCircle2 size={40} />
                </div>
                <h5 className="font-heading font-bold text-lg text-[#2B2440] mb-2">
                  Thank You, Message Sent!
                </h5>
                <p className="font-sans text-sm text-[#2B2440]/75 max-w-sm">
                  Your message has been successfully received. I will review it and get back to you as soon as possible.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-sans text-xs font-semibold text-[#5A459D] hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="font-heading font-semibold text-xs text-[#2B2440]">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Fatim Afifah"
                      className="w-full font-sans text-sm px-4 py-3 rounded-xl border border-[#DCCEFF] bg-white text-[#2B2440] placeholder-[#2B2440]/40 focus:outline-hidden focus:ring-1 focus:ring-[#5A459D] focus:border-[#5A459D] transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="font-heading font-semibold text-xs text-[#2B2440]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="example@mail.com"
                      className="w-full font-sans text-sm px-4 py-3 rounded-xl border border-[#DCCEFF] bg-white text-[#2B2440] placeholder-[#2B2440]/40 focus:outline-hidden focus:ring-1 focus:ring-[#5A459D] focus:border-[#5A459D] transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="font-heading font-semibold text-xs text-[#2B2440]">
                    Inquiry Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    required
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    placeholder="Internship Opportunity / Inquiry"
                    className="w-full font-sans text-sm px-4 py-3 rounded-xl border border-[#DCCEFF] bg-white text-[#2B2440] placeholder-[#2B2440]/40 focus:outline-hidden focus:ring-1 focus:ring-[#5A459D] focus:border-[#5A459D] transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="font-heading font-semibold text-xs text-[#2B2440]">
                    Message Detail
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="State your details or inquiries here..."
                    className="w-full font-sans text-sm px-4 py-3 rounded-xl border border-[#DCCEFF] bg-white text-[#2B2440] placeholder-[#2B2440]/40 focus:outline-hidden focus:ring-1 focus:ring-[#5A459D] focus:border-[#5A459D] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 bg-[#5A459D] hover:bg-[#4D3A88] text-white font-sans font-semibold py-3.5 rounded-xl shadow-xs transition-colors disabled:bg-[#5A459D]/60"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
