"use client";

import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import CountUp from "@/components/motion/CountUp";
import { Clock3, BadgeCheck, Boxes, MapPin, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function WelcomeSection() {
  return (
    <section className="relative flex flex-col justify-center min-h-[calc(100dvh-76px)] md:min-h-0 md:block overflow-hidden border-y border-white/10 bg-black py-8 md:py-16 lg:py-20">
      {/* Premium dark layered background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_22%,rgba(255,255,255,0.06),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(255,255,255,0.045),transparent_20%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.03),transparent_35%),linear-gradient(180deg,#000000_0%,#050505_50%,#080808_100%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />
        <div className="absolute left-1/2 top-0 h-[360px] w-[360px] -translate-x-1/2 rounded-full bg-white/[0.03] blur-3xl" />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-[0.54fr_0.46fr] lg:gap-10 xl:gap-14">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[620px]"
          >
            <span className="font-body inline-flex items-center rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 md:px-4 md:py-2 text-[9px] md:text-[11px] font-medium uppercase tracking-[0.18em] text-white/68 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              About Niro Hardware
            </span>

            <h2 className="font-body mt-4 md:mt-6 text-[2.25rem] font-bold leading-[0.95] tracking-[-0.05em] text-white md:text-[3.35rem] lg:text-[4rem] xl:text-[4.45rem]">
              Welcome to
              <br />
              <span className="bg-gradient-to-b from-white to-white/72 bg-clip-text text-transparent">
                Niro Hardware
              </span>
            </h2>

            <p className="font-body mt-3 md:mt-7 max-w-[580px] text-[0.85rem] md:text-[1rem] leading-[1.6] md:leading-[1.9] text-white/62 sm:text-[1.04rem]">
              Niro Hardware is a trusted destination for premium construction
              tools, hardware supplies, fittings, and essential materials.
              Serving contractors, businesses, and homeowners, we focus on
              quality, reliability, and products you can confidently build with.
            </p>

            <div className="mt-5 md:mt-9 flex flex-wrap gap-2 md:gap-3">
              <Link
                href="/about"
                className="group inline-flex h-10 md:h-12 items-center justify-center rounded-full bg-white px-5 md:px-7 text-[0.85rem] md:text-[0.95rem] font-semibold text-black transition-all duration-300 hover:-translate-y-[1px] hover:bg-white/90 hover:shadow-[0_12px_35px_rgba(255,255,255,0.10)]"
              >
                <span className="flex items-center gap-2 md:gap-3">
                  Learn More
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>

              <Link
                href="/contact"
                className="group inline-flex h-10 md:h-12 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] px-5 md:px-7 text-[0.85rem] md:text-[0.95rem] font-semibold text-white transition-all duration-300 hover:-translate-y-[1px] hover:border-white/20 hover:bg-white/[0.07] hover:shadow-[0_10px_30px_rgba(255,255,255,0.03)]"
              >
                <span className="flex items-center gap-2 md:gap-3">
                  <MapPin className="h-3 w-3 md:h-4 md:w-4 transition-all duration-300 group-hover:-translate-y-[1px] group-hover:translate-x-[1px] group-hover:scale-105" />
                  Contact / Location
                </span>
              </Link>
            </div>

            <div className="hidden md:flex mt-8 flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white/42">
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                Premium hardware solutions
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                Trusted by contractors
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-white/40" />
                Bulk orders available
              </span>
            </div>
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.08 }}
            className="w-full"
          >
            <div className="mx-auto max-w-[500px]">
              {/* Logo showcase - scaled up slightly on mobile */}
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.75, ease: "easeOut" }}
                className="relative overflow-hidden rounded-[1.4rem] md:rounded-[1.8rem] border border-white/10 bg-white/[0.035] p-3 md:p-4 shadow-[0_18px_50px_rgba(0,0,0,0.42)] backdrop-blur-xl sm:p-5"
              >
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),transparent_32%,transparent_70%,rgba(255,255,255,0.02))]" />
                <div className="absolute inset-x-0 top-0 h-px bg-white/10" />

                <div className="relative flex items-center justify-center overflow-hidden rounded-[1.1rem] md:rounded-[1.45rem] border border-white/8 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.045),rgba(255,255,255,0.012)_48%,transparent_72%)] px-3 py-6 md:px-4 md:py-6 sm:px-5 sm:py-7">

                  {/* Glow */}
                  <motion.div
                    animate={{ opacity: [0.16, 0.26, 0.16], scale: [1, 1.05, 1] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute h-[180px] w-[180px] md:h-[220px] md:w-[220px] rounded-full bg-white/10 blur-3xl"
                  />

                  {/* Logo */}
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                    className="relative h-[180px] w-full max-w-[240px] sm:h-[230px] sm:max-w-[300px] md:h-[280px] md:max-w-[360px]"
                  >
                    <Image
                      src="/images/niro-logo.png"
                      alt="Niro Hardware"
                      fill
                      priority
                      className="object-contain scale-110 drop-shadow-[0_18px_40px_rgba(0,0,0,0.82)]"
                      sizes="(max-width: 1024px) 100vw, 360px"
                    />
                  </motion.div>

                </div>
              </motion.div>

              {/* Compact stats */}
              <div className="mt-3 md:mt-4 grid grid-cols-3 gap-1.5 md:gap-3">
                <CompactStatCard
                  icon={<Clock3 className="h-3 w-3 md:h-4 md:w-4 text-white/65" />}
                  value={<CountUp to={10} suffix="+" />}
                  label={
                    <>
                      <span className="md:hidden">Years Exp.</span>
                      <span className="hidden md:inline">
                        Years
                        <br />
                        Experience
                      </span>
                    </>
                  }
                />

                <CompactStatCard
                  icon={<BadgeCheck className="h-3 w-3 md:h-4 md:w-4 text-white/65" />}
                  value={<CountUp to={40} suffix="+" />}
                  label={
                    <>
                      <span className="md:hidden">Top Brands</span>
                      <span className="hidden md:inline">
                        Trusted
                        <br />
                        Brands
                      </span>
                    </>
                  }
                />

                <CompactStatCard
                  icon={<Boxes className="h-3 w-3 md:h-4 md:w-4 text-white/65" />}
                  value={<CountUp to={1000} suffix="+" />}
                  label={
                    <>
                      <span className="md:hidden">Products</span>
                      <span className="hidden md:inline">
                        Products
                        <br />
                        Available
                      </span>
                    </>
                  }
                />
              </div>

              {/* Bottom note - smaller */}
              <div className="mt-2 md:mt-4 rounded-[0.85rem] md:rounded-[1.15rem] border border-white/8 bg-white/[0.03] px-3 py-2 md:px-4 md:py-3 text-center shadow-[0_8px_24px_rgba(0,0,0,0.18)]">
                <p className="font-body text-[0.65rem] md:text-[0.9rem] italic text-white/46">
                  Bulk orders, project supply support, and contractor pricing
                  available.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function CompactStatCard({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: React.ReactNode;
  label: React.ReactNode;
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.22, ease: "easeOut" }}
      className="rounded-[0.85rem] md:rounded-[1.2rem] border border-white/10 bg-white/[0.045] p-2 md:px-4 md:py-4 shadow-[0_10px_24px_rgba(0,0,0,0.24)] backdrop-blur-lg"
    >
      <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-1.5 md:gap-3">
        <div className="flex h-6 w-6 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-[0.6rem] md:rounded-[0.95rem] border border-white/8 bg-white/[0.055]">
          {icon}
        </div>

        <div>
          <div className="font-body flex justify-center md:justify-start items-center text-[0.9rem] md:text-[1.45rem] font-semibold leading-none text-white">
            {value}
          </div>
          <div className="font-body mt-1 md:mt-1.5 text-[0.55rem] md:text-[0.84rem] leading-[1.2] md:leading-6 text-white/56">
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}