"use client";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/** Glossy 3D-looking spheres that drift with scroll for depth. */
export function Orbs() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, -160]);
  const y2 = useTransform(scrollY, [0, 800], [0, -60]);
  const y3 = useTransform(scrollY, [0, 800], [0, -240]);
  const sphere = "absolute rounded-full bg-[radial-gradient(circle_at_30%_28%,#fff4ea_0%,#ffb27d_22%,#ec5b13_55%,#8f2f05_100%)] shadow-[inset_-12px_-16px_30px_rgba(90,25,0,0.45),0_30px_60px_-20px_rgba(185,67,10,0.55)]";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.span style={reduce ? undefined : { y: y1 }} className={`${sphere} right-[46%] top-[18%] hidden h-10 w-10 lg:block`} />
      <motion.span style={reduce ? undefined : { y: y2 }} className={`${sphere} right-[45%] bottom-[22%] hidden h-14 w-14 opacity-90 lg:block`} />
      <motion.span style={reduce ? undefined : { y: y3 }} className={`${sphere} left-[44%] bottom-[8%] hidden h-6 w-6 lg:block`} />
      <motion.span style={reduce ? undefined : { y: y2 }} className="absolute right-[38%] top-[8%] hidden h-24 w-24 rounded-full border border-orange/25 [transform:rotateX(65deg)] lg:block" />
    </div>
  );
}
