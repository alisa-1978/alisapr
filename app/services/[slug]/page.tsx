import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, CalendarDays, Check, Zap } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, Stagger, StaggerItem } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import { ServiceVisual } from "@/components/ServiceVisual";
import { getServiceVisual } from "@/content/serviceVisuals";
import { FAQ } from "@/components/FAQ";
import { CTASection } from "@/components/CTASection";
import { LogoMarquee } from "@/components/LogoMarquee";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { WhatsAppIcon } from "@/components/SocialIcons";
import { StackVisual } from "@/components/StackVisual";
import { WorkShowcase } from "@/components/WorkShowcase";
import { webWork } from "@/content/work";
import { Tilt } from "@/components/Tilt";
import { getService, services } from "@/content/services";
import { featuredClients } from "@/content/clients";
import { faqLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, keywords: s.keywords });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const v = getServiceVisual(s.slug);
  const related = services.filter((x) => x.slug !== s.slug && (x.group === s.group || x.slug === "public-relations")).slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }, { label: s.short, href: `/services/${s.slug}` }]}
        eyebrow={s.title}
        title={s.headline}
        intro={s.intro}
        aside={
          <div className="relative overflow-clip rounded-[32px] bg-ink p-8 text-white [container-type:inline-size]">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-orange/30 blur-3xl" />
            <p className="svc-h relative !mt-0">{v.line1}<br /><span className="svc-o">{v.line2}</span></p>
            <div className="svc-v svc-v-wide relative mb-6 !aspect-[16/9]"><ServiceVisual kind={v.kind} tag={v.tag} /></div>
            <div className="relative flex flex-wrap items-center gap-3">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange text-white"><Icon name={s.icon} className="h-7 w-7" /></span>
              {s.highlight && <span className="inline-flex items-center gap-1.5 rounded-full bg-orange/20 px-3.5 py-1.5 text-sm font-semibold text-orange-bright ring-1 ring-orange/40"><Zap className="h-4 w-4" />{s.highlight}</span>}
            </div>
            <p className="relative mt-6 font-display text-2xl leading-snug">{s.summary}</p>
            <ul className="relative mt-6 space-y-2 text-[15px] text-white/80">
              {s.outcomes.map((o) => <li key={o} className="flex gap-2.5"><Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-bright" />{o}</li>)}
            </ul>
            <div className="relative mt-8 flex flex-wrap gap-3">
              <Link href={`/book?service=${encodeURIComponent(s.short)}`} className="btn-primary"><CalendarDays className="h-4 w-4" /> Book a free consultation</Link>
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn border border-white/25 text-white hover:bg-white/10"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</a>
            </div>
          </div>
        }
      />

      {s.pillars ? (
        <section className="py-16 lg:py-24">
          <div className="container-x">
            <SectionHeading eyebrow="What we do" title={s.slug === "seo-aeo-geo-website-development" ? <>One team across <em className="text-orange">every layer.</em></> : <>What&apos;s <em className="text-orange">included.</em></>} intro={s.slug === "seo-aeo-geo-website-development" ? "Search, answers, AI recommendations and the website they all land on, built as one programme." : undefined} />
            <Stagger className={`mt-12 grid gap-5 md:grid-cols-2 ${s.pillars.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"}`}>
              {s.pillars.map((p) => (
                <StaggerItem key={p.title} className="h-full">
                  <Tilt className="group h-full rounded-[26px]" max={6}>
                  <div className="group flex h-full flex-col rounded-[26px] border border-line bg-white p-7 transition-all duration-500 hover:border-orange/40 hover:shadow-[0_30px_60px_-30px_rgba(236,91,19,0.4)] sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-peach-soft text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-white"><Icon name={p.icon} className="h-6 w-6" /></span>
                      {p.tag && <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-[0.18em] text-peach">{p.tag}</span>}
                    </div>
                    <h3 className="mt-6 text-2xl font-medium leading-snug">{p.title}</h3>
                    <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted">{p.text}</p>
                    <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
                      {p.items.map((it) => (
                        <li key={it} className="flex items-start gap-2.5 text-[15px]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" strokeWidth={2.5} />{it}</li>
                      ))}
                    </ul>
                  </div>
                  </Tilt>
                </StaggerItem>
              ))}
            </Stagger>
            {s.slug !== "seo-aeo-geo-website-development" && (
              <Reveal className="mt-10 flex flex-wrap gap-2">
                {s.included.map((i) => <span key={i} className="rounded-full border border-line bg-white px-4 py-2 text-sm">{i}</span>)}
              </Reveal>
            )}
          </div>
        </section>
      ) : (
        <section className="py-16 lg:py-24">
          <div className="container-x grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHeading eyebrow="What's included" title="The full scope" intro="Pick the pieces you need, or let Alisa recommend the right mix for your goals." />
            <Stagger className="grid gap-3 sm:grid-cols-2">
              {s.included.map((i) => (
                <StaggerItem key={i}>
                  <div className="flex h-full items-start gap-3 rounded-2xl border border-line bg-white p-5">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-peach-soft text-orange"><Check className="h-3.5 w-3.5" strokeWidth={3} /></span>
                    <span className="text-[15px] font-medium leading-snug">{i}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      {s.stack && (
        <section className="relative overflow-clip bg-sand/60 py-20 lg:py-28">
          <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionHeading eyebrow="The stack" title={<>Designed together, so the <em className="text-orange">whole product performs.</em></>} intro="Frontend, backend, data, cloud and AI, built by one team with modern, proven technology." />
              <Stagger className="mt-10 space-y-6">
                {s.stack.map((l) => (
                  <StaggerItem key={l.layer}>
                    <div className="flex gap-4">
                      <span className="mt-1.5 h-4 w-4 shrink-0 rounded-[5px]" style={{ background: l.color }} />
                      <div>
                        <p className="text-xl font-semibold">{l.layer}</p>
                        <p className="mt-0.5 text-[15px] text-muted">{l.desc}</p>
                        <p className="mt-1.5 font-mono text-[13px] tracking-tight text-ink/70">{l.tech}</p>
                      </div>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
            <StackVisual layers={s.stack} />
          </div>
        </section>
      )}

      {s.slug === "seo-aeo-geo-website-development" && <WorkShowcase items={webWork} />}

      {s.why && (
        <section className="py-20 lg:py-28" id="why-us">
          <div className="container-x">
            <SectionHeading eyebrow="Why us" title={s.why.title} intro={s.why.intro} />
            <Stagger className="mt-12 grid grid-cols-2 gap-px overflow-clip rounded-[26px] border border-line bg-line lg:grid-cols-4">
              {s.why.stats.map((st) => (
                <StaggerItem key={st.label} className="h-full">
                  <div className="h-full bg-white p-6 sm:p-8">
                    <p className="font-display text-5xl font-medium text-orange sm:text-6xl">{st.value}</p>
                    <p className="mt-2 text-sm text-muted sm:text-[15px]">{st.label}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal className="mt-20"><p className="eyebrow">What you get</p><h3 className="mt-3 text-3xl font-medium sm:text-4xl">Six reasons teams choose us</h3></Reveal>
            <Stagger className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {s.why.reasons.map((r, i) => (
                <StaggerItem key={r.title} className="h-full">
                  <Tilt className="group h-full rounded-[26px]" max={8}>
                  <div className="group h-full rounded-[26px] border border-line bg-white p-7 transition-all duration-500 hover:border-orange/40">
                    <div className="flex items-center justify-between">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach-soft text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-white"><Icon name={r.icon} className="h-6 w-6" /></span>
                      <span className="font-display text-sm text-muted">0{i + 1}</span>
                    </div>
                    <h4 className="mt-6 font-display text-xl font-medium">{r.title}</h4>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted">{r.text}</p>
                  </div>
                  </Tilt>
                </StaggerItem>
              ))}
            </Stagger>

            <Reveal className="mt-20"><p className="eyebrow">How we compare</p><h3 className="mt-3 text-3xl font-medium sm:text-4xl">Freelancer, agency, or one accountable team?</h3></Reveal>
            <Reveal className="mt-8">
              <div className="hidden overflow-clip rounded-[26px] border border-line bg-white md:block">
                <table className="w-full text-left text-[15px]">
                  <thead>
                    <tr className="border-b border-line">
                      <th className="p-5 font-semibold text-muted">Criteria</th>
                      <th className="p-5 font-semibold text-muted">Typical freelancer</th>
                      <th className="p-5 font-semibold text-muted">Typical agency</th>
                      <th className="bg-orange p-5 font-semibold text-white">ALISA PR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.why.compare.map((c, i) => (
                      <tr key={c.criteria} className={i < s.why!.compare.length - 1 ? "border-b border-line" : ""}>
                        <td className="p-5 font-medium">{c.criteria}</td>
                        <td className="p-5 text-muted">{c.freelancer}</td>
                        <td className="p-5 text-muted">{c.agency}</td>
                        <td className="bg-peach-soft p-5 font-semibold text-orange-deep"><span className="inline-flex items-center gap-2"><Check className="h-4 w-4 shrink-0" strokeWidth={3} />{c.us}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="grid gap-3 md:hidden">
                {s.why.compare.map((c) => (
                  <div key={c.criteria} className="rounded-2xl border border-line bg-white p-5">
                    <p className="font-semibold">{c.criteria}</p>
                    <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                      <div><dt className="text-muted">Freelancer</dt><dd className="mt-1">{c.freelancer}</dd></div>
                      <div><dt className="text-muted">Agency</dt><dd className="mt-1">{c.agency}</dd></div>
                      <div className="rounded-lg bg-peach-soft p-2"><dt className="font-semibold text-orange-deep">ALISA PR</dt><dd className="mt-1 font-semibold text-orange-deep">{c.us}</dd></div>
                    </dl>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <section className="relative overflow-clip bg-ink py-20 text-white lg:py-28">
        <Image src="/images/dubai-skyline-sunset.webp" alt="" fill sizes="100vw" className="object-cover opacity-15" />
        <div className="container-x relative">
          <SectionHeading light eyebrow="Our strategy" title={<>How we approach <em className="text-orange-bright">{s.short}</em></>} />
          <Stagger className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {s.approach.map((a, i) => (
              <StaggerItem key={a.title}>
                <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.05] p-7 backdrop-blur">
                  <span className="font-display text-5xl text-orange-bright/80">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-5 text-xl font-medium">{a.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/70">{a.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="border-b border-line py-12">
        <p className="container-x mb-6 text-center text-xs font-semibold tracking-[0.22em] uppercase text-muted">Brands that trust ALISA PR</p>
        <LogoMarquee items={featuredClients} />
      </section>

      <section className="py-20 lg:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="lg:sticky lg:top-32 lg:self-start"><SectionHeading eyebrow="FAQ" title={`${s.short}: your questions answered`} /></div>
          <Reveal><FAQ items={s.faqs} /></Reveal>
        </div>
      </section>

      <section className="bg-sand/60 py-20">
        <div className="container-x">
          <div className="flex items-end justify-between gap-6">
            <SectionHeading eyebrow="Pairs well with" title="Related services" />
            <Link href="/services" className="hidden items-center gap-1 font-semibold text-orange-deep hover:underline sm:inline-flex">All services <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ServiceCard key={r.slug} s={r} />)}
          </div>
        </div>
      </section>

      <CTASection title={<>Let&apos;s talk about <em className="text-peach">{s.short.toLowerCase()}.</em></>} />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: s.short,
            description: s.metaDescription,
            url: `${site.url}/services/${s.slug}`,
            provider: { "@id": site.url + "/#organization" },
            areaServed: ["United Arab Emirates", "GCC", "Worldwide"],
            hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.included.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: i } })) },
          },
          faqLd(s.faqs),
        ]}
      />
    </>
  );
}
