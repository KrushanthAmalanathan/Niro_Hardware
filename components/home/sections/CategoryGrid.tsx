"use client";

import Link from "next/link";
import Container from "@/components/ui/Container";
import Lottie from "lottie-react";
import { useEffect, useState } from "react";

type AnimationMap = {
  paint: object | null;
  construction: object | null;
  tools: object | null;
  plumbing: object | null;
  locks: object | null;
  electrical: object | null;
};

const categories = [
  { name: "Paint & Finishes", href: "/products?cat=paint", no: "01", animation: "paint" },
  { name: "Cement & Materials", href: "/products?cat=cement", no: "02", animation: "construction" },
  { name: "Tools & Safety", href: "/products?cat=tools", no: "03", animation: "tools" },
  { name: "Plumbing & Pipes", href: "/products?cat=plumbing", no: "04", animation: "plumbing" },
  { name: "Locks & Hardware", href: "/products?cat=locks", no: "05", animation: "locks" },
  { name: "Electrical", href: "/products?cat=electrical", no: "06", animation: "electrical" },
] as const;

export default function CategoryGrid() {
  const [animations, setAnimations] = useState<AnimationMap>({
    paint: null,
    construction: null,
    tools: null,
    plumbing: null,
    locks: null,
    electrical: null,
  });

  useEffect(() => {
    const loadAnimation = async (
      key: keyof AnimationMap,
      path: string
    ) => {
      try {
        const res = await fetch(path);
        if (!res.ok) {
          throw new Error(`${key} animation not found: ${path}`);
        }
        const data = await res.json();
        setAnimations((prev) => ({ ...prev, [key]: data }));
      } catch (err) {
        console.error(`Failed to load ${key} animation:`, err);
      }
    };

    loadAnimation("paint", "/animations/paint.json");
    loadAnimation("construction", "/animations/construction-animation.json");
    loadAnimation("tools", "/animations/tools-driver-wrench.json");
    loadAnimation("plumbing", "/animations/plumbing.json");
    loadAnimation("locks", "/animations/locks.json");
    loadAnimation("electrical", "/animations/electrical.json");
  }, []);

  return (
    <section className="relative border-y border-white/10 py-20 md:py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-white/70">
              Explore Categories
            </p>

            <h2 className="text-3xl font-semibold leading-tight md:text-4xl lg:text-5xl">
              Shop by category
            </h2>

            <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
              Jump straight to the products you need for construction, repair,
              finishing, and home improvement.
            </p>
          </div>

          <Link
            className="inline-flex items-center text-sm font-medium text-white/70 transition hover:text-white"
            href="/products"
          >
            View all products
            <span className="ml-2">→</span>
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => {
            const animationData =
              c.animation === "paint"
                ? animations.paint
                : c.animation === "construction"
                  ? animations.construction
                  : c.animation === "tools"
                    ? animations.tools
                    : c.animation === "plumbing"
                      ? animations.plumbing
                      : c.animation === "locks"
                        ? animations.locks
                        : c.animation === "electrical"
                          ? animations.electrical
                          : null;

            return (
              <Link
                key={c.name}
                href={c.href}
                className="
                  group relative overflow-hidden rounded-3xl border border-white/10
                  bg-white/[0.03] p-6 md:p-7
                  min-h-[150px] md:min-h-[170px]
                  transition duration-300
                  hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06]
                "
              >
                {/* full-box animation background */}
                {animationData && (
                  <div className="pointer-events-none absolute inset-0 z-0 opacity-30">
                    <Lottie
                      animationData={animationData}
                      loop
                      className="h-full w-full scale-[1.05]"
                      rendererSettings={{
                        preserveAspectRatio: "xMidYMid slice",
                      }}
                    />
                  </div>
                )}

                {/* readability overlay */}
                <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/45 via-black/20 to-transparent" />

                {/* soft glow */}
                <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.08),transparent_35%)] opacity-60" />

                {/* top row */}
                <div className="relative z-10 flex items-start justify-between">
                  <span className="text-xs font-medium tracking-[0.2em] text-white/35">
                    {c.no}
                  </span>

                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60 transition group-hover:bg-white/10 group-hover:text-white/90">
                    Explore
                  </span>
                </div>

                {/* content */}
                <div className="relative z-10 mt-8">
                  <h3 className="max-w-[75%] text-xl font-semibold leading-snug text-white md:text-2xl">
                    {c.name}
                  </h3>

                  <div className="mt-5 inline-flex items-center text-sm text-white/65 transition group-hover:text-white">
                    View category
                    <span className="ml-2 transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </div>
                </div>

                {/* bottom accent */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-white/60 transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}