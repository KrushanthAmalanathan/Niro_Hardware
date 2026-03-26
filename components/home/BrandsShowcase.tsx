"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import Container from "@/components/ui/Container";
import { motion } from "framer-motion";

type Brand = { name: string; logo: string };

const BRANDS: Brand[] = [
  { name: "Nippon", logo: "/images/brands/nippon.png" },
  { name: "Dulux", logo: "/images/brands/dulux.png" },
  { name: "Bosch", logo: "/images/brands/bosch.png" },
  { name: "Makita", logo: "/images/brands/makita.png" },
  { name: "asian-paints", logo: "/images/brands/asian-paints.png" },
  { name: "Hettich", logo: "/images/brands/hettich.png" },
  { name: "3M", logo: "/images/brands/3m.png" },
  { name: "Kansai", logo: "/images/brands/kansai.png" },
];

function brandHref(name: string) {
  return `/products?brand=${encodeURIComponent(name)}`;
}

function LogoPill({ brand }: { brand: Brand }) {
  return (
    <Link href={brandHref(brand.name)} className="block focus:outline-none">
      <motion.div
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="brand-card group relative flex h-[4.5rem] items-center gap-4 rounded-full border border-white/10 bg-white/[0.04] px-6 transition-colors duration-300 hover:border-white/30 hover:bg-white/[0.08] hover:shadow-[0_0_20px_rgba(255,255,255,0.05)] cursor-pointer"
        title={`View ${brand.name} products`}
      >
        <div className="relative h-10 w-24 sm:w-28 transition-transform duration-300 group-hover:scale-105">
          <Image
            src={brand.logo}
            alt={brand.name}
            fill
            className="object-contain opacity-70 transition-opacity duration-300 group-hover:opacity-100"
            sizes="112px"
          />
        </div>
        <div className="h-6 w-px bg-white/10 transition-colors duration-300 group-hover:bg-white/20" />
        <span className="font-heading text-[0.9rem] font-semibold tracking-wide text-white/60 transition-colors duration-300 group-hover:text-white">
          {brand.name}
        </span>
      </motion.div>
    </Link>
  );
}

function LogoTile({ brand }: { brand: Brand }) {
  return (
    <Link
      href={brandHref(brand.name)}
      className="brand-card group relative flex min-h-[180px] flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-white/20 hover:bg-white/10"
      title={`View ${brand.name} products`}
    >
      <div className="relative h-12 w-28">
        <Image
          src={brand.logo}
          alt={brand.name}
          fill
          className="object-contain opacity-90 group-hover:opacity-100"
          sizes="112px"
        />
      </div>
      <div className="text-sm font-semibold text-white/85">{brand.name}</div>
      <div className="text-xs text-white/55 group-hover:text-white/70">
        Explore →
      </div>
    </Link>
  );
}

export default function BrandsShowcase() {
  const marqueeList = [...BRANDS, ...BRANDS];

  return (
    <section className="border-t border-white/10 py-20 md:py-24">
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-2xl">
            <Reveal>
              <h2 className="text-3xl font-semibold md:text-4xl lg:text-5xl">
                Popular brands
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
                We only bring brands we confidently recommend for durability,
                finish quality, and site performance.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Link
              href="/brands"
              className="inline-flex h-11 items-center rounded-full border border-white/10 bg-white/5 px-5 text-sm font-medium text-white/80 transition hover:bg-white/10 hover:text-white"
            >
              Explore Brand Catalogues
            </Link>
          </Reveal>
        </div>

        {/* Marquee */}
        <Reveal delay={0.12}>
          <div className="mt-8 md:mt-10 overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] border border-white/10 bg-white/[0.035] p-5 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.12)] backdrop-blur-xl transition-all duration-500 hover:bg-white/[0.05] hover:border-white/20">
            <div className="relative flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <motion.div
                className="flex w-max shrink-0 gap-4 py-2"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                  duration: 25,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                {marqueeList.map((b, i) => (
                  <LogoPill key={`${b.name}-${i}`} brand={b} />
                ))}
              </motion.div>
            </div>

            <div className="mt-5 text-center font-body text-[9px] md:text-[11px] font-medium uppercase tracking-widest text-white/40">
              <span className="md:hidden">Swipe to explore • Tap to view products</span>
              <span className="hidden md:inline">Swipe to explore • Click a brand to view products</span>
            </div>
          </div>
        </Reveal>

        {/* Grid (Hidden on Mobile) */}
        <Reveal delay={0.16}>
          <div className="mt-8 hidden md:grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {BRANDS.map((b) => (
              <LogoTile key={b.name} brand={b} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}