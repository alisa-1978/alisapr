import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Quote } from "lucide-react";
import { Hero } from "@/components/Hero";
import { LogoMarquee } from "@/components/LogoMarquee";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";
import { Testimonials } from "@/components/Testimonials";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Tilt } from "@/components/Tilt";
import { KineticBand } from "@/components/KineticBand";
import { RevealImage, Parallax } from "@/components/Parallax";
import { ProcessLine } from "@/components/ProcessLine";
import { clients, featuredClients, logoClients } from "@/content/clients";
import { getService, growthServices, prServices } from "@/content/services";
import { sectors } from "@/content/sectors";
import { press } from "@/content/press";
import { posts } from "@/content/posts";
import { homeFaqs } from "@/content/faqs";
import { faqLd, pageMeta } from "@/lib/seo";
import { shimmer } from "@/lib/shimmer";

export const metadata = pageMeta({
  title: "ALISA PR | Founder-led PR & Digital Marketing Agency in Dubai",
  description:
    "Dubai PR agency led by Alisa D'Souza. 20 years of media relations, crisis communication, events, social media, Meta ads, SEO, AEO and GEO for brands across the UAE, GCC and worldwide. Book a free consultation.",
  path: "/",
  keywords: ["PR agency Dubai", "public relations Dubai", "PR consultant UAE", "digital marketing agency Dubai", "Alisa D'Souza", "ALISA PR"],
});

const process = [
  { n: "01", t: "Listen", d: "A free consultation to understand your brand, audience, goals and what has or hasn't worked before." },
  { n: "02", t: "Strategise", d: "A research-driven plan: the story, the angles, the media and channels, the numbers we'll be judged on." },
  { n: "03", t: "Amplify", d: "Media relations, events, content, ads and search, working together and led personally by Alisa." },
  { n: "04", t: "Measure", d: "Clear monthly reporting on coverage, reach, leads and sentiment, and what we'll do next." },
];

export default function Home() {
  const pr = getService("public-relations")!;
  const rest = logoClients.filter((c) => !c.featured);
  const half = Math.ceil(rest.length / 2);

  return (
    <>
      <Hero />

      {/* TRUST */}
      <section className="border-y border-line bg-white/60 py-12" aria-label="Clients">
        <div className="container-x mb-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-muted">Trusted by 100+ brands across the UAE & beyond</p>
          <Link href="/client-experience" className="inline-flex items-center gap-1 text-sm font-semibold text-orange-deep hover:underline">
            See all clients <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="space-y-4">
          <LogoMarquee items={[...featuredClients, ...rest.slice(0, half)]} />
          <LogoMarquee items={rest.slice(half)} reverse duration={75} />
        </div>
      </section>

      {/* FOUNDER */}
      <section className="relative overflow-clip py-24 lg:py-32">
        <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal className="relative">
            <RevealImage className="aspect-[4/5] rounded-[32px]">
              <Image placeholder={shimmer} src="/images/dubai-burj-golden-hour.webp" alt="Dubai skyline with the Burj Khalifa at golden hour" fill sizes="(max-width:1024px) 100vw, 45vw" className="object-cover" />
            </RevealImage>
            <div className="pointer-events-none absolute inset-0 overflow-clip rounded-[32px]">
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-7 text-white sm:p-10">
                <Quote className="h-9 w-9 text-orange-bright" strokeWidth={1.4} />
                <p className="mt-4 font-display text-2xl leading-snug sm:text-[2rem]">
                  Brand communication should be built on strategic ideas that connect to your audience. That&apos;s the power of storytelling.
                </p>
                <p className="mt-5 text-sm font-semibold tracking-wide text-white/80">Alisa D&apos;Souza · Founder, ALISA PR</p>
              </div>
            </div>
            <Parallax speed={50} className="absolute -right-4 -top-6 hidden w-40 sm:block lg:-right-10 lg:w-48">
              <Tilt className="group rounded-3xl" max={12}>
                <div className="overflow-clip rounded-3xl border-[6px] border-cream shadow-xl">
                  <Image placeholder={shimmer} src="/images/alisa-portrait.webp" alt="Portrait of Alisa D'Souza" width={400} height={540} className="aspect-[4/5] object-cover object-top" />
                </div>
              </Tilt>
            </Parallax>
          </Reveal>

          <div>
            <SectionHeading
              eyebrow="Meet your PR partner"
              title={<>One founder. <em className="text-orange">Twenty years</em> of headlines.</>}
              intro="When you work with ALISA PR, you work with Alisa. No hand-offs to junior account teams, no layers between your story and the people who tell it."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-[17px] leading-relaxed text-muted">
                Armed with 20 years in PR and a rich portfolio across multinational, regional and local brands, Alisa D&apos;Souza brings strategic perspective, hard-core PR operations and deep knowledge of the region&apos;s media to every brief. She founded ALISA PR in Dubai in 2017 to give brands senior expertise with personal attention.
              </p>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {["Direct access to Alisa, always", "Relationships with regional media", "Research-driven, newsworthy ideas", "PR + digital under one roof"].map((x) => (
                  <li key={x} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3.5 text-[15px] font-medium">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-white"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>{x}
                  </li>
                ))}
              </ul>
              <div className="mt-9 flex flex-wrap gap-3">
                <Link href="/about" className="btn-dark">Alisa&apos;s story <ArrowUpRight className="h-4 w-4" /></Link>
                <Link href="/book" className="btn-ghost">Book a call with her</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="relative bg-sand/60 py-24 lg:py-32" id="services">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="What we do"
              title={<>PR at the core. <em className="text-orange">Growth</em> all around it.</>}
              intro="Earned media builds credibility. Digital turns it into demand. We bring both together, so every channel tells the same story."
            />
            <Reveal><Link href="/services" className="btn-ghost shrink-0">All services <ArrowUpRight className="h-4 w-4" /></Link></Reveal>
          </div>

          <div className="mt-14 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
            <Reveal className="h-full">
              <Tilt className="group h-full rounded-[32px]" max={5}>
              <Link href={`/services/${pr.slug}`} className="grain group relative flex h-full min-h-[520px] flex-col overflow-clip rounded-[32px] bg-gradient-to-br from-orange via-[#e8530f] to-orange-deep p-8 text-white sm:p-10">
                <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/20" />
                <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full border border-white/20" />
                <span className="text-xs font-semibold tracking-[0.22em] uppercase text-white/75">Primary service</span>
                <h3 className="mt-5 max-w-md font-display text-4xl font-medium leading-[1.05] sm:text-5xl">Public relations that earns trust.</h3>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">{pr.summary}</p>
                <ul className="mt-8 grid gap-2.5 text-[15px] sm:grid-cols-2">
                  {pr.included.slice(0, 8).map((i) => (
                    <li key={i} className="flex items-start gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-peach" />{i}</li>
                  ))}
                </ul>
                <span className="mt-auto inline-flex items-center gap-2 pt-10 font-semibold">
                  Explore PR services
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-orange transition-transform duration-500 group-hover:rotate-45"><ArrowUpRight className="h-5 w-5" /></span>
                </span>
              </Link>
              </Tilt>
            </Reveal>
            <Stagger className="grid gap-5 sm:grid-cols-2">
              {prServices.slice(1).map((s) => (
                <StaggerItem key={s.slug}><ServiceCard s={s} /></StaggerItem>
              ))}
              <StaggerItem>
                <Link href="/book" className="flex h-full flex-col justify-between rounded-[26px] bg-ink p-7 text-white transition hover:bg-ink-soft">
                  <p className="font-display text-2xl leading-tight">Not sure what you need?</p>
                  <p className="mt-3 text-[15px] text-white/70">Tell Alisa your goal. She&apos;ll recommend the right mix, honestly.</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-peach">Book a free call <ArrowUpRight className="h-4 w-4" /></span>
                </Link>
              </StaggerItem>
            </Stagger>
          </div>

          <Reveal className="mt-20">
            <p className="eyebrow">Growth & digital services</p>
          </Reveal>
          <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {growthServices.map((s, i) => (
              <StaggerItem key={s.slug}><ServiceCard s={s} index={i} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <KineticBand />

      {/* PROCESS */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <SectionHeading align="center" eyebrow="How it works" title={<>From first call to <em className="text-orange">front page.</em></>} />
          <Stagger className="relative mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <ProcessLine />
            {process.map((p) => (
              <StaggerItem key={p.n}>
                <div className="relative h-full rounded-[26px] border border-line bg-white p-7">
                  <span className="relative grid h-[52px] w-[52px] place-items-center rounded-full bg-orange font-display text-lg text-white ring-8 ring-cream">{p.n}</span>
                  <h3 className="mt-6 text-2xl font-medium">{p.t}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{p.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* SECTORS */}
      <section className="relative overflow-clip bg-ink py-24 text-white lg:py-32">
        <Image src="/images/dubai-business-bay-dusk.webp" alt="" fill sizes="100vw" className="object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />
        <div className="container-x relative">
          <SectionHeading light eyebrow="Specialist sectors" title={<>Deep expertise in <em className="text-orange-bright">five</em> sectors.</>} intro="Years inside these industries mean we already know the media, the regulations and the stories that work." />
          <Stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {sectors.map((s) => {
              const names = clients.filter((c) => c.sector === s.slug).slice(0, 3).map((c) => c.name);
              return (
                <StaggerItem key={s.slug} className="h-full">
                  <Tilt className="group h-full rounded-[26px]" max={10}>
                  <Link href={`/sectors/${s.slug}`} className="group flex h-full flex-col rounded-[26px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-orange/60 hover:bg-white/[0.08]">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange/15 text-orange-bright"><Icon name={s.icon} className="h-6 w-6" /></span>
                    <h3 className="mt-6 text-2xl font-medium">{s.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-white/65">{s.summary}</p>
                    <p className="mt-5 border-t border-white/10 pt-4 text-xs text-white/50">{names.join(" · ")}</p>
                  </Link>
                  </Tilt>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* PROOF: recognition + press + testimonials */}
      <section className="py-24 lg:py-32">
        <div className="container-x">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <div className="relative overflow-clip rounded-[32px] bg-peach-soft p-8 sm:p-10">
                <p className="eyebrow">Recognition</p>
                <h2 className="mt-4 font-display text-4xl font-medium leading-tight">PR & Marketing Recognition 2026</h2>
                <p className="mt-3 text-muted">Business Frontier Leadership Conclave & Awards, Dubai</p>
                <div className="mt-8 grid grid-cols-[1fr_auto] items-end gap-5">
                  <Tilt className="group max-w-[240px] rounded-2xl" max={14} scale={1.04}>
                    <Image placeholder={shimmer} src="/images/award-business-frontier-2026.webp" alt="Business Frontier Leadership Conclave & Awards certificate for ALISA PR" width={500} height={625} className="w-full rounded-2xl shadow-[0_30px_60px_-25px_rgba(60,25,5,0.5)]" />
                  </Tilt>
                  <Image placeholder={shimmer} src="/images/award-employee-happiness.webp" alt="Employee Happiness Awards UAE badge" width={253} height={190} className="w-24 rounded-xl bg-white p-2" />
                </div>
              </div>
            </Reveal>
            <div>
              <SectionHeading eyebrow="In the news" title={<>Brands choose Alisa. <em className="text-orange">The press notices.</em></>} />
              <ul className="mt-8 divide-y divide-line border-y border-line">
                {press.filter((p) => p.url).slice(0, 4).map((p) => (
                  <li key={p.url}>
                    <a href={p.url} target="_blank" rel="noopener" className="group flex items-start justify-between gap-6 py-5">
                      <div>
                        <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">{p.outlet}</p>
                        <p className="mt-1.5 text-lg font-medium leading-snug group-hover:text-orange-deep">{p.title}</p>
                      </div>
                      <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange" />
                    </a>
                  </li>
                ))}
              </ul>
              <Link href="/press" className="mt-6 inline-flex items-center gap-1 font-semibold text-orange-deep hover:underline">All press <ArrowUpRight className="h-4 w-4" /></Link>
            </div>
          </div>

          <div className="mt-24">
            <SectionHeading eyebrow="In their words" title="What clients said when they chose ALISA PR" />
            <div className="mt-10"><Testimonials /></div>
          </div>
        </div>
      </section>

      {/* INSIGHTS */}
      <section className="bg-sand/60 py-24 lg:py-32">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="Insights" title={<>Straight answers on <em className="text-orange">PR, search & AI.</em></>} />
            <Reveal><Link href="/blog" className="btn-ghost">Read the blog <ArrowUpRight className="h-4 w-4" /></Link></Reveal>
          </div>
          <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
            {posts.slice(0, 3).map((p) => (
              <StaggerItem key={p.slug} className="h-full">
                <Tilt className="group h-full rounded-[26px]" max={6}>
                <Link href={`/blog/${p.slug}`} className="group block h-full overflow-clip rounded-[26px] border border-line bg-white">
                  <div className="relative aspect-[16/10] overflow-clip">
                    <Image src={p.image} alt="" fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold backdrop-blur">{p.category}</span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-medium leading-snug group-hover:text-orange-deep">{p.title}</h3>
                    <p className="mt-3 line-clamp-2 text-[15px] text-muted">{p.description}</p>
                    <p className="mt-4 text-xs text-muted">{p.readMinutes} min read</p>
                  </div>
                </Link>
                </Tilt>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start"><SectionHeading eyebrow="FAQ" title="Questions brands ask Alisa" intro="Can't find yours? Send it over. Alisa replies personally." /></div>
          <Reveal><FAQ items={homeFaqs} /></Reveal>
        </div>
        <JsonLd data={faqLd(homeFaqs)} />
      </section>

      <CTASection />
    </>
  );
}
