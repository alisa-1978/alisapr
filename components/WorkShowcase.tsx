import Image from "next/image";
import { ArrowUpRight, Landmark, TrendingUp } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Stagger, StaggerItem } from "./Reveal";
import type { WorkItem } from "@/content/work";
import { shimmer } from "@/lib/shimmer";

export function WorkShowcase({ items }: { items: WorkItem[] }) {
  const shown = items.filter((w) => w.image);
  const confidential = items.filter((w) => !w.image);
  return (
    <section className="py-20 lg:py-28" id="work">
      <div className="container-x">
        <SectionHeading eyebrow="Selected work" title={<>Built, launched and <span className="text-orange">live.</span></>} intro="A selection of websites, platforms and products our development team has designed and shipped, from e-commerce and ed-tech to 3D experiences and regulated banking." />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((w) => (
            <StaggerItem key={w.name}>
              <article className="group flex h-full flex-col overflow-clip rounded-[28px] border border-line bg-white transition duration-500 hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_30px_60px_-35px_rgba(185,67,10,0.45)]">
                <div className="relative aspect-[16/10] overflow-clip bg-ink">
                  {w.image ? (
                    <Image placeholder={shimmer} src={w.image} alt={`${w.name} website`} fill sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover object-top transition duration-700 group-hover:scale-[1.04]" />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_30%_20%,rgba(236,91,19,0.35),transparent_60%)]">
                      <Landmark className="h-14 w-14 text-white/70" strokeWidth={1.2} />
                    </div>
                  )}
                  {w.result && (
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow"><TrendingUp className="h-3.5 w-3.5 text-orange" />{w.result}</span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-deep">{w.category}</p>
                  <h3 className="mt-2 text-2xl font-medium">{w.name}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{w.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {w.tags.map((t) => <li key={t} className="rounded-full bg-peach-soft px-3 py-1 text-xs font-medium text-ink/80">{t}</li>)}
                  </ul>
                  <div className="mt-auto pt-6">
                    {w.url ? (
                      <a href={w.url} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-deep hover:text-orange">Visit live site <ArrowUpRight className="h-4 w-4" /></a>
                    ) : (
                      <span className="text-sm font-medium text-muted">Confidential · details on request</span>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
        {confidential.map((w) => (
          <div key={w.name} className="mt-6 flex flex-col gap-6 rounded-[28px] bg-ink p-7 text-white sm:flex-row sm:items-center sm:p-9">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-orange/20 text-orange-bright"><Landmark className="h-8 w-8" strokeWidth={1.4} /></span>
            <div className="flex-1">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-orange-bright">{w.category}</p>
              <h3 className="mt-1 text-2xl font-medium">{w.name}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-relaxed text-white/70">{w.description}</p>
            </div>
            <ul className="flex flex-wrap gap-2 sm:max-w-[260px] sm:justify-end">
              {w.tags.map((t) => <li key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-white/80">{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
