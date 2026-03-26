"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type Slide = {
  title: string;
  desc: string;
  tag: string;
};

export default function HeroSlider() {
  const slides: Slide[] = useMemo(
    () => [
      {
        tag: "Featured",
        title: "Smart Door Locks",
        desc: "Premium locks, cylinders, and accessories — contractor-ready stock.",
      },
      {
        tag: "Fast Moving",
        title: "Paints & Finishes",
        desc: "Nippon, Dulux, Kansai — interior & exterior solutions.",
      },
      {
        tag: "Pro Tools",
        title: "Bosch • Makita",
        desc: "Reliable tools & consumables for daily site work.",
      },
    ],
    []
  );

  const [i, setI] = useState(0);

  // autoplay
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 3500);
    return () => clearInterval(t);
  }, [slides.length]);

  const slide = slides[i];

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.title}
            initial={{ opacity: 0, x: 18, filter: "blur(8px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: -18, filter: "blur(8px)" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[170px]"
          >
            <div className="inline-flex items-center rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/70">
              {slide.tag}
            </div>

            <div className="mt-4 text-2xl font-semibold text-white">
              {slide.title}
            </div>

            <p className="mt-3 text-sm leading-relaxed text-white/70">
              {slide.desc}
            </p>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => setI((p) => (p + slides.length - 1) % slides.length)}
                className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white/75 hover:bg-white/10"
              >
                Prev
              </button>
              <button
                onClick={() => setI((p) => (p + 1) % slides.length)}
                className="rounded-xl bg-white px-3 py-2 text-xs font-medium text-black hover:opacity-90"
              >
                Next
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* dots */}
        <div className="mt-5 flex gap-2">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-2 w-2 rounded-full transition ${
                idx === i ? "bg-white" : "bg-white/25 hover:bg-white/45"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* subtle glow */}
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.12),transparent_55%)]" />
    </div>
  );
}
