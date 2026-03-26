"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

type Brand = {
  name: string;
  // optional: logo url in /public/images/brands/...
  logo?: string;
};

const BRANDS: Brand[] = [
  { name: "Nippon" },
  { name: "ICI" },
  { name: "Dulux" },
  { name: "Asian Paints" },
  { name: "Bosch" },
  { name: "Stanley" },
  { name: "Makita" },
  { name: "Hettich" },
  { name: "Kansai" },
  { name: "3M" },
];

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

export default function BrandBubbles() {
  const bubbles = useMemo(() => {
    return BRANDS.map((b, i) => {
      // positions as percentages inside the box
      const x = rand(8, 92);
      const y = rand(12, 88);

      // bubble size
      const size = rand(70, 120);

      // gentle motion ranges
      const dx = rand(-18, 18);
      const dy = rand(-14, 14);

      // different timings
      const duration = rand(7, 13);
      const delay = rand(0, 1.6);

      return { ...b, i, x, y, size, dx, dy, duration, delay };
    });
  }, []);

  return (
    <div className="relative h-[320px] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      {/* soft vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:44px_44px]" />

      {bubbles.map((b) => (
        <motion.button
          key={b.i}
          className="group absolute grid place-items-center rounded-full border border-white/12 bg-black/30 text-white/80 backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.05)]"
          style={{
            left: `${b.x}%`,
            top: `${b.y}%`,
            width: b.size,
            height: b.size,
            transform: "translate(-50%, -50%)",
          }}
          initial={{ opacity: 0, scale: 0.6, filter: "blur(10px)" }}
          animate={{
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            x: [0, b.dx, 0],
            y: [0, b.dy, 0],
          }}
          transition={{
            opacity: { duration: 0.6, delay: b.delay },
            scale: { duration: 0.6, delay: b.delay },
            filter: { duration: 0.6, delay: b.delay },
            x: { duration: b.duration, repeat: Infinity, ease: "easeInOut" },
            y: { duration: b.duration + 1.2, repeat: Infinity, ease: "easeInOut" },
          }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.98 }}
          aria-label={b.name}
          type="button"
        >
          {/* glow ring */}
          <span className="pointer-events-none absolute inset-[-2px] rounded-full opacity-0 transition group-hover:opacity-100
            [background:radial-gradient(140px_circle_at_50%_50%,rgba(255,255,255,0.22),transparent_55%)]" />

          {/* brand text (replace with logo later if you want) */}
          <span className="px-3 text-center text-xs font-medium leading-tight">
            {b.name}
          </span>
        </motion.button>
      ))}

      {/* bottom hint */}
      <div className="pointer-events-none absolute bottom-3 left-4 text-xs text-white/60">
        Hover a bubble to highlight a brand
      </div>
    </div>
  );
}
