import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Mail, Quote } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { Counter } from "@/components/Counter";
import { FacebookIcon, InstagramIcon, LinkedInIcon, WhatsAppIcon } from "@/components/SocialIcons";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Alisa D'Souza | Founder of ALISA PR, Dubai",
  description:
    "Meet Alisa D'Souza, founder of ALISA PR. 20 years in public relations across multinational, regional and local brands, leading every client personally from Dubai.",
  path: "/about",
});

const timeline = [
  { y: "Dubai roots", t: "Raised in Dubai", d: "Growing up in the city gave Alisa an instinct for its cultures, its media and the way stories travel across the region." },
  { y: "20 years", t: "PR leadership", d: "Two decades of hands-on PR for multinational, regional and local brands across healthcare, technology, lifestyle, finance and corporate sectors." },
  { y: "2017", t: "ALISA PR founded", d: "An independent consultancy built on one promise: senior expertise and personal attention for every client." },
  { y: "Mandates", t: "Brands that chose Alisa", d: "From Arab Fashion Week to global grooming, F&B and technology brands, appointments covered across regional marketing media." },
  { y: "2026", t: "Recognised", d: "PR & Marketing Recognition at the Business Frontier Leadership Conclave & Awards in Dubai." },
];

const beliefs = [
  { t: "Every brand deserves a global stage.", d: "Great stories aren't limited by size or geography. With the right angle, a Dubai brand can be heard in London, Riyadh or Mumbai." },
  { t: "Relationships beat press release blasts.", d: "Journalists respond to people they trust and stories that respect their readers. That trust is built over years, not campaigns." },
  { t: "Reputation is built slowly and lost quickly.", d: "That's why truth, trust and transparency aren't slogans for us. They're how we work, every day." },
  { t: "PR and digital are one conversation.", d: "Coverage, social, search and AI answers should all tell the same story. When they do, growth follows." },
];

const connect = [
  { label: "Instagram", handle: "@alisadsouza", href: site.social.instagram, Icon: InstagramIcon },
  { label: "LinkedIn", handle: "Alisa D'Souza", href: site.social.linkedinAlisa, Icon: LinkedInIcon },
  { label: "LinkedIn", handle: "ALISA PR company page", href: site.social.linkedinCompany, Icon: LinkedInIcon },
  { label: "Facebook", handle: "Alisa D'Souza", href: site.social.facebookAlisa, Icon: FacebookIcon },
  { label: "Facebook", handle: "ALISA PR", href: site.social.facebookPage, Icon: FacebookIcon },
  { label: "WhatsApp", handle: site.phone, href: site.whatsapp, Icon: WhatsAppIcon },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[640px] w-[640px] rounded-full bg-peach/70 blur-[120px]" />
        <div className="container-x relative">
          <Breadcrumbs items={[{ label: "About Alisa", href: "/about" }]} />
          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <p className="eyebrow">Founder · PR & marketing consultant</p>
              <h1 className="h-display mt-5">Hi, I&apos;m Alisa. <em className="text-orange">I tell stories</em> that build brands.</h1>
              <p className="lead mt-7 max-w-2xl">
                For twenty years I&apos;ve helped brands evolve, promote and protect their reputation, from Dubai&apos;s newest restaurants to global technology and healthcare leaders. When you work with ALISA PR, you work with me.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/book" className="btn-primary"><CalendarDays className="h-4 w-4" /> Book a call with me</Link>
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn-ghost"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp me</a>
              </div>
              <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 border-t border-ink/10 pt-8 sm:grid-cols-4">
                {site.stats.map((s) => (
                  <div key={s.label}>
                    <dd className="font-display text-4xl font-medium"><Counter to={s.value} suffix={s.suffix} plain={"plain" in s} /></dd>
                    <dt className="mt-1 text-sm text-muted">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.15} className="relative">
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-t-[999px] rounded-b-[36px] border-[6px] border-white shadow-[0_50px_100px_-40px_rgba(185,67,10,0.6)]">
                <Image src="/images/alisa-portrait.webp" alt="Alisa D'Souza, founder of ALISA PR" fill priority sizes="(max-width:1024px) 90vw, 40vw" className="object-cover object-[50%_15%]" />
              </div>
              <div className="glass absolute -bottom-6 left-0 max-w-[260px] p-5 sm:-left-6">
                <Quote className="h-6 w-6 text-orange" />
                <p className="mt-2 font-display text-lg leading-snug">Every brand deserves a global stage.</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading eyebrow="My story" title={<>From Dubai, <em className="text-orange">for the world.</em></>} />
            <Reveal delay={0.1}>
              <p className="mt-6 text-[17px] leading-relaxed text-muted">
                I bring a blend of professionalism, strategic perspective, hard-core PR operations, extensive knowledge of the region&apos;s media industry, client relationship management, creativity and team leadership. I believe brand communication should be built on strategic ideas that connect to your audience, and I understand the power of storytelling to build credibility, create transparency and spread your message across the stakeholder universe.
              </p>
            </Reveal>
          </div>
          <ol className="relative border-l border-line pl-8 sm:pl-12">
            {timeline.map((t, i) => (
              <Reveal key={t.t} delay={i * 0.05}>
                <li className="relative pb-12 last:pb-0">
                  <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-4 border-cream bg-orange sm:-left-[57px]" />
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-deep">{t.y}</p>
                  <h3 className="mt-2 text-3xl font-medium">{t.t}</h3>
                  <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-muted">{t.d}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-white lg:py-28">
        <Image src="/images/dubai-burj-golden-hour.webp" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/60" />
        <div className="container-x relative">
          <SectionHeading light eyebrow="My thoughts" title={<>What I <em className="text-orange-bright">believe</em> about PR.</>} />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2">
            {beliefs.map((b) => (
              <StaggerItem key={b.t}>
                <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur">
                  <Quote className="h-7 w-7 text-orange-bright" strokeWidth={1.4} />
                  <h3 className="mt-5 text-2xl font-medium leading-snug">{b.t}</h3>
                  <p className="mt-3 text-[16px] leading-relaxed text-white/70">{b.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our values" title="Truth. Trust. Transparency." intro="Three words that have guided ALISA PR since day one." />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Truth", "We tell stories that are accurate and honest, because credibility is the only currency in media."],
              ["Trust", "Journalists, partners and clients rely on our word. We protect that relationship carefully."],
              ["Transparency", "Clear plans, honest advice and reporting you can see. No smoke, no mirrors."],
            ].map(([t, d], i) => (
              <StaggerItem key={t}>
                <div className={`h-full rounded-[28px] p-8 ${i === 1 ? "bg-orange text-white" : "border border-line bg-white"}`}>
                  <p className={`font-display text-6xl ${i === 1 ? "text-white/40" : "text-orange/40"}`}>0{i + 1}</p>
                  <h3 className="mt-6 text-3xl font-medium">{t}</h3>
                  <p className={`mt-3 leading-relaxed ${i === 1 ? "text-white/85" : "text-muted"}`}>{d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-sand/60 py-20 lg:py-28" id="connect">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Connect with me" title={<>Let&apos;s stay <em className="text-orange">in touch.</em></>} intro="I share PR thinking, client wins and life in Dubai across my channels. Follow along, or say hello directly." />
            <Reveal delay={0.1}>
              <a href={`mailto:${site.email}`} className="mt-8 inline-flex items-center gap-2 font-semibold text-orange-deep hover:underline"><Mail className="h-4 w-4" /> {site.email}</a>
            </Reveal>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {connect.map(({ label, handle, href, Icon }) => (
              <StaggerItem key={href}>
                <a href={href} target="_blank" rel="noopener" className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-orange/40">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-peach-soft text-orange transition group-hover:bg-orange group-hover:text-white"><Icon className="h-5 w-5" /></span>
                  <span className="flex-1"><span className="block font-semibold">{label}</span><span className="block text-sm text-muted">{handle}</span></span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:text-orange" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection title={<>Tell me about <em className="text-peach">your story.</em></>} text="Book 30 minutes with me. We'll talk about your goals, your market and what will actually get your brand noticed. You'll get a Google Meet invite instantly." />
    </>
  );
}
