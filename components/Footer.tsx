import { Fragment } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { site } from "@/lib/site";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon, XIcon } from "./SocialIcons";

export const socials = [
  { label: "LinkedIn · Alisa D'Souza", handle: "Alisa D'Souza", href: site.social.linkedinAlisa, Icon: LinkedInIcon },
  { label: "Instagram · ALISA PR", handle: "@alisaprme", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook · ALISA PR", handle: "ALISA PR", href: site.social.facebook, Icon: FacebookIcon },
  { label: "X · ALISA PR", handle: "@alisaprme", href: site.social.x, Icon: XIcon },
];

/** Shows "A & B" as "A | B"; screen readers still hear "and". */
function PipeLabel({ text }: { text: string }) {
  return text.split(" & ").map((part, i) => (
    <Fragment key={part}>
      {i > 0 && <><span aria-hidden="true" className="text-orange"> | </span><span className="sr-only"> and </span></>}
      {part}
    </Fragment>
  ));
}

function FooterList({ title, items, className }: { title: string; items: { key: string; label: string; href: string }[]; className: string }) {
  return (
    <div className="mt-12">
      <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/45">{title}</h3>
      <ul className={`mt-4 grid gap-x-5 text-[14px] leading-snug sm:grid-cols-2 lg:grid-cols-4 ${className}`}>
        {items.map((x) => (
          <li key={x.key} className="flex min-h-13 items-center border-t border-white/10 py-1.5">
            <Link className="hover:text-white" href={x.href}><PipeLabel text={x.label} /></Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-clip bg-ink pb-28 pt-20 text-white/80 lg:pb-10">
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(236,91,19,0.28),rgba(236,91,19,0.1)_55%,transparent)]" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/65">
              Founder-led PR, media relations and digital marketing. From Dubai to every market that matters. Built on truth, trust and transparency.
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
            <h3 className="font-sans text-xs font-semibold tracking-[0.2em] uppercase text-white/45">Explore</h3>
            <ul className="mt-5 space-y-2.5 text-[15px]">
              {[
                ["About ALISA PR", "/about"], ["Client experience", "/client-experience"], ["Press", "/press"], ["Events", "/events"],
                ["Blog", "/blog"], ["Contact", "/contact"], ["Book a call", "/book"],
              ].map(([l, h]) => (
                <li key={h}><Link className="link-underline hover:text-white" href={h}>{l}</Link></li>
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

        {/* Services and sectors share one column grid and row height, so every entry lines up */}
        <FooterList title="Services" className="grid-cols-1" items={services.map((x) => ({ key: x.slug, label: x.short, href: `/services/${x.slug}` }))} />
        <FooterList title="Sectors" className="grid-cols-2" items={industries.map((x) => ({ key: x.slug, label: x.title.replace("Fintech, ", "Fintech & "), href: x.href ?? `/client-experience#${x.slug}` }))} />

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
