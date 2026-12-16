import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Award, BadgeCheck, BriefcaseBusiness, CalendarDays, GraduationCap, Mail, MessageSquareText, Quote } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { CTASection } from "@/components/CTASection";
import { Counter } from "@/components/Counter";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { socials } from "@/components/Footer";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { career, certifications, education, expertise } from "@/content/credentials";
import { shimmer } from "@/lib/shimmer";

export const metadata = pageMeta({
  title: "About ALISA PR | Alisa D'Souza, PR & Marketing Consultant, Dubai",
  description:
    "ALISA PR is an independent PR and marketing consultancy established in Dubai in 2017 by Alisa D'Souza, with 20+ years of experience across 100+ brands and 11 industry sectors.",
  path: "/about",
});

const timeline = [
  { y: "Dubai roots", t: "Raised in Dubai", d: "A lifelong connection to Dubai, with an instinctive understanding of its cultures, media and regional landscape." },
  { y: "20+ years", t: "20+ Years of PR & Marketing Experience", d: "Building brands and shaping communications across multinational, regional and local businesses and industries." },
  { y: "2017", t: "ALISA PR Founded in 2017", d: "An independent consultancy built on senior expertise, a personal approach and direct client relationships." },
  { y: "Clients", t: "Brands That Chose ALISA PR", d: "From global names such as Samsung, Huawei, MillerKnoll, Herman Miller, Collinson, Priority Pass and TCL to regional leaders including Arab Fashion Week, Burjeel, VPS Healthcare, YouGotaGift, Whish Money, Loylogic, Meridian Grooming and Sumo Sushi & Bento." },
  { y: "2026", t: "Industry Recognition in 2026", d: "Recognised for PR & Marketing at the Business Frontier Leadership Conclave & Awards in Dubai." },
];

const beliefs = [
  { t: "Every brand deserves a global stage.", d: "Good stories have no borders. The right story can take a Dubai brand to the world." },
  { t: "Relationships over press release blasts.", d: "Trust opens doors. Strong media relationships are built over time, not one campaign at a time." },
  { t: "Reputation is everything.", d: "It takes years to build and moments to damage. Truth, trust and transparency are non-negotiable." },
  { t: "PR and digital go hand in hand.", d: "Media, social, search and AI should tell one consistent story. Visibility gets you noticed. Credibility makes you count." },
];


export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-clip pb-20 pt-32 sm:pt-40">
        <div className="pointer-events-none absolute -right-40 -top-32 h-[640px] w-[640px] rounded-full bg-[radial-gradient(closest-side,rgba(255,217,189,0.75),rgba(255,217,189,0.3)_55%,transparent)]" />
        <div className="container-x relative">
          <Breadcrumbs items={[{ label: "About ALISA PR", href: "/about" }]} />
          <div className="mt-10 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal immediate>
              <p className="eyebrow">Founder · PR & Marketing Consultant</p>
              <h1 className="h-display mt-5">Hi, I&apos;m Alisa. <em className="text-orange">I tell stories</em> that build brands.</h1>
              <div className="mt-7 max-w-2xl space-y-4 text-[17px] leading-relaxed text-muted">
                <p className="lead !text-ink/80">For over 20 years, I&apos;ve helped brands build visibility, evolve, connect with audiences and protect their reputations. From emerging businesses and ambitious entrepreneurs to established regional and international brands, my experience spans a diverse range of industries and markets.</p>
                <p>Established in Dubai in 2017, <strong className="font-semibold text-ink">ALISA PR</strong> is an independent consultancy built around hands-on expertise, strategic thinking and established media relationships.</p>
                <p>When you work with <strong className="font-semibold text-ink">ALISA PR</strong>, you work directly with me, supported by specialist talent brought in to meet your needs.</p>
                <p>At the heart of it all is experience, insight and an understanding of what makes communication work.</p>
              </div>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/book" className="btn-primary"><CalendarDays className="h-4 w-4" /> Book a Call</Link>
                <a href={site.whatsapp} target="_blank" rel="noopener" className="btn-ghost"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp Me</a>
                <Link href="/contact" className="btn-ghost"><MessageSquareText className="h-4 w-4" /> <span>Talk to <strong className="font-bold">ALISA PR</strong></span></Link>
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
            <Reveal immediate delay={0.15} className="relative">
              <div className="relative mx-auto aspect-[4/5] max-w-md overflow-clip rounded-t-[999px] rounded-b-[36px] border-[6px] border-white shadow-[0_50px_100px_-40px_rgba(185,67,10,0.6)]">
                <Image placeholder={shimmer} src="/images/alisa-portrait.webp" alt="Alisa D'Souza, founder of ALISA PR" fill priority sizes="(max-width:1024px) 90vw, 40vw" className="object-cover object-[50%_15%]" />
              </div>
              <div className="glass absolute -bottom-6 left-0 max-w-[260px] p-5 sm:-left-6">
                <Quote className="h-6 w-6 text-orange" />
                <p className="mt-2 font-display text-lg leading-snug">Your brand. Your voice. Your influence.</p>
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
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-muted">
                <p>With over 20 years of experience in PR, Marketing and Brand Strategy, I bring together hands-on expertise, an in-depth understanding of the UAE and GCC markets, and an international network and perspective to deliver communications and brand-building initiatives across the Middle East, Asia, Europe, the US and Africa.</p>
                <p>I help businesses build visibility, strengthen credibility and create connections that open doors across markets and borders.</p>
                <p>I believe effective communication goes beyond being seen. It&apos;s about understanding your audience, finding the right story, building relationships and creating credibility that lasts, wherever in the world your brand operates.</p>
                <p>From shaping brand narratives and managing media relationships to developing integrated communication strategies that make an impact, my approach combines regional insight, global perspective, creativity and execution.</p>
              </div>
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

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="Our values" title={<>Your name should open doors.<br className="hidden sm:block" /> <span className="text-orange">Build a reputation that does the talking.</span></>} intro="Truth. Trust. Transparency." />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["Truth", "We tell stories that are accurate, honest and meaningful, because credibility is the foundation of good communications."],
              ["Trust", "Journalists, partners and clients rely on our word. We value those relationships and protect them carefully."],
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

      <section className="relative overflow-clip bg-ink py-20 text-white lg:py-28">
        <Image src="/images/dubai-burj-golden-hour.webp" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/60" />
        <div className="container-x relative">
          <SectionHeading light eyebrow="My thoughts" title="What I believe about PR." />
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

      <section className="py-20 lg:py-28" id="experience">
        <div className="container-x">
          <SectionHeading eyebrow="Experience & credentials" title="20+ years in PR and marketing." intro="From Dubai's leading agencies to an in-house regional role at a global design group, and ALISA PR since 2017." />

          <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_0.75fr]">
            <ol className="relative border-l border-line pl-8 sm:pl-10">
              {career.map((c) => (
                <li key={c.org + c.period} className="sd-reveal relative pb-12 last:pb-0">
                  <span className="absolute -left-[45px] top-0 grid h-9 w-9 place-items-center rounded-full border-4 border-cream bg-orange text-white sm:-left-[53px]"><BriefcaseBusiness className="h-4 w-4" /></span>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-orange-deep">{c.period}</p>
                  <h3 className="mt-2 text-2xl font-medium leading-snug">{c.role}</h3>
                  <p className="mt-1 font-semibold text-ink/80">{c.org} <span className="font-normal text-muted">· {c.place}</span></p>
                  <ul className="mt-3 space-y-2">
                    {c.points.map((p) => (
                      <li key={p} className="relative pl-5 text-[16px] leading-relaxed text-muted before:absolute before:left-0 before:top-[0.65em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-orange">{p}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>

            <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="sd-reveal rounded-[26px] border border-line bg-white p-7">
                <div className="flex items-center gap-3"><GraduationCap className="h-6 w-6 text-orange" strokeWidth={1.6} /><h3 className="text-xl font-medium">Education</h3></div>
                <ul className="mt-5 space-y-4">
                  {education.map((e) => (
                    <li key={e.title}>
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">{e.year}</p>
                      <p className="mt-1 font-semibold leading-snug">{e.title}</p>
                      <p className="text-sm text-muted">{e.org}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sd-reveal rounded-[26px] border border-line bg-white p-7">
                <div className="flex items-center gap-3"><BadgeCheck className="h-6 w-6 text-orange" strokeWidth={1.6} /><h3 className="text-xl font-medium">Certifications</h3></div>
                <ul className="mt-5 space-y-4">
                  {certifications.map((e) => (
                    <li key={e.title}>
                      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">{e.year}</p>
                      <p className="mt-1 font-semibold leading-snug">{e.title}</p>
                      {e.org && <p className="text-sm text-muted">{e.org}</p>}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sd-reveal flex items-start gap-3 rounded-[26px] bg-ink p-7 text-white">
                <Award className="mt-0.5 h-6 w-6 shrink-0 text-orange-bright" strokeWidth={1.6} />
                <p className="leading-relaxed text-white/85">Recognised for PR &amp; Marketing at the Business Frontier Leadership Conclave &amp; Awards, Dubai 2026.</p>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <h3 className="sd-reveal text-3xl font-medium">Areas of expertise</h3>
            <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {expertise.map((x, i) => (
                <StaggerItem key={x.title}>
                  <div className="h-full rounded-[22px] border border-line bg-white p-6">
                    <p className="font-display text-3xl text-orange/40">{String(i + 1).padStart(2, "0")}</p>
                    <h4 className="mt-3 text-lg font-semibold leading-snug">{x.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.text}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="bg-sand/60 py-20 lg:py-28" id="connect">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading eyebrow="Connect with me" title={<>Let&apos;s stay <em className="text-orange">in touch.</em></>} intro="PR, marketing, brand strategy, industry conversations and life beyond the headlines. Follow me on social or simply drop me a line. I'm always up for a good conversation." />
            <Reveal delay={0.1}>
              <a href={`mailto:${site.email}`} className="mt-8 inline-flex items-center gap-2 font-semibold text-orange-deep hover:underline"><Mail className="h-4 w-4" /> {site.email}</a>
            </Reveal>
          </div>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {socials.map(({ label, handle, href, Icon }) => (
              <StaggerItem key={href}>
                <a href={href} target="_blank" rel="noopener" className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition hover:-translate-y-0.5 hover:border-orange/40">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-peach-soft text-orange transition group-hover:bg-orange group-hover:text-white"><Icon className="h-5 w-5" /></span>
                  <span className="flex-1"><span className="block font-semibold">{label.split(" · ")[0]}</span><span className="block text-sm text-muted">{handle}</span></span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition group-hover:text-orange" />
                </a>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <CTASection title={<>Tell me about <em className="text-peach">your story.</em></>} text="Let's get to the point. Book a Google Meet and let's talk about your ambitions, goals, challenges and market — and what it takes to make your brand stand out." />
    </>
  );
}
