"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";

import Container from "@/components/ui/Container";
import Reveal from "@/components/motion/Reveal";
import CardGlow from "@/components/motion/CardGlow";
import Lottie from "lottie-react";

/**
 * ValueProps Component
 * Features a sticky product showcase with a scroll-linked swipe indicator.
 */

const items = [
  {
    title: "Contractor-ready stock",
    desc: "Reliable hardware, tools, and fittings for repairs, installations, and project work.",
  },
  {
    title: "Quality products",
    desc: "A carefully selected range of durable products for home, workshop, and site use.",
  },
  {
    title: "Fast delivery / pickup",
    desc: "Quick collection and delivery options to help you get what you need without delay.",
  },
  {
    title: "Helpful guidance",
    desc: "Practical product support to help you choose the right item for every job.",
  },
];

const products = [
  {
    name: "Door Lock 01",
    price: "LKR 4,850",
    color: "Antique Brass",
    retailer: "Premium Entry Series",
    image: "/images/lock/edit 2.png",
    description:
      "Elegant premium door lock with a refined antique brass finish, designed for secure residential and office entrances.",
    badge: "BEST SELLER",
    features: ["Secure Entry", "Premium Finish", "Heavy Build"],
  },
  {
    name: "Claw Hammer",
    price: "LKR 2,200",
    color: "Steel / Yellow",
    retailer: "ProHand Tools",
    image: "/images/lock/image 2.png",
    description:
      "Strong and balanced claw hammer built for carpentry, repairs, and general-purpose construction work.",
    badge: "WORKSHOP PICK",
    features: ["Strong Head", "Comfort Grip", "Multi Purpose"],
  },
  {
    name: "Chainsaw Pro",
    price: "LKR 38,500",
    color: "Orange / Grey",
    retailer: "PowerCut Series",
    image: "/images/lock/image 3.png",
    description:
      "Heavy-duty chainsaw built for powerful cutting performance, outdoor jobs, and professional site use.",
    badge: "HEAVY DUTY",
    features: ["Power Cutting", "Durable Build", "Pro Control"],
  },
  {
    name: "Measuring Tape",
    price: "LKR 1,450",
    color: "Black / Yellow",
    retailer: "BuildMax Tools",
    image: "/images/lock/image 4.png",
    description:
      "Retractable measuring tape designed for accurate measurements in fitting, layout, and installation work.",
    badge: "ESSENTIAL",
    features: ["Accurate Scale", "Easy Grip", "Retractable Body"],
  },
  {
    name: "Cordless Drill",
    price: "LKR 18,900",
    color: "Red / Black",
    retailer: "Torque Line",
    image: "/images/lock/image 5.png",
    description:
      "Versatile cordless drill for drilling and fastening jobs, ideal for home improvement and trade applications.",
    badge: "TOP PICK",
    features: ["High Torque", "Cordless Power", "Easy Handling"],
  },
  {
    name: "Safety Work Gloves",
    price: "LKR 1,250",
    color: "Black / Yellow",
    retailer: "SafeGrip Wear",
    image: "/images/lock/image 6.png",
    description:
      "Protective work gloves that provide strong grip, better comfort, and reliable hand safety for daily tasks.",
    badge: "SAFETY GEAR",
    features: ["Hand Protection", "Strong Grip", "Comfort Fit"],
  },
];

export default function ValueProps() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [shimmerIndex, setShimmerIndex] = useState(0);
  const [swipeAnimation, setSwipeAnimation] = useState<object | null>(null);
  const [showHint, setShowHint] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const resetTimer = () => {
    setShowHint(false);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setShowHint(true);
    }, 5000);
  };


  useEffect(() => {
    fetch("/animations/Swipe Gesture Up.json")
      .then((res) => res.json())
      .then((data) => {
        console.log("Swipe animation loaded successfully");
        setSwipeAnimation(data);
      })
      .catch((err) => console.error("Failed to load swipe animation:", err));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setShimmerIndex((prev) => (prev + 1) % items.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    resetTimer();
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [activeIndex]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest < 0.98) {
      resetTimer();
    } else {
      setShowHint(false);
      if (timerRef.current) clearTimeout(timerRef.current);
    }

    const maxIndex = products.length - 1;
    const nextIndex = Math.max(
      0,
      Math.min(maxIndex, Math.round(latest * maxIndex))
    );

    setActiveIndex((prev) => {
      if (prev !== nextIndex) {
        setDirection(nextIndex > prev ? 1 : -1);
        return nextIndex;
      }
      return prev;
    });
  });

  const activeProduct = useMemo(() => products[activeIndex], [activeIndex]);

  return (
    <section
      ref={sectionRef}
      className="relative border-y border-white/10 bg-black"
      style={{ height: `${products.length * 100}vh` }}
    >
      <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-hidden">
        <Container className="relative h-full">
          <div className="mx-auto flex h-full max-w-[1720px] items-center justify-center px-4 py-6 sm:py-8 sm:px-6 lg:px-8 xl:px-10">
            <div className="flex h-full w-full flex-col justify-center gap-4 sm:gap-6 lg:grid lg:grid-rows-[1fr_auto] lg:gap-8">
              {/* TOP CONTENT */}
              <div className="flex h-full min-h-0 flex-col items-center gap-0 lg:grid lg:grid-cols-[minmax(0,1.08fr)_minmax(480px,0.92fr)] lg:gap-14 xl:gap-16">
                {/* LEFT IMAGE SIDE */}
                <div className="flex h-[40%] sm:h-auto w-full min-h-0 items-center justify-center lg:h-full">
                  <div className="relative flex h-full w-full items-center justify-center sm:h-[clamp(300px,40vh,500px)] lg:h-full px-4 lg:px-10 xl:px-12">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={activeProduct.image}
                        custom={direction}
                        initial={{
                          opacity: 0,
                          x: direction === 1 ? -70 : 70,
                          scale: 0.97,
                        }}
                        animate={{
                          opacity: 1,
                          x: 0,
                          scale: 1,
                        }}
                        exit={{
                          opacity: 0,
                          x: direction === 1 ? 70 : -70,
                          scale: 0.985,
                        }}
                        transition={{
                          duration: 0.75,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-0 flex items-center justify-center"
                      >
                        <div className="relative flex h-full w-full items-center justify-center px-8 py-8 lg:px-10 lg:py-10 xl:px-12 xl:py-12">
                          <div className="relative h-full w-full">
                            <Image
                              src={activeProduct.image}
                              alt={activeProduct.name}
                              fill
                              priority
                              className="object-contain object-center"
                              sizes="(max-width: 1024px) 100vw, 56vw"
                            />
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* RIGHT DETAILS SIDE */}
                <div className="flex h-[60%] sm:h-full min-h-0 w-full flex-col justify-start items-center sm:items-start lg:justify-center">
                  <div className="w-full max-w-[560px]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeProduct.name}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        transition={{
                          duration: 0.55,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex flex-col justify-center"
                      >
                        <div className="mb-3 flex items-center justify-between gap-4 sm:mb-6">
                          <span className="font-body inline-flex rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-white/75 sm:px-4 sm:py-1.5 sm:text-[11px]">
                            {activeProduct.badge}
                          </span>

                          <span className="font-body text-[10px] font-medium tracking-[0.22em] text-white/45 sm:text-xs">
                            {String(activeIndex + 1).padStart(2, "0")} /{" "}
                            {String(products.length).padStart(2, "0")}
                          </span>
                        </div>

                        <h3 className="font-heading text-[1.25rem] font-semibold leading-[1.1] tracking-[0.01em] text-white sm:text-[2.25rem] lg:text-[3.35rem] 2xl:text-[3.65rem]">
                          {activeProduct.name}
                        </h3>

                        <p className="font-body mt-1 sm:mt-1.5 max-w-[500px] text-[0.75rem] leading-relaxed text-white/60 line-clamp-2 sm:line-clamp-none sm:text-[1rem] sm:leading-8 xl:text-[1.05rem]">
                          {activeProduct.description}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-1.5 sm:mt-8 sm:gap-3">
                          {activeProduct.features.map((feature, i) => (
                            <motion.span
                              key={feature}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.28, delay: i * 0.06 }}
                              className="feature-light group relative overflow-hidden rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 text-[9px] text-white/70 sm:px-4 sm:py-2 sm:text-sm"
                            >
                              <span className="font-body relative z-10 font-medium tracking-[0.01em] transition-colors duration-300 group-hover:text-white sm:text-[0.92rem]">
                                {feature}
                              </span>
                            </motion.span>
                          ))}
                        </div>

                        <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-10 sm:gap-5 xl:gap-8">
                          <div className="min-w-0">
                            <p className="font-body text-[8px] font-medium tracking-[0.22em] text-white/40 sm:text-[11px]">
                              PRICE
                            </p>
                            <p className="font-body mt-0.5 text-[0.8rem] font-semibold tracking-[0.01em] text-white sm:mt-2 sm:text-[1.05rem] xl:text-[1.1rem]">
                              {activeProduct.price}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <p className="font-body text-[8px] font-medium tracking-[0.22em] text-white/40 sm:text-[11px]">
                              COLOR
                            </p>
                            <p className="font-body mt-0.5 text-[0.8rem] font-semibold tracking-[0.01em] text-white sm:mt-2 sm:text-[1.05rem] xl:text-[1.1rem]">
                              {activeProduct.color}
                            </p>
                          </div>

                          <div className="min-w-0">
                            <p className="font-body text-[8px] font-medium tracking-[0.22em] text-white/40 sm:text-[11px]">
                              RETAILER
                            </p>
                            <p className="font-body mt-0.5 text-[0.8rem] font-semibold tracking-[0.01em] text-white sm:mt-2 sm:text-[1.05rem] xl:text-[1.1rem]">
                              {activeProduct.retailer}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center gap-4 sm:mt-10 xl:mt-12">
                          <div className="flex items-center gap-2.5">
                            {products.map((_, i) => (
                              <button
                                key={i}
                                onClick={() => {
                                  setDirection(i > activeIndex ? 1 : -1);
                                  setActiveIndex(i);
                                }}
                                className={`h-2.5 w-2.5 rounded-full transition-all ${i === activeIndex
                                  ? "scale-110 bg-white"
                                  : "bg-white/15 hover:bg-white/30"
                                  }`}
                                aria-label={`Go to product ${i + 1}`}
                                type="button"
                              />
                            ))}
                          </div>

                          <div className="h-[2px] flex-1 rounded-full bg-white/10">
                            <motion.div
                              className="h-full rounded-full bg-white"
                              animate={{
                                width: `${((activeIndex + 1) / products.length) * 100}%`,
                              }}
                              transition={{
                                duration: 0.45,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* MOBILE ONLY: Typewriter "Magic" Reveal */}
                    <div className="mt-8 flex flex-col gap-1.5 border-t border-white/10 pt-6 sm:hidden">
                      <motion.h4
                        key={`title-${activeIndex}`}
                        variants={{
                          hidden: { opacity: 0 },
                          visible: { opacity: 1, transition: { staggerChildren: 0.03, delayChildren: 0.1 } },
                        }}
                        initial="hidden"
                        animate="visible"
                        className="font-heading text-[0.8rem] font-semibold tracking-wide text-white/80"
                      >
                        {items[activeIndex % items.length].title.split("").map((char, idx) => (
                          <motion.span
                            key={idx}
                            variants={{
                              hidden: { opacity: 0, y: 4 },
                              visible: { opacity: 1, y: 0, transition: { duration: 0.2 } },
                            }}
                            className="inline-block"
                          >
                            {char === " " ? "\u00A0" : char}
                          </motion.span>
                        ))}
                      </motion.h4>

                      <motion.p
                        key={`desc-${activeIndex}`}
                        variants={{
                          hidden: { opacity: 0 },
                          visible: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.4 } },
                        }}
                        initial="hidden"
                        animate="visible"
                        className="font-body text-[0.7rem] font-light leading-relaxed text-white/50"
                      >
                        {items[activeIndex % items.length].desc.split(" ").map((word, idx) => (
                          <motion.span
                            key={idx}
                            variants={{
                              hidden: { opacity: 0, y: 3 },
                              visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
                            }}
                            className="inline-block mr-[0.25em]"
                          >
                            {word}
                          </motion.span>
                        ))}
                      </motion.p>
                    </div>
                  </div>
                </div>
              </div>

              {/* BOTTOM 4 CARDS (Hidden on mobile) */}
              <div className="hidden sm:grid grid-cols-2 gap-2 sm:gap-4 md:grid-cols-4 lg:grid-cols-4">
                {items.map((item, i) => (
                  <Reveal key={item.title} delay={0.08 + i * 0.05} className="h-full">
                    <CardGlow>
                      <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.03] px-3 py-3 transition duration-300 hover:bg-white/[0.05] sm:min-h-[110px] sm:rounded-xl sm:px-5 sm:py-4">
                        <div className="shine-effect-container">
                          <div
                            className={`shine-ray ${shimmerIndex === i ? "active" : ""}`}
                            key={`${i}-${shimmerIndex === i}`}
                          />
                        </div>

                        <h4 className="font-body relative z-10 text-[0.7rem] sm:text-[0.85rem] font-semibold leading-tight tracking-tight text-white/90 sm:text-base">
                          {item.title}
                        </h4>
                        <p className="font-body relative z-10 mt-1 text-[0.625rem] sm:text-[0.75rem] font-light leading-[1.35] text-white/50 sm:mt-2 sm:text-[0.82rem] sm:leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </CardGlow>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Scroll Indicator Hint - Cleaner UI and Timer-based visibility */}
          <AnimatePresence>
            {showHint && swipeAnimation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: "-40%", x: "-50%" }}
                animate={{ opacity: 1, scale: 1, y: "-50%", x: "-50%" }}
                exit={{ opacity: 0, scale: 0.95, y: "-55%", x: "-50%" }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute left-1/2 top-1/2 z-[100] flex flex-col items-center gap-6 rounded-[2.5rem] border border-white/5 bg-white/[0.02] px-12 py-10 backdrop-blur-[24px] transition-all duration-700 sm:gap-8 sm:px-20 sm:py-16"
              >
                <div className="h-16 w-16 opacity-180 sm:h-24 sm:w-24">
                  <Lottie
                    animationData={swipeAnimation}
                    loop
                  />
                </div>
                <p className="font-body text-center text-[11px] font-medium uppercase tracking-[0.5em] text-white/60 sm:text-[13px]">
                  Scroll down to explore <br className="sm:hidden" /> our collection
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Container>
      </div>
    </section>
  );
}
