"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./SocialIcons";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 400);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener"
        aria-label="Talk to ALISA PR on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-[0_15px_35px_-10px_rgba(37,211,102,0.7)] transition hover:scale-105 lg:flex"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.6s]" />
        <WhatsAppIcon className="relative h-6 w-6" />
        <span className="relative hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-500 group-hover:max-w-48 lg:inline"><span>Talk to <strong className="font-bold">ALISA PR</strong></span></span>
      </a>

      <div
        className={`fixed inset-x-3 bottom-3 z-40 grid grid-cols-[1fr_auto_auto] gap-2 rounded-full border border-line bg-white/90 p-1.5 shadow-[0_15px_40px_-15px_rgba(60,25,5,0.45)] backdrop-blur-xl transition-all duration-500 lg:hidden ${
          show ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
        }`}
      >
        <Link href="/book" className="btn-primary !py-3 text-sm"><CalendarDays className="h-4 w-4" /> Book a free call</Link>
        <a href={site.phoneHref} aria-label="Call Alisa" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white"><Phone className="h-5 w-5" /></a>
        <a href={site.whatsapp} target="_blank" rel="noopener" aria-label="WhatsApp" className="grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white"><WhatsAppIcon className="h-5 w-5" /></a>
      </div>
    </>
  );
}
