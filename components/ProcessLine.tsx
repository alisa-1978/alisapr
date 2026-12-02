"use client";
import { motion } from "motion/react";

/** Connector line that draws across the process steps when in view. */
export function ProcessLine() {
  return (
    <motion.div
      aria-hidden
      className="absolute left-[6%] right-[6%] top-[38px] hidden h-[2px] origin-left rounded-full bg-gradient-to-r from-orange-bright via-orange to-orange-deep lg:block"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
    />
  );
}
