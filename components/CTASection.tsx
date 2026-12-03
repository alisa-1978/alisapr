import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./SocialIcons";
import { Reveal } from "./Reveal";
import { Tilt } from "./Tilt";
import { Magnetic } from "./Magnetic";

export function CTASection({
  title = <>Ready for your story to be <em className="text-peach">heard?</em></>,
  text = "Book a free 1-hour consultation with Alisa. You'll get honest advice on what will move the needle for your brand, and a Google Meet invite straight to your inbox.",
}: { title?: React.ReactNode; text?: string }) {
  return (
    <section className="container-x py-20 lg:py-28">
      <Reveal>
        <Tilt className="group rounded-[36px]" max={3} scale={1.005}>
        <div className="grain relative overflow-hidden rounded-[36px] bg-gradient-to-br from-orange via-[#e4500c] to-ember px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
          <Image src="/images/dubai-skyline-sunset.webp" alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-r from-orange/90 via-orange/60 to-transparent" />
          <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 animate-spin-slow rounded-full border border-dashed border-white/30" />
          <div aria-hidden className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/20" />
          <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-white/75">Free consultation · 1 hour</p>
              <h2 className="mt-4 font-display text-4xl font-medium leading-[1.03] sm:text-6xl">{title}</h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
              <Magnetic className="w-full sm:w-auto lg:w-full"><Link href="/book" className="btn-light w-full !py-4 text-base"><CalendarDays className="h-5 w-5" /> <span>Talk to <strong className="font-bold">ALISA PR</strong></span></Link></Magnetic>
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn border border-white/40 !py-4 text-base text-white hover:bg-white/10"><WhatsAppIcon className="h-5 w-5" /> WhatsApp</a>
              <Link href="/contact" className="inline-flex items-center justify-center gap-1 py-2 text-sm font-semibold text-white/85 hover:text-white">or send a message <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
        </Tilt>
      </Reveal>
    </section>
  );
}
