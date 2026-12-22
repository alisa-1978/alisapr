"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X, CalendarDays } from "lucide-react";
import { Logo } from "./Logo";
import { mainNav, site } from "@/lib/site";
import { prServices, growthServices } from "@/content/services";
import { Icon } from "./Icon";
import { PipeLabel } from "./PipeLabel";
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-out-expo ${
          scrolled ? "py-2.5" : "py-4 sm:py-5"
        }`}
      >
        <div className="container-x">
          <div
            className={`flex items-center justify-between rounded-full pl-5 pr-2 transition-all duration-500 ease-out-expo sm:pl-6 ${
              scrolled
                ? "border border-line/80 bg-white/80 py-2 shadow-[0_10px_40px_-20px_rgba(60,25,5,0.35)] backdrop-blur-xl"
                : "border border-transparent py-2"
            }`}
          >
            <Logo />

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
              {mainNav.map((item) => {
                const hasMenu = item.label === "Services" || !!item.children;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => hasMenu && setOpen(item.label)}
                    onMouseLeave={() => hasMenu && setOpen(null)}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center gap-1 rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                        isActive(item.href) ? "text-orange-deep" : "text-ink/80 hover:text-ink"
                      }`}
                      aria-expanded={hasMenu ? open === item.label : undefined}
                      onFocus={() => hasMenu && setOpen(item.label)}
                    >
                      {item.label}
                      {hasMenu && <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} />}
                    </Link>

                    <AnimatePresence>
                      {open === item.label && item.label === "Services" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 top-full w-[760px] -translate-x-1/2 pt-3"
                        >
                          <div className="grid grid-cols-[1.05fr_1fr] gap-2 rounded-3xl border border-line bg-white p-3 shadow-[0_30px_80px_-30px_rgba(60,25,5,0.4)]">
                            <div className="rounded-2xl bg-gradient-to-br from-orange to-orange-deep p-5 text-white">
                              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-white/75">Core · Public relations</p>
                              <ul className="mt-3 space-y-1">
                                {prServices.map((s) => (
                                  <li key={s.slug}>
                                    <Link href={`/services/${s.slug}`} className="group flex items-center gap-3 rounded-xl px-2 py-2 hover:bg-white/10">
                                      <Icon name={s.icon} className="h-5 w-5 text-white/90" />
                                      <span className="font-medium"><PipeLabel text={s.short} /></span>
                                      <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 transition group-hover:opacity-100" />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <Link href="/services" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline-offset-4 hover:underline">
                                All services <ArrowUpRight className="h-4 w-4" />
                              </Link>
                            </div>
                            <div className="p-3">
                              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-muted">Growth · Digital</p>
                              <ul className="mt-2 grid gap-0.5">
                                {growthServices.map((s) => (
                                  <li key={s.slug}>
                                    <Link href={`/services/${s.slug}`} className="flex items-start gap-3 rounded-xl px-2 py-2.5 hover:bg-peach-soft">
                                      <Icon name={s.icon} className="mt-0.5 h-[18px] w-[18px] shrink-0 text-orange" />
                                      <span>
                                        <span className="block text-[15px] font-medium text-ink"><PipeLabel text={s.title.replace(" (SEO · AEO · GEO)", "")} barClass="text-orange" /></span>
                                        <span className="mt-0.5 block text-[13px] leading-snug text-muted line-clamp-2"><PipeLabel text={s.summary} /></span>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </motion.div>
                      )}
                      {open === item.label && item.children && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                        >
                          <ul className="rounded-3xl border border-line bg-white p-2 shadow-[0_30px_80px_-30px_rgba(60,25,5,0.4)]">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} className="block rounded-2xl px-4 py-3 hover:bg-peach-soft">
                                  <span className="block font-medium">{c.label}</span>
                                  <span className="block text-sm text-muted">{c.desc}</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <Link href="/contact" className="hidden px-3 py-2 text-[15px] font-medium text-ink/80 hover:text-ink md:inline-flex">
                Talk to&nbsp;<strong className="font-bold">ALISA PR</strong>
              </Link>
              <Link href="/book" className="btn-primary hidden !py-2.5 sm:inline-flex">
                <CalendarDays className="h-4 w-4" /> Book a call
              </Link>
              <button
                onClick={() => setMobile(true)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobile && (
          <motion.div
            className="fixed inset-0 z-[60] flex flex-col bg-cream lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="container-x flex items-center justify-between py-5">
              <Logo />
              <button onClick={() => setMobile(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="container-x flex-1 overflow-y-auto pb-6" aria-label="Mobile">
              <ul className="divide-y divide-line border-y border-line">
                {[
                  { label: "Home", href: "/" },
                  { label: "About ALISA PR", href: "/about" },
                  { label: "Services", href: "/services" },
                  { label: "Clients & experience", href: "/client-experience" },
                  { label: "Press", href: "/press" },
                  { label: "Events", href: "/events" },
                  { label: "Blog", href: "/blog" },
                  { label: "Contact", href: "/contact" },
                ].map((l, i) => (
                  <motion.li key={l.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.04 }}>
                    <Link href={l.href} className="flex items-center justify-between py-4 font-display text-[1.9rem] leading-none">
                      <span><PipeLabel text={l.label} barClass="text-orange" /></span>
                      <ArrowUpRight className="h-5 w-5 text-orange" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-6 grid gap-3">
                <Link href="/book" className="btn-primary w-full"><CalendarDays className="h-4 w-4" /> Book a free consultation</Link>
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn-ghost w-full"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> <span>Talk to <strong className="font-bold">ALISA PR</strong> on WhatsApp</span></a>
              </div>
              <div className="mt-6 flex gap-3">
                <a href={site.social.instagram} target="_blank" rel="noopener" aria-label="Instagram" className="grid h-11 w-11 place-items-center rounded-full border border-line"><InstagramIcon /></a>
                <a href={site.social.linkedinAlisa} target="_blank" rel="noopener" aria-label="LinkedIn" className="grid h-11 w-11 place-items-center rounded-full border border-line"><LinkedInIcon /></a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
