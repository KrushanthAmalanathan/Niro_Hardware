"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import MouseParallax from "@/components/motion/MouseParallax";
import Button from "@/components/ui/Button";
import LockSpline from "@/components/three/LockSpline";

type Finish = "chrome" | "black" | "gold";

const FINISHES: { key: Finish; label: string; dot: string; img: string }[] = [
  { key: "chrome", label: "Chrome", dot: "bg-gray-300", img: "/images/locks/lock-chrome.png" },
  { key: "black", label: "Matte Black", dot: "bg-black ring-2 ring-orange-500", img: "/images/locks/lock-black.png" },
  { key: "gold", label: "Brushed Gold", dot: "bg-yellow-400", img: "/images/locks/lock-gold.png" },
];

const HIGHLIGHTS = [
  { title: "Grade A+", desc: "Premium build, contractor approved." },
  { title: "App Control", desc: "Convenient access + activity logs." },
  { title: "2-Year Warranty", desc: "Reliable coverage & support." },
];

export default function FeaturedProductHero() {
  const [finish, setFinish] = useState<Finish>("black");
  const [hi, setHi] = useState(0);

  const activeFinish = useMemo(
    () => FINISHES.find((f) => f.key === finish) ?? FINISHES[0],
    [finish]
  );

  // Auto-rotate highlights (and optionally finishes)
  useEffect(() => {
    const t = setInterval(() => {
      setHi((p) => (p + 1) % HIGHLIGHTS.length);
      // optional: also rotate finish
      setFinish((p) => {
        const idx = FINISHES.findIndex((f) => f.key === p);
        return FINISHES[(idx + 1) % FINISHES.length].key;
      });
    }, 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="featured" className="snap-section relative overflow-hidden bg-black py-20 md:py-28 border-t border-white/10">
      {/* warm spotlight like your reference */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-56 top-1/2 h-[780px] w-[780px] -translate-y-1/2 rounded-full bg-white/10 blur-[200px] opacity-40" />
  <div className="absolute left-1/3 top-1/3 h-[540px] w-[540px] rounded-full bg-white/10 blur-[170px] opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 grid items-center gap-14 lg:grid-cols-2">
        {/* LEFT */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-white/75"
          >
            ● New Arrival
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 16, filter: "blur(14px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mt-6 text-4xl md:text-6xl font-semibold leading-tight text-white"
          >
            Premium Security <br />
            <span className="text-orange-400">Redefined</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            viewport={{ once: true }}
            className="mt-5 max-w-xl text-white/70"
          >
            Experience the perfect blend of elegance and security with our flagship smart door lock.
            Engineered for modern homes, crafted for lasting performance.
          </motion.p>

          {/* Highlight chips (auto-rotating) */}
          <div className="mt-8 flex flex-wrap gap-3">
            {["Anti-rust coating", "Heavy-duty build", "2-year warranty"].map((t) => (
              <div
                key={t}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
              >
                {t}
              </div>
            ))}
          </div>

          {/* Finish selector (changes image) */}
          <div className="mt-10">
            <p className="mb-3 text-xs uppercase tracking-widest text-white/50">Select finish</p>
            <div className="flex flex-wrap gap-3">
              {FINISHES.map((f) => {
                const active = f.key === finish;
                return (
                  <button
                    key={f.key}
                    onClick={() => setFinish(f.key)}
                    className={[
                      "flex items-center gap-2 rounded-xl border px-4 py-2 text-sm backdrop-blur transition",
                      active
                        ? "border-orange-400/40 bg-orange-500/10 text-white"
                        : "border-white/10 bg-white/5 text-white/80 hover:border-white/25",
                    ].join(" ")}
                  >
                    <span className={`h-3 w-3 rounded-full ${f.dot}`} />
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-10 flex gap-4">
            <Link href="/products">
              <Button>Shop Now →</Button>
            </Link>
            <Link href="/contact">
              <Button variant="ghost">Learn More</Button>
            </Link>
          </div>
        </div>

        {/* RIGHT (parallax + floating chips + auto highlight) */}
        <div className="relative">
          <MouseParallax className="relative mx-auto max-w-[520px]" strength={16}>
            <div className="relative rounded-[36px] border border-white/10 bg-white/5 p-8 backdrop-blur-md">
              {/* product image */}
              <div className="relative mx-auto h-[440px] w-full">
  <LockSpline />
</div>

              {/* subtle background frame like reference */}
              <div className="pointer-events-none absolute inset-0" />
            </div>
          </MouseParallax>

          {/* floating chips */}
          <FloatingChip text="SECURITY" sub="Grade A+" x="72%" y="8%" tone="orange" />
          <FloatingChip text="SMART" sub="App Control" x="6%" y="62%" tone="orange" />

          {/* auto-rotating highlight card */}
          <motion.div
            className="mt-6 mx-auto max-w-[520px] rounded-2xl border border-white/10 bg-white/5 p-5 text-white/80 backdrop-blur"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={hi}
                initial={{ opacity: 0, y: 8, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(8px)" }}
                transition={{ duration: 0.5 }}
              >
                <div className="text-sm font-semibold text-white">{HIGHLIGHTS[hi].title}</div>
                <div className="mt-1 text-sm text-white/65">{HIGHLIGHTS[hi].desc}</div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingChip({
  text,
  sub,
  x,
  y,
  tone = "orange",
}: {
  text: string;
  sub: string;
  x: string;
  y: string;
  tone?: "orange" | "white";
}) {
  return (
    <motion.div
      className={[
        "absolute z-20 rounded-2xl border px-4 py-3 text-sm backdrop-blur-md shadow-lg",
        tone === "orange"
          ? "border-orange-400/20 bg-orange-500/10 text-white"
          : "border-white/15 bg-white/10 text-white/85",
      ].join(" ")}
      style={{ left: x, top: y }}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      animate={{ y: [0, -6, 0] }}
      transition={{
        default: { delay: 0.2, duration: 0.6 },
        y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <div className="text-[10px] uppercase tracking-widest opacity-70">{text}</div>
      <div className="font-medium">{sub}</div>
    </motion.div>
  );
}
