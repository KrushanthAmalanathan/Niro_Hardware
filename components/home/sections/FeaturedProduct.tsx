"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/motion/Reveal";

function FloatingChip({
  text,
  x,
  y,
}: {
  text: string;
  x: string;
  y: string;
}) {
  return (
    <motion.div
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  className="absolute z-20 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/80 backdrop-blur-md shadow-lg"
  style={{ left: x, top: y }}
  animate={{ y: [0, -6, 0] }}
  transition={{
    default: { delay: 0.4, duration: 0.6 },
    y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
  }}
>
  {text}
</motion.div>

  );
}

export default function FeaturedProduct() {
  return (
    <section className="relative overflow-hidden bg-black py-28">
      {/* Warm spotlight */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-1/2 h-[650px] w-[650px] -translate-y-1/2 rounded-full bg-orange-500/20 blur-[160px]" />
        <div className="absolute left-1/3 top-1/3 h-[500px] w-[500px] rounded-full bg-orange-400/10 blur-[140px]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        {/* LEFT */}
        <div>
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs text-white/70">
              🔒 New Arrival
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="mt-6 text-5xl font-semibold leading-tight text-white">
              Premium Security <br />
              <span className="text-orange-400">Redefined</span>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-white/65">
              Experience the perfect blend of elegance and security with our
              flagship smart door lock. Engineered for modern homes, crafted for
              lasting performance.
            </p>
          </Reveal>

          {/* Feature pills */}
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                "Anti-rust coating",
                "Heavy-duty build",
                "2-year warranty",
              ].map((f) => (
                <div
                  key={f}
                  className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 backdrop-blur"
                >
                  {f}
                </div>
              ))}
            </div>
          </Reveal>

          {/* Finish selector */}
          <Reveal delay={0.2}>
            <div className="mt-10">
              <p className="mb-3 text-xs uppercase tracking-widest text-white/50">
                Select finish
              </p>
              <div className="flex gap-3">
                {[
                  { name: "Chrome", color: "bg-gray-300" },
                  { name: "Matte Black", color: "bg-black ring-2 ring-orange-500" },
                  { name: "Brushed Gold", color: "bg-yellow-400" },
                ].map((f) => (
                  <button
                    key={f.name}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:border-white/30"
                  >
                    <span className={`h-3 w-3 rounded-full ${f.color}`} />
                    {f.name}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          {/* CTA */}
          <Reveal delay={0.25}>
            <div className="mt-10 flex gap-4">
              <button className="rounded-xl bg-orange-500 px-6 py-3 font-medium text-black hover:bg-orange-400">
                Shop Now →
              </button>
              <button className="rounded-xl border border-white/15 px-6 py-3 text-white/80 hover:border-white/40">
                Learn More
              </button>
            </div>
          </Reveal>
        </div>

       {/* RIGHT – product visual */}
<div className="relative flex justify-center">
  {/* Product */}
  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    viewport={{ once: true }}
    className="relative z-10"
  >
    <motion.img
      src="/images/products/smart-lock.png"
      alt="Smart Door Lock"
      className="h-[420px] drop-shadow-[0_40px_80px_rgba(0,0,0,0.6)]"
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 120 }}
    />
  </motion.div>

  {/* Floating Feature Chips */}
  <FloatingChip text="Grade A+" x="-22%" y="8%" />
  <FloatingChip text="App Control" x="85%" y="58%" />
</div>

      </div>
    </section>
  );
}
