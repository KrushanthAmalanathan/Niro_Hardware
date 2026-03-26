"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  to: number;
  duration?: number; // ms
  suffix?: string;   // "+" etc
  className?: string;
};

export default function CountUp({ to, duration = 900, suffix = "", className = "" }: Props) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [value, setValue] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setValue(to);
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (startedRef.current) return;

        startedRef.current = true;

        const start = performance.now();

        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          // easeOutCubic
          const eased = 1 - Math.pow(1 - t, 3);
          const next = Math.round(eased * to);
          setValue(next);

          if (t < 1) requestAnimationFrame(tick);
          else setValue(to);
        };

        requestAnimationFrame(tick);
        io.disconnect();
      },
      { threshold: 0.35 }
    );

    io.observe(el);

    return () => io.disconnect();
  }, [to, duration]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}
