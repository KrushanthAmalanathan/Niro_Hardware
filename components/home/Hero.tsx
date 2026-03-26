"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-screen w-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Black background */}
      <div className="absolute inset-0 bg-black" />

      {/* 🎥 90% Screen Video Frame */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="
          relative
          h-[90vh]
          w-[90vw]
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-black
          shadow-2xl
        "
      >
        {/* Video */}
        <video
          className="hero-pan-right absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>

        {/* Slight dark overlay */}
        <div className="pointer-events-none absolute inset-0 bg-black/10" />

        {/* Smooth loop fade */}
        <div className="pointer-events-none absolute inset-0 loop-fade-mask" />

        {/* Glass edge */}
        <div className="pointer-events-none absolute inset-0 ring-1 ring-white/10" />
      </motion.div>
    </section>
  );
}
