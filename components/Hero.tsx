"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion, useScroll } from "motion/react";
import { useRef } from "react";
import { Orbs } from "./Orbs";
import { Magnetic } from "./Magnetic";
import { ArrowRight, Award, Globe2, MessageSquareText } from "lucide-react";
import { site } from "@/lib/site";
import { Counter } from "./Counter";
import { WhatsAppIcon } from "./SocialIcons";

const ease = [0.16, 1, 0.3, 1] as const;

function Float({ children, depth = 20, className = "", delay = 0, mx, my }: {
  children: React.ReactNode; depth?: number; className?: string; delay?: number;
  mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div
      style={{ x, y, z: 60 }}
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1, delay, ease }}
      className={`absolute ${className}`}
    >
      <div className="animate-float" style={{ animationDelay: `${delay * 2}s` }}>{children}</div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const archRotY = useTransform(mx, (v) => v * 14);
  const archRotX = useTransform(my, (v) => v * -10);

  const onMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5);
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };

  const words = [
    { t: "Your story,", c: "" },
    { t: "heard around", c: "italic text-orange" },
    { t: "the world.", c: "" },
  ];

  return (
    <section ref={sectionRef} onMouseMove={onMove} className="grain relative overflow-hidden pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[15%] -top-[25%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(255,190,140,0.75)_0%,rgba(255,217,189,0.35)_40%,transparent_70%)]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-orange/[0.07] blur-[80px]" />
      </div>
      <Orbs />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        {/* copy */}
        <motion.div className="relative z-10" style={reduce ? undefined : { y: copyY, opacity: copyOpacity }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}
            className="inline-flex items-center gap-2 rounded-full border border-orange/20 bg-white/70 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-orange-deep backdrop-blur sm:text-xs"
          >
            <Globe2 className="h-4 w-4 shrink-0" /><span><span className="hidden sm:inline">Headquartered in </span><span className="sm:hidden">Based in </span>Dubai · Working worldwide</span>
          </motion.div>

          <h1 className="mt-7 font-display text-[3.1rem] font-medium leading-[0.98] sm:text-7xl lg:text-[5.2rem] xl:text-[5.8rem]">
            {words.map((w, i) => (
              <span key={w.t} className="block overflow-hidden pb-[0.14em]">
                <motion.span
                  className={`block ${w.c}`}
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease }}
                >
                  {i === 1 ? (
                    <span className="relative inline-block">
                      {w.t}
                      <svg viewBox="0 0 420 24" className="absolute -bottom-[0.12em] left-0 h-[0.16em] w-full text-orange/45" preserveAspectRatio="none" aria-hidden>
                        <motion.path
                          d="M3 17 C 90 4, 200 4, 417 13"
                          fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 1, ease }}
                        />
                      </svg>
                    </span>
                  ) : w.t}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.55, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Research-driven PR, media relations and digital marketing that helps brands <strong className="font-semibold text-ink">evolve, promote and protect</strong> their reputation, from the UAE to every market that matters.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.7, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link href="/book" className="btn-primary !px-7 !py-4 text-base">
                Book a free consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link href="/contact" className="btn-ghost !px-7 !py-4 text-base">
                <MessageSquareText className="h-4 w-4" /> Talk to Alisa
              </Link>
            </Magnetic>
          </motion.div>

          <motion.a
            href={site.whatsapp} target="_blank" rel="noopener"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Prefer WhatsApp? Message Alisa directly
          </motion.a>

          <motion.dl
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 1 }}
            className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-ink/10 pt-8"
          >
            {site.stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-medium sm:text-5xl"><Counter to={s.value} suffix={s.suffix} /></dd>
                <p className="mt-1 text-[13px] leading-snug text-muted sm:text-sm">{s.label}</p>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* visual */}
        <motion.div className="relative mx-auto w-full max-w-[560px] [perspective:1400px] lg:max-w-none" style={reduce ? undefined : { y: visualY, scale: visualScale }}>
          <motion.div className="relative mx-auto aspect-[4/5] w-[82%] [transform-style:preserve-3d] sm:w-[72%] lg:w-[78%]" style={reduce ? undefined : { rotateY: archRotY, rotateX: archRotX }}>
            {/* orbit rings */}
            <div className="absolute left-1/2 top-[45%] h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange/20" />
            <div className="absolute left-1/2 top-[45%] h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_0_6px_rgba(236,91,19,0.15)]" />
            </div>
            <div className="absolute left-1/2 top-[45%] h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/10" />

            {/* arch portrait */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.3, delay: 0.2, ease }}
              className="relative h-full w-full rounded-t-[999px] rounded-b-[40px] bg-gradient-to-b from-orange-bright via-orange to-orange-deep p-[6px] shadow-[0_50px_100px_-40px_rgba(185,67,10,0.7)]"
            >
              <div className="relative h-full w-full overflow-hidden rounded-t-[999px] rounded-b-[34px] bg-ink">
                <Image
                  src="/images/alisa-portrait.webp"
                  alt="Alisa D'Souza, founder of ALISA PR, speaking at the Business Frontier Awards in Dubai"
                  fill priority sizes="(max-width: 1024px) 80vw, 40vw"
                  className="scale-[1.04] object-cover object-[50%_18%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
                <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.22)_48%,transparent_60%)]"
                  initial={{ x: "-120%" }} animate={{ x: "120%" }} transition={{ duration: 2.4, delay: 1.4, ease: "easeInOut", repeat: Infinity, repeatDelay: 6 }} />
              </div>
            </motion.div>

            {/* founder tag */}
            <Float mx={mx} my={my} depth={-14} delay={0.9} className="-bottom-6 left-1/2 w-max -translate-x-1/2 sm:-left-10 sm:translate-x-0">
              <div className="glass flex items-center gap-3 py-3 pl-3 pr-5">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-orange to-orange-deep font-display text-lg text-white">AD</span>
                <div>
                  <p className="font-semibold leading-tight">Alisa D&apos;Souza</p>
                  <p className="text-sm text-muted">Founder & PR Consultant</p>
                </div>
              </div>
            </Float>

            {/* markets */}
            <Float mx={mx} my={my} depth={22} delay={0.7} className="-left-[22%] top-[14%] hidden sm:block">
              <div className="glass w-56 p-4">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-orange-deep">Reaching audiences in</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {["UAE & GCC", "KSA", "Europe", "Asia", "Americas"].map((m) => (
                    <span key={m} className="rounded-full bg-peach-soft px-2.5 py-1 text-xs font-medium">{m}</span>
                  ))}
                </div>
              </div>
            </Float>

            {/* award */}
            <Float mx={mx} my={my} depth={28} delay={0.85} className="-right-[16%] top-[4%] hidden md:block">
              <div className="glass flex w-60 items-start gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-peach-soft text-orange"><Award className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold leading-snug">PR & Marketing Recognition</p>
                  <p className="mt-0.5 text-xs text-muted">Business Frontier Awards, Dubai 2026</p>
                </div>
              </div>
            </Float>

            {/* values */}
            <Float mx={mx} my={my} depth={-20} delay={1} className="-right-[14%] top-[52%] hidden sm:block">
              <div className="w-48 rounded-2xl bg-ink p-5 text-white shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)]">
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-peach">Our values</p>
                <ul className="mt-3 space-y-2 text-[15px]">
                  {["Truth", "Trust", "Transparency"].map((v) => (
                    <li key={v} className="flex items-center gap-2.5"><span className="h-1.5 w-1.5 rounded-full bg-orange" />{v}</li>
                  ))}
                </ul>
              </div>
            </Float>

            {/* rotating badge */}
            <Link
              href="/book"
              aria-label="Book a free call"
              className="group absolute -left-[12%] bottom-[18%] hidden h-28 w-28 lg:block"
            >
              <svg viewBox="0 0 100 100" className="h-full w-full animate-spin-slow">
                <defs><path id="circ" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" /></defs>
                <circle cx="50" cy="50" r="49" fill="#16120f" />
                <text fontSize="9" fontWeight="600" fill="#ffd9bd">
                  <textPath href="#circ" textLength="232" lengthAdjust="spacing">BOOK A FREE CALL • BOOK A FREE CALL •</textPath>
                </text>
              </svg>
              <span className="absolute inset-0 m-auto grid h-11 w-11 place-items-center rounded-full bg-orange text-white transition-transform duration-500 group-hover:rotate-[-45deg] group-hover:scale-110">
                <ArrowRight className="h-5 w-5" />
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
