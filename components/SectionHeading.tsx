"use client";
import { motion, useReducedMotion, type TargetAndTransition } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

export function SectionHeading({
  eyebrow, title, intro, align = "left", className = "", light = false,
}: { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; className?: string; light?: boolean }) {
  const reduce = useReducedMotion();
  const from = (d: TargetAndTransition) => (reduce ? false : d);
  return (
    <motion.div
      className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl [perspective:900px] ${className}`}
      initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
    >
      {eyebrow && (
        <motion.p
          className={`eyebrow ${light ? "!text-peach before:!bg-peach" : ""}`}
          initial={from({ opacity: 0, x: -16 })} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        className={`h-section mt-4 origin-bottom ${light ? "text-white" : ""}`}
        initial={from({ opacity: 0, y: 50, rotateX: -40 })} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.1, delay: 0.08, ease }}
      >
        {title}
      </motion.h2>
      {intro && (
        <motion.p
          className={`mt-5 text-lg leading-relaxed ${light ? "text-white/75" : "text-muted"}`}
          initial={from({ opacity: 0, y: 20 })} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        >
          {intro}
        </motion.p>
      )}
    </motion.div>
  );
}
