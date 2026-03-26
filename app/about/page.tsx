"use client";

import Link from "next/link";
import { motion, useScroll, useTransform, Variants } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Clock3,
  MapPin,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
} from "lucide-react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 20 },
  },
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export default function AboutPage() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <main
      ref={containerRef}
      className="relative overflow-hidden bg-[#050505] text-white"
    >
      {/* Premium Background Glow with Parallax */}
      <motion.div style={{ y: bgY }} className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.04),transparent_50%)]" />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-[10%] top-[10%] h-[300px] w-[300px] rounded-full bg-white/[0.03] blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -40, 0], y: [0, 20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-[5%] bottom-[20%] h-[400px] w-[400px] rounded-full bg-white/[0.02] blur-[120px]"
        />
      </motion.div>

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center pt-28 pb-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16"
          >
            {/* Left Header */}
            <div className="max-w-2xl">
              <motion.div
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium uppercase tracking-widest text-white/70 backdrop-blur-md"
              >
                <BadgeCheck className="h-4 w-4" /> About Niro Hardware
              </motion.div>
              
              <motion.h1
                variants={fadeUp}
                className="mt-6 text-[2.5rem] font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-[4.5rem]"
              >
                Building trust, <br />
                <span className="bg-gradient-to-br from-white to-white/30 bg-clip-text text-transparent">
                  tool by tool.
                </span>
              </motion.h1>
              
              <motion.p
                variants={fadeUp}
                className="mt-5 text-[0.95rem] leading-relaxed text-white/50 sm:text-base lg:text-lg"
              >
                For over a decade, we have been the trusted backbone for homeowners,
                contractors, and businesses. We supply uncompromising quality,
                expert guidance, and dependable delivery ensuring your projects
                never pause.
              </motion.p>
              
              <motion.div variants={fadeUp} className="mt-8 flex gap-3">
                <Link
                  href="/shop"
                  className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                  View Products
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>

            {/* Right Compact Stats Grid - Uses 2x2 on Mobile instead of huge stacked list! */}
            <motion.div variants={fadeUp} className="grid grid-cols-2 gap-3 sm:gap-4 relative z-10">
              {[
                { icon: Clock3, val: "10+", label: "Years Exp." },
                { icon: Users, val: "1000+", label: "Customers" },
                { icon: Building2, val: "2", label: "Branches" },
                { icon: Truck, val: "Fast", label: "Delivery" },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="flex flex-col items-center justify-center rounded-[1.25rem] border border-white/5 bg-white/[0.02] p-5 text-center shadow-[0_8px_30px_rgba(0,0,0,0.2)] backdrop-blur-xl sm:p-6 transition-colors hover:bg-white/[0.04]"
                >
                  <stat.icon className="h-5 w-5 text-white/40 mb-3" />
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {stat.val}
                  </div>
                  <div className="text-[10px] sm:text-xs font-medium uppercase tracking-widest text-white/40">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FRAME 2: MISSION, VISION & THE NIRO STANDARD */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center py-20 border-b border-white/10 bg-white/[0.01]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col gap-16 md:gap-24">
          
          {/* A. COMPACT MISSION / VISION */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid gap-4 sm:grid-cols-2 lg:gap-6"
          >
            {[
              {
                title: "Our Mission",
                desc: "To provide premium hardware products, trusted guidance, and fastest fulfillment for every project need to keep you working.",
              },
              {
                title: "Our Vision",
                desc: "To be the definitive local hardware destination universally known for extreme reliability, exceptional brand quality, and customer satisfaction.",
              },
            ].map((card, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden rounded-[1.5rem] border border-white/5 bg-gradient-to-b from-white/[0.04] to-transparent p-6 sm:p-8"
              >
                <div className="absolute inset-0 bg-white/[0.02] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <h3 className="text-xl font-semibold tracking-tight text-white mb-2">
                  {card.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">
                  {card.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>

          {/* B. THE NIRO STANDARD */}
          <div>
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="text-center max-w-2xl mx-auto mb-10 md:mb-16"
            >
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                The Niro Standard
              </h2>
              <p className="mt-3 text-sm text-white/50">
                Everything we do is designed around speed, durability, and practical support.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 sm:gap-4"
            >
              {[
                {
                  icon: ShieldCheck,
                  title: "Trusted Brands",
                  desc: "We exclusively stock tools and fittings rigorously tested for serious workload.",
                },
                {
                  icon: Wrench,
                  title: "Expert Guidance",
                  desc: "Unsure what you need? Our seasoned team finds your exact project solution.",
                },
                {
                  icon: Truck,
                  title: "Swift Delivery",
                  desc: "With our specialized fleet, heavy materials reach your site without the hassle.",
                },
                {
                  icon: Building2,
                  title: "Bulk & B2B",
                  desc: "Dedicated support and contractor pricing tiers for ongoing construction.",
                },
              ].map((val, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="group flex flex-row items-center sm:flex-col sm:items-start sm:justify-start gap-4 rounded-[1.25rem] border border-white/5 bg-white/[0.03] p-5 transition-colors hover:border-white/10 hover:bg-white/[0.06]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] transition-transform group-hover:scale-110">
                    <val.icon className="h-5 w-5 text-white/80" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white sm:mt-1">{val.title}</h4>
                    <p className="mt-1 text-[11px] leading-5 text-white/40">{val.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </section>

      {/* 4. BRANCHES & CTA MINIMIZED (Packed beautifully into one row on Desktop, minimal stack on Mobile) */}
      <section className="relative min-h-[100dvh] flex flex-col justify-center py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
            {/* Branches Card Mini */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-[1.5rem] border border-white/5 bg-white/[0.02] p-6 lg:p-8"
            >
              <h3 className="text-xl font-bold tracking-tight text-white mb-6">Our Locations</h3>
              <div className="flex flex-col gap-3">
                {[
                  { name: "Main Showroom", loc: "Central Hardware District" },
                  { name: "Trade Depot", loc: "Industrial Supply Park" },
                ].map((b, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.02, x: 5 }}
                    className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.03] p-4 transition-colors hover:bg-white/[0.06] cursor-default"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.05]">
                      <MapPin className="h-4 w-4 text-white/40" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{b.name}</div>
                      <div className="text-[11px] text-white/40 mt-0.5">{b.loc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* CTA Card Mini */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="flex flex-col justify-center rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.05] to-transparent p-6 text-center lg:p-10 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
            >
              <h2 className="text-2xl font-bold text-white tracking-tight">Let’s build together.</h2>
              <p className="mt-2 text-sm text-white/50 max-w-sm mx-auto">
                Get the products you need, when you need them. Reach out for bulk inquiries or specialized tool supply.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-white/[0.1] hover:scale-105"
                >
                  Get in Touch
                </Link>
                <Link
                  href="/shop"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-medium text-black transition hover:scale-105"
                >
                  <ArrowRight className="h-4 w-4" /> Explore Shop
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}