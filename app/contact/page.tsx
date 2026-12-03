import Link from "next/link";
import { CalendarDays, Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { Reveal } from "@/components/Reveal";
import { socials } from "@/components/Footer";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { services } from "@/content/services";

export const metadata = pageMeta({
  title: "Talk to Alisa | Contact ALISA PR in Dubai",
  description: "Contact Alisa D'Souza at ALISA PR in Dubai. Send your query, WhatsApp +971 50 785 8298 or email alisa@alisapr.com. Replies within one business day.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string; topic?: string }> }) {
  const sp = await searchParams;
  const def = sp.service && services.some((s) => s.short === sp.service) ? sp.service : sp.topic === "events" ? "Events & Launches" : undefined;
  return (
    <>
      <PageHero crumbs={[{ label: "Contact", href: "/contact" }]} eyebrow="Talk to ALISA PR" title={<>Let&apos;s talk about <em className="text-orange">your story.</em></>} intro="Tell Alisa what you're working on. She reads every message herself and replies within one business day." />
      <section className="pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[1.35fr_0.9fr]">
          <Reveal><ContactForm defaultService={def} /></Reveal>
          <Reveal delay={0.1} className="space-y-4">
            <a href={site.whatsapp} target="_blank" rel="noopener" className="flex items-center gap-4 rounded-[24px] bg-[#25D366] p-6 text-white transition hover:-translate-y-0.5">
              <WhatsAppIcon className="h-8 w-8" />
              <div><p><span>Talk to <strong className="font-bold">ALISA PR</strong> on WhatsApp</span></p><p className="text-sm text-white/85">Fastest reply · {site.phone}</p></div>
            </a>
            <Link href="/book" className="flex items-center gap-4 rounded-[24px] bg-orange p-6 text-white transition hover:-translate-y-0.5">
              <CalendarDays className="h-8 w-8" />
              <div><p className="font-semibold">Book a free 1-hour call</p><p className="text-sm text-white/85">Google Meet link sent instantly</p></div>
            </Link>
            <div className="rounded-[24px] border border-line bg-white p-6">
              <ul className="space-y-4 text-[15px]">
                <li><a href={site.phoneHref} className="flex items-center gap-3 hover:text-orange-deep"><Phone className="h-5 w-5 text-orange" />{site.phone}</a></li>
                <li><a href={`mailto:${site.email}`} className="flex items-center gap-3 hover:text-orange-deep"><Mail className="h-5 w-5 text-orange" />{site.email}</a></li>
                <li className="flex items-center gap-3"><MapPin className="h-5 w-5 text-orange" />Dubai, United Arab Emirates</li>
                <li className="flex items-center gap-3"><Clock className="h-5 w-5 text-orange" />{site.hours}</li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                {socials.map(({ label, href, Icon }) => (
                  <a key={label} href={href} target="_blank" rel="noopener" aria-label={label} title={label} className="grid h-10 w-10 place-items-center rounded-full border border-line transition hover:border-orange hover:bg-orange hover:text-white"><Icon className="h-[18px] w-[18px]" /></a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
