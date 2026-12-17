"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Sparkles,
  Copy,
  Check,
  Heart,
} from "lucide-react";
import { LinkedInIcon } from "./Icons";
import { soundManager } from "./SoundEffects";

export default function ContactSection() {
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedItem(label);
    soundManager.playChime("pop");
    setTimeout(() => setCopiedItem(null), 2500);
  };

  return (
    <section id="contact" className="relative py-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-sky-100 text-[#326789] text-xs font-bold uppercase tracking-wider mb-4 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-sky-500 fill-sky-200" />
            <span>Start a Conversation</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#243B53] font-display tracking-tight mb-4"
          >
            Have a Project in Mind?
          </motion.h2>

          <p className="text-base sm:text-lg text-[#243B53]/85 font-medium">
            Let&apos;s create something meaningful together!
          </p>
        </div>

        {/* Contact Info Card */}
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between p-6 sm:p-8 rounded-[32px] glass-card border border-white/95 shadow-xl relative overflow-hidden"
          >
            <div>
              <h3 className="text-2xl font-bold text-[#243B53] font-display mb-2">
                Get in Touch
              </h3>
              <p className="text-sm text-[#243B53]/80 mb-5 leading-relaxed">
                Whether you need a high-performance ad campaign, social media roadmap, or marketing strategy audit,
                my inbox is always open.
              </p>

              {/* Direct Info List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                {/* Email */}
                <div className="p-3 rounded-2xl bg-white/90 border border-sky-100 flex items-center justify-between group shadow-xs">
                  <div
                    onClick={() => soundManager.playChime("pop")}
                    className="flex items-center gap-3 truncate text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#326789] flex items-center justify-center group-hover:bg-[#326789] group-hover:text-white transition-colors">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <p className="text-[10px] uppercase font-bold text-[#326789]">Email</p>
                      <p className="text-sm font-semibold text-[#243B53] truncate">
                        snehas10072002@gmail.com
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy("snehas10072002@gmail.com", "email")}
                    className="p-2 rounded-xl text-slate-400 hover:text-[#326789] hover:bg-sky-50 transition-colors"
                    title="Copy email"
                  >
                    {copiedItem === "email" ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Phone */}
                <div className="p-3 rounded-2xl bg-white/90 border border-sky-100 flex items-center justify-between group shadow-xs">
                  <a
                    href="tel:+916238265468"
                    onClick={() => soundManager.playChime("pop")}
                    className="flex items-center gap-3 truncate text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#326789] flex items-center justify-center group-hover:bg-[#326789] group-hover:text-white transition-colors">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#326789]">Phone</p>
                      <p className="text-sm font-semibold text-[#243B53]">
                        +91 6238265468
                      </p>
                    </div>
                  </a>
                  <button
                    onClick={() => handleCopy("+916238265468", "phone")}
                    className="p-2 rounded-xl text-slate-400 hover:text-[#326789] hover:bg-sky-50 transition-colors"
                    title="Copy phone"
                  >
                    {copiedItem === "phone" ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Location */}
                <div className="p-3 rounded-2xl bg-white/90 border border-sky-100 flex items-center gap-3 shadow-xs">
                  <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#326789] flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[#326789]">Location</p>
                    <p className="text-sm font-semibold text-[#243B53]">
                      Palakkad, Kerala, India
                    </p>
                  </div>
                </div>

                {/* WhatsApp Quick Chat */}
                <div className="p-3 rounded-2xl bg-white/90 border border-emerald-100 flex items-center justify-between group shadow-xs">
                  <a
                    href="https://wa.me/916238265468?text=Hi%20Sneha%2C%20I%20saw%20your%20portfolio%20and%20would%20love%20to%20connect!"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playChime("pop")}
                    className="flex items-center gap-3 truncate text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                      <span className="text-lg">💬</span>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-emerald-700">WhatsApp</p>
                      <p className="text-sm font-semibold text-[#243B53]">
                        Chat on WhatsApp
                      </p>
                    </div>
                  </a>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                    Quick Reply
                  </span>
                </div>

                {/* LinkedIn Placeholder */}
                <div className="p-3 rounded-2xl bg-white/90 border border-sky-100 flex items-center justify-between group shadow-xs">
                  <a
                    href="https://www.linkedin.com/in/sneha-digitalmarketer"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => soundManager.playChime("pop")}
                    className="flex items-center gap-3 truncate text-left"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-[#326789] flex items-center justify-center group-hover:bg-[#326789] group-hover:text-white transition-colors">
                      <LinkedInIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase font-bold text-[#326789]">LinkedIn</p>
                      <p className="text-sm font-semibold text-[#243B53]">
                        Connect on LinkedIn
                      </p>
                    </div>
                  </a>
                  <span className="text-xs font-semibold text-[#326789] bg-sky-50 px-2.5 py-1 rounded-full border border-sky-100">
                    Active
                  </span>
                </div>
              </div>
            </div>

            {/* Finish Section: Realistic Animated Girl Standing Beside a Pastel Blue Mailbox, Waving Goodbye */}
            <div className="relative pt-3 border-t border-sky-100 mt-auto">
              <div className="p-2 rounded-2xl bg-gradient-to-r from-[#D9EEFF] to-[#EAE4FF] border border-white flex items-center gap-2 shadow-sm">
                {/* Mailbox SVG + Sneha Realistic Cutout Figure */}
                <div className="w-14 h-16 relative flex-shrink-0 flex items-end">
                  {/* Pastel Blue Mailbox */}
                  <svg viewBox="0 0 60 70" className="w-9 h-12 absolute left-0 bottom-0 z-10" fill="none">
                    <rect x="18" y="36" width="5" height="30" rx="2.5" fill="#326789" />
                    <rect x="6" y="18" width="28" height="20" rx="6" fill="#A8D8F0" stroke="#326789" strokeWidth="1.8" />
                    <path d="M6 18 C6 9, 34 9, 34 18 Z" fill="#82B9D9" stroke="#326789" strokeWidth="1.8" />
                    <line x1="36" y1="28" x2="36" y2="14" stroke="#E24B5C" strokeWidth="2.2" strokeLinecap="round" />
                    <polygon points="36,14 43,17 36,20" fill="#E24B5C" />
                    <rect x="12" y="16" width="14" height="10" rx="1.5" fill="#FFFFFF" stroke="#326789" strokeWidth="1" transform="rotate(-10 12 16)" />
                  </svg>

                  {/* Realistic Sneha Figure standing beside mailbox */}
                  <div className="w-11 h-16 absolute right-0 bottom-0 z-20">
                    <img
                      src="/images/sneha-official-cropped.png"
                      alt="Sneha S waving goodbye beside mailbox"
                      className="w-full h-full object-contain"
                    />
                    {/* Waving hand badge */}
                    <span className="absolute -top-1 right-0 text-xs select-none">
                      👋
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-[11px] font-bold text-[#326789] uppercase tracking-wider flex items-center gap-1">
                    <span>Sneha says goodbye!</span>
                    <Heart className="w-3 h-3 text-rose-500 fill-rose-400" />
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
