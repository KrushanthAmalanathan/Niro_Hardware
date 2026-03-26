"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

export default function MouseParallax({
  children,
  className = "",
  strength = 14, // increase for more motion
}: {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rx = useTransform(my, [-0.5, 0.5], [strength, -strength]);
  const ry = useTransform(mx, [-0.5, 0.5], [-strength, strength]);

  const srx = useSpring(rx, { stiffness: 120, damping: 18, mass: 0.3 });
  const sry = useSpring(ry, { stiffness: 120, damping: 18, mass: 0.3 });

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5; // -0.5..0.5
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px);
    my.set(py);
  }

  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={className}>
      <motion.div style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}
