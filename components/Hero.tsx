"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "motion/react";
import { Orbs } from "./Orbs";
import { Magnetic } from "./Magnetic";
import { ArrowRight, Award, MessageSquareText } from "lucide-react";
import { site } from "@/lib/site";
import { Counter } from "./Counter";
import { WhatsAppIcon } from "./SocialIcons";
import { shimmer } from "@/lib/shimmer";

function Float({ children, depth = 20, className = "", delay = 0, mx, my }: {
  children: React.ReactNode; depth?: number; className?: string; delay?: number;
  mx: ReturnType<typeof useSpring>; my: ReturnType<typeof useSpring>;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div style={{ x, y, z: 60 }} className={`absolute ${className}`}>
      <div className="animate-fade-in" style={{ animationDelay: `${delay}s` }}>
        <div className="animate-float" style={{ animationDelay: `${delay * 2}s` }}>{children}</div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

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
    { t: "heard around", c: "font-semibold text-orange" },
    { t: "the world.", c: "" },
  ];

  return (
    <section onMouseMove={onMove} className="grain relative overflow-clip pb-16 pt-28 sm:pt-36 lg:pb-24 lg:pt-40">
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[15%] -top-[25%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(255,190,140,0.75)_0%,rgba(255,217,189,0.35)_40%,transparent_70%)]" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(closest-side,rgba(236,91,19,0.08),transparent)]" />
      </div>
      <Orbs />

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.08fr_1fr] lg:gap-8">
        {/* copy */}
        <div className="sd-hero-copy relative z-10">
          <h1 className="font-display text-[3.1rem] font-medium leading-[0.98] sm:text-7xl lg:text-[5.2rem] xl:text-[5.8rem]">
            {words.map((w, i) => (
              <span key={w.t} className="block overflow-clip pb-[0.14em]">
                <span
                  className={`block animate-rise ${w.c}`}
                  style={{ ["--rise-from" as string]: "110%", animationDuration: "1.1s", animationDelay: `${0.1 + i * 0.1}s` }}
                >
                  {w.t}
                </span>
              </span>
            ))}
          </h1>

          <p
            style={{ ["--rise-from" as string]: "16px", animationDelay: "0.35s" }}
            className="animate-rise mt-7 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Research-driven PR, media relations and digital marketing that helps brands <strong className="font-semibold text-ink">evolve, promote and protect</strong> their reputation, from the UAE to every market that matters.
          </p>

          <div
            style={{ ["--rise-from" as string]: "16px", animationDelay: "0.45s" }}
            className="animate-rise mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <Link href="/book" className="btn-primary !px-7 !py-4 text-base">
                Book a free consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </Magnetic>
            <Magnetic strength={0.2}>
              <Link href="/contact" className="btn-ghost !px-7 !py-4 text-base">
                <MessageSquareText className="h-4 w-4" /> <span>Talk to <strong className="font-bold">ALISA PR</strong></span>
              </Link>
            </Magnetic>
          </div>

          <a
            href={site.whatsapp} target="_blank" rel="noopener"
            style={{ animationDelay: "0.6s" }}
            className="animate-fade-in mt-5 inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Prefer WhatsApp? <span>Talk to <strong className="font-bold text-ink">ALISA PR</strong></span>
          </a>

          <dl
            style={{ animationDelay: "0.7s" }}
            className="animate-fade-in mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-ink/10 pt-8"
          >
            {site.stats.slice(0, 3).map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-4xl font-medium sm:text-5xl"><Counter to={s.value} suffix={s.suffix} /></dd>
                <p className="mt-1 text-[13px] leading-snug text-muted sm:text-sm">{s.label}</p>
              </div>
            ))}
          </dl>
        </div>

        {/* visual */}
        <div className="sd-hero-visual relative mx-auto w-full max-w-[560px] [perspective:1400px] lg:max-w-none">
          <motion.div className="relative mx-auto aspect-[4/5] w-[82%] [transform-style:preserve-3d] sm:w-[72%] lg:w-[78%]" style={reduce ? undefined : { rotateY: archRotY, rotateX: archRotX }}>
            {/* orbit rings */}
            <div className="absolute left-1/2 top-[45%] h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-orange/20" />
            <div className="absolute left-1/2 top-[45%] h-[135%] w-[135%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow">
              <span className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_0_6px_rgba(236,91,19,0.15)]" />
            </div>
            <div className="absolute left-1/2 top-[45%] h-[112%] w-[112%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink/10" />

            {/* arch portrait */}
            <div
              style={{ ["--rise-from" as string]: "40px", animationDuration: "1.3s" }}
              className="animate-rise relative h-full w-full rounded-t-[999px] rounded-b-[40px] bg-gradient-to-b from-orange-bright via-orange to-orange-deep p-[6px] shadow-[0_50px_100px_-40px_rgba(185,67,10,0.7)]"
            >
              <div className="relative h-full w-full overflow-clip rounded-t-[999px] rounded-b-[34px] bg-ink">
                <Image
                  src="/images/alisa-portrait.webp"
                  alt="Alisa D'Souza, founder of ALISA PR, speaking at the Business Frontier Awards in Dubai"
                  fill priority sizes="(max-width: 1024px) 80vw, 40vw"
                  className="scale-[1.04] object-cover object-[50%_18%]"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/60 to-transparent" />
                <div aria-hidden className="animate-sheen pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_35%,rgba(255,255,255,0.22)_48%,transparent_60%)]" />
              </div>
            </div>

            {/* founder tag */}
            <Float mx={mx} my={my} depth={-14} delay={0.9} className="-bottom-6 left-1/2 w-max -translate-x-1/2 sm:-left-10 sm:translate-x-0">
              <div className="flex items-center gap-3 rounded-full bg-white py-2.5 pl-2.5 pr-7 shadow-[0_22px_45px_-18px_rgba(60,25,5,0.45)]">
                <span className="grid h-13 w-13 shrink-0 place-items-center rounded-full bg-orange font-display text-2xl text-white"><span className="-translate-x-[0.05em] tracking-[-0.13em]">AD</span></span>
                <div>
                  <p className="text-lg font-semibold leading-tight">Alisa D’Souza</p>
                  <p className="text-[13px] text-muted sm:text-sm">Founder | PR and Marketing Consultant</p>
                </div>
              </div>
            </Float>

            {/* markets */}
            <Float mx={mx} my={my} depth={22} delay={0.7} className="-left-[22%] top-[14%] hidden sm:block">
              <div className="glass w-64 p-4 pb-5">
                <p className="text-center text-[10px] font-semibold tracking-[0.2em] uppercase text-orange-deep">Reaching audiences in</p>
                <div className="mt-3.5 grid grid-cols-3 gap-2">
                  {["UAE", "GCC", "MENA", "Europe", "Asia", "Americas"].map((m) => (
                    <span key={m} className="rounded-full bg-gradient-to-br from-[#f3e6d8] to-[#ecd9c1] py-1.5 text-center text-xs font-medium text-ink shadow-[0_3px_8px_-3px_rgba(90,55,20,0.35),inset_0_1px_0_rgba(255,255,255,0.7)]">{m}</span>
                  ))}
                </div>
              </div>
            </Float>

            {/* award */}
            <Float mx={mx} my={my} depth={28} delay={0.85} className="-right-[16%] top-[4%] hidden md:block">
              <div className="glass flex w-60 items-start gap-3 p-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-peach-soft text-orange"><Award className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold leading-snug">PR | Marketing Recognition</p>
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
        </div>
      </div>
    </section>
  );
}
