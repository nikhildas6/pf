"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Phone, Compass } from "lucide-react";
import { LinkedInIcon } from "./Icons";
import { soundManager } from "./SoundEffects";

export default function HeroSection() {
  const handleScrollTo = (id: string) => {
    soundManager.playChime("sparkle");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-start justify-start pt-28 pb-24 sm:pb-28 overflow-hidden"
    >
      {/* Full-Screen Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/sneha-hero.png"
          alt="Sneha S — Digital Marketing Executive"
          className="w-full h-full object-cover object-[70%_center]"
        />
        {/* Soft Light Veil From the Left So the Text Stays Readable and the Person Stays Visible on the Right */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/75 to-white/35 sm:via-white/65 sm:to-transparent" />
      </div>

      {/* Text Block on Top-Left of the Image: Heading, Subheading, Description, CTAs, Socials */}
      <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex">
        <div className="max-w-xl w-full flex flex-col items-start text-left">
        {/* Main Heading: "Hi, I'm Sneha!" */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#243B53] tracking-tight font-display leading-[1.1] mb-4"
        >
          Hi, I&apos;m{" "}
          <span className="relative inline-block text-[#326789]">
            Sneha!
            {/* Pastel highlight underline brush */}
            <motion.span
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="absolute left-0 bottom-1.5 h-3 bg-[#A8D8F0]/40 -z-10 rounded-full"
            />
          </span>
        </motion.h1>

        {/* Subheading: "Turning Creative Ideas Into Social Growth." */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.7 }}
          className="text-xl sm:text-2xl md:text-3xl font-bold text-[#326789] tracking-tight mb-5"
        >
          Turning Creative Ideas Into Social Growth.
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="text-base sm:text-lg text-[#243B53]/85 leading-relaxed max-w-xl mb-8"
        >
          I&apos;m a Digital Marketing Executive passionate about{" "}
          <strong className="text-[#326789] font-semibold">performance marketing</strong>,{" "}
          <strong className="text-[#326789] font-semibold">SMM</strong>, creative storytelling,
          and helping brands grow through data-driven strategies.
        </motion.p>

        {/* Action Buttons: "Explore My Journey" & "Let's Connect" */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="flex flex-wrap items-center justify-start gap-4 mb-6"
        >
          <button
            onClick={() => handleScrollTo("journey")}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#326789] hover:bg-[#254f6b] text-white font-semibold text-base shadow-lg shadow-[#326789]/25 hover:shadow-xl hover:shadow-[#326789]/35 transition-all transform hover:-translate-y-1 active:translate-y-0 group cursor-pointer"
          >
            <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform" />
            <span>Explore My Journey</span>
          </button>

          <button
            onClick={() => handleScrollTo("contact")}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full glass-card hover:bg-white/95 text-[#243B53] font-semibold text-base border border-white shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1 active:translate-y-0 group cursor-pointer"
          >
            <span>Let&apos;s Connect</span>
            <span className="text-lg group-hover:scale-125 transition-transform">💌</span>
          </button>
        </motion.div>

        {/* Animated Social Media Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="flex items-center justify-start gap-3"
        >
          <span className="text-xs font-semibold text-[#326789]/70 uppercase tracking-wider mr-1">
            Connect:
          </span>
          <button
            type="button"
            onClick={() => soundManager.playChime("pop")}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#326789] hover:text-[#254f6b] hover:bg-white transition-all transform hover:scale-110 shadow-sm"
            title="Email Sneha"
          >
            <Mail className="w-4 h-4" />
          </button>
          <a
            href="https://www.linkedin.com/in/sneha-digitalmarketer"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundManager.playChime("pop")}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#326789] hover:text-[#254f6b] hover:bg-white transition-all transform hover:scale-110 shadow-sm"
            title="LinkedIn Profile"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href="tel:+916238265468"
            onClick={() => soundManager.playChime("pop")}
            className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-[#326789] hover:text-[#254f6b] hover:bg-white transition-all transform hover:scale-110 shadow-sm"
            title="Call Sneha"
          >
            <Phone className="w-4 h-4" />
          </a>
        </motion.div>
        </div>
      </div>

      {/* Bottom Info Bar Over the Image */}
      <div className="absolute inset-x-3 sm:inset-x-8 bottom-4 sm:bottom-6 z-10 py-2.5 px-4 rounded-2xl bg-white/90 backdrop-blur-md border border-white/95 shadow-md flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
          <span className="text-xs font-bold text-[#243B53]">
            ✦ Sneha S • Digital Marketer
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-[#243B53]">Palakkad, Kerala</span>
          <button
            type="button"
            onClick={() => handleScrollTo("about")}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#326789] bg-sky-50 hover:bg-sky-100 px-2.5 py-0.5 rounded-full cursor-pointer transition-colors"
          >
            Scroll to Start Journey
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="inline-flex"
            >
              <ArrowDown className="w-3 h-3" />
            </motion.span>
          </button>
        </div>
      </div>
    </section>
  );
}
