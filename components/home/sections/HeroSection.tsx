"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-black">
      {/* ========================= */}
      {/* ✅ DESKTOP / TABLET (md+) */}
      {/* ========================= */}
      <div className="hidden md:block">
        <div className="relative h-screen w-screen overflow-hidden bg-black">
          {/* 🎥 Background Video */}
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src="/videos/hero3.mp4" type="video/mp4" />
          </video>

          {/* Dark gradient for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />

          {/* CONTENT OVER VIDEO */}
          <div className="relative z-10 flex h-full items-center">
            <div
              className="
                ml-10 max-w-xl md:ml-20
                fhd:max-w-2xl
                qhd:max-w-3xl
                uhd:max-w-4xl
              "
            >
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="
                  mb-4 inline-block rounded-full border border-white/20 bg-white/10
                  px-4 py-2 text-xs text-white/80
                  fhd:text-sm fhd:px-5 fhd:py-2.5
                  qhd:text-base qhd:px-6 qhd:py-3
                "
              >
                Limited Time Paint Offer
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.1 }}
                className="
                  text-4xl font-semibold leading-tight text-white md:text-6xl
                  fhd:text-7xl
                  qhd:text-8xl
                  uhd:text-9xl
                "
              >
                Bring Color.
                <br />
                <span className="text-white/70">Bring Life to Your Walls.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="
                  mt-6 text-base text-white/70 md:text-lg
                  fhd:text-xl
                  qhd:text-2xl
                "
              >
                Premium interior & exterior paints with long-lasting finish,
                vibrant colors, and contractor-trusted quality — now at special
                launch prices.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.3 }}
                className="mt-8"
              >
                <button
                  className="
                    rounded-full bg-white px-6 py-3 text-sm font-medium text-black
                    hover:bg-white/90 transition
                    fhd:px-8 fhd:py-4 fhd:text-base
                    qhd:px-10 qhd:py-5 qhd:text-lg
                  "
                >
                  Explore Paint Collection
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* ✅ MOBILE (below md) */}
      {/* ========================= */}
      <div className="md:hidden h-[calc(100dvh-76px)] w-full overflow-hidden">
        <div className="flex h-full flex-col px-5 pb-5 pt-16">
          {/* TEXT */}
          <div className="flex-none">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-3 inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white/90"
            >
              Limited Time Paint Offer
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mb-2 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl"
            >
              Bring Color.
              <br />
              <span className="text-white/70">Bring Life to Your Walls.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mb-4 mt-3 text-sm leading-relaxed text-white/70 sm:mb-6"
            >
              Premium interior & exterior paints with long-lasting finish, vibrant
              colors, and contractor-trusted quality — now at special launch prices.
            </motion.p>
          </div>

          {/* 🎥 VIDEO ONLY (no slider) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mt-2 sm:mt-4 w-full flex-1 overflow-hidden min-h-0 rounded-3xl sm:rounded-[32px] border border-white/10 bg-zinc-900 shadow-2xl"
          >
            <div className="absolute inset-0 h-full w-full">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
              >
                <source src="/videos/hero2.mp4" type="video/mp4" />
              </video>

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent mix-blend-multiply" />
            </div>
          </motion.div>

          {/* button wrapper with top gap */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-4 sm:mt-5 flex-none flex justify-start"
          >
            <button className="group w-full sm:w-auto inline-flex justify-center items-center gap-2 rounded-full border border-white/15 bg-white px-7 py-3.5 text-sm font-semibold text-black shadow-lg transition-all duration-300 hover:scale-[1.02] hover:bg-zinc-100 active:scale-95">
              Explore Paint Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}