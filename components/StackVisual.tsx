"use client";

import { motion, useReducedMotion } from "motion/react";

type Layer = { layer: string; color: string };

/** Isometric stack of layers that fans out when it scrolls into view. */
export function StackVisual({ layers }: { layers: Layer[] }) {
  const reduce = useReducedMotion();
  const gap = 62;
  return (
    <div className="relative mx-auto h-[460px] w-full max-w-[460px] sm:h-[520px]" aria-hidden>
      {layers.map((l, i) => (
        <motion.div
          key={l.layer}
          className="absolute left-1/2 top-[8%]"
          style={{ zIndex: layers.length - i }}
          initial={reduce ? false : { y: layers.length * 18, opacity: 0 }}
          whileInView={{ y: i * gap, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.1, delay: 0.1 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
        >
          <div
            className="-ml-[130px] h-[260px] w-[260px] rounded-[38px] border-[1.5px] backdrop-blur-[2px] sm:-ml-[150px] sm:h-[300px] sm:w-[300px]"
            style={{
              transform: "rotateX(58deg) rotateZ(45deg)",
              borderColor: l.color,
              background: `linear-gradient(135deg, ${l.color}38, ${l.color}12 60%, rgba(255,255,255,0.35))`,
              boxShadow: `0 30px 60px -30px ${l.color}90`,
            }}
          >
            <div className="flex h-full flex-col justify-between p-7">
              <div className="space-y-2">
                <span className="block h-[6px] w-[46%] rounded-full" style={{ background: l.color }} />
                <span className="block h-[6px] w-[34%] rounded-full opacity-70" style={{ background: l.color }} />
                <span className="block h-[6px] w-[24%] rounded-full opacity-50" style={{ background: l.color }} />
              </div>
              <span className="self-end font-display text-2xl font-medium text-ink/80">{l.layer}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
