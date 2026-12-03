import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { sectors } from "@/content/sectors";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "./SocialIcons";

export const socials = [
  { label: "LinkedIn · ALISA PR", href: site.social.linkedinCompany, Icon: LinkedInIcon },
  { label: "Facebook · ALISA PR", href: site.social.facebookPage, Icon: FacebookIcon },
  { label: "Instagram · Alisa D'Souza", href: site.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn · Alisa D'Souza", href: site.social.linkedinAlisa, Icon: LinkedInIcon },
  { label: "Facebook · Alisa D'Souza", href: site.social.facebookAlisa, Icon: FacebookIcon },
  { label: "WhatsApp", href: site.whatsapp, Icon: WhatsAppIcon },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink pb-28 pt-20 text-white/80 lg:pb-10">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-orange/25 blur-[120px]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/65">
              Founder-led PR, media relations and digital marketing from Dubai to every market that matters. Built on truth, trust and transparency.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} title={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition hover:border-orange hover:bg-orange hover:text-white">
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/45">Services</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {services.map((s) => (
                <li key={s.slug}><Link className="link-underline hover:text-white" href={`/services/${s.slug}`}>{s.short}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/45">Explore</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {[
                ["About Alisa", "/about"], ["Client experience", "/client-experience"], ["Press", "/press"], ["Events", "/events"],
                ["Blog", "/blog"], ["Contact", "/contact"], ["Book a call", "/book"],
              ].map(([l, h]) => (
                <li key={h}><Link className="link-underline hover:text-white" href={h}>{l}</Link></li>
              ))}
            </ul>
            <h3 className="mt-8 font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/45">Sectors</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {sectors.map((s) => (
                <li key={s.slug}><Link className="link-underline hover:text-white" href={`/sectors/${s.slug}`}>{s.title}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/45"><span>Talk to <strong className="font-bold text-white/70">ALISA PR</strong></span></h3>
            <ul className="mt-5 space-y-4 text-[15px]">
              <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-white"><Phone className="h-4 w-4 text-orange" />{site.phone}</a></li>
              <li><a href={site.whatsapp} target="_blank" rel="noopener" className="flex items-center gap-3 hover:text-white"><WhatsAppIcon className="h-4 w-4 text-orange" />WhatsApp</a></li>
              <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-white"><Mail className="h-4 w-4 text-orange" />{site.email}</a></li>
              <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-orange" />Dubai, United Arab Emirates</li>
            </ul>
            <Link href="/book" className="btn-primary mt-8">Book a free consultation <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>

        <div className="mt-16 select-none font-display text-[18vw] font-medium leading-[0.8] tracking-tight text-white/[0.04] lg:text-[13rem]" aria-hidden>
          Be heard.
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">Privacy</Link>
            <Link href="/sitemap.xml" className="hover:text-white">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
