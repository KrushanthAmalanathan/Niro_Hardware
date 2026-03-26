"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const BRANDS = ["Nippon", "Dulux", "Bosch", "Makita", "Stanley", "Hettich", "3M", "Kansai"];

type Bubble = {
  name: string;
  x: number;
  y: number;
  size: number;
  dx: number;
  dy: number;
  duration: number;
  delay: number;
};

function rand(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function Gear({
  size,
  left,
  top,
  duration,
  reverse = false,
  opacity = 0.22,
}: {
  size: number;
  left: string;
  top: string;
  duration: number;
  reverse?: boolean;
  opacity?: number;
}) {
  return (
    <motion.div
      className="absolute rounded-full border border-white/20 bg-white/5 backdrop-blur-sm"
      style={{ width: size, height: size, left, top, opacity }}
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration, repeat: Infinity, ease: "linear" }}
    >
      <div className="absolute inset-0 rounded-full [mask-image:radial-gradient(circle,transparent_56%,black_57%)] bg-white/10" />
      {Array.from({ length: 10 }).map((_, i) => (
        <div
          key={i}
          className="absolute left-1/2 top-1/2 h-2 w-3 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-white/15"
          style={{
            transform: `translate(-50%, -50%) rotate(${i * 36}deg) translateY(${size / 2 - 4}px)`,
          }}
        />
      ))}
      <div className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/40 ring-1 ring-white/15" />
    </motion.div>
  );
}

export default function BrandCloudGears() {
  const [bubbles, setBubbles] = useState<Bubble[] | null>(null);

  // ✅ Generate random layout only on the client (after mount)
  useEffect(() => {
    const data: Bubble[] = BRANDS.map((name) => {
      const x = rand(10, 90);
      const y = rand(18, 82);
      const size = rand(84, 120);
      const dx = rand(-16, 16);
      const dy = rand(-12, 12);
      const duration = rand(7, 13);
      const delay = rand(0, 0.8);
      return { name, x, y, size, dx, dy, duration, delay };
    });

    setBubbles(data);
  }, []);

  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-white/10 bg-white/5">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-0 opacity-30 [background:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.08)_1px,transparent_0)] [background-size:44px_44px]" />

      {/* Cloud background */}
      <div className="absolute inset-0">
        <Image
          src="/images/brands/Nippon-cloud.png"   // <-- change to your real file name
          alt="Brand cloud"
          fill
          className="object-cover opacity-[0.22]"
        />
        <div className="absolute inset-0 bg-black/45" />
      </div>

      {/* Gears */}
      <div className="absolute inset-0">
        <Gear size={160} left="58%" top="18%" duration={18} />
        <Gear size={110} left="72%" top="44%" duration={14} reverse />
        <Gear size={90} left="16%" top="52%" duration={12} />
        <Gear size={70} left="30%" top="64%" duration={9} reverse opacity={0.18} />
      </div>

      {/* ✅ Render bubbles ONLY after client mount to avoid hydration mismatch */}
      {bubbles ? (
        bubbles.map((b) => (
          <motion.button
            key={b.name}
            type="button"
            className="group absolute grid place-items-center rounded-full border border-white/15 bg-black/35 text-white/85 backdrop-blur-md shadow-[0_0_0_1px_rgba(255,255,255,0.06)]"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: b.size,
              height: b.size,
              transform: "translate(-50%, -50%)",
            }}
            initial={{ opacity: 0, scale: 0.7, filter: "blur(10px)" }}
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
              y: { duration: b.duration + 1.3, repeat: Infinity, ease: "easeInOut" },
            }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.98 }}
          >
            <span
              className="pointer-events-none absolute inset-[-2px] rounded-full opacity-0 transition group-hover:opacity-100
              [background:radial-gradient(160px_circle_at_50%_50%,rgba(255,255,255,0.20),transparent_55%)]"
            />
            <span className="px-3 text-center text-xs font-semibold">{b.name}</span>
          </motion.button>
        ))
      ) : (
        // loading placeholder so layout doesn't jump
        <div className="absolute inset-0" />
      )}

      <div className="pointer-events-none absolute bottom-3 left-4 text-xs text-white/60">
        Hover bubbles — gears keep rotating
      </div>
    </div>
  );
}
