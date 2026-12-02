import { Breadcrumbs } from "./Breadcrumbs";
import { Reveal } from "./Reveal";

export function PageHero({
  eyebrow, title, intro, crumbs, children, aside,
}: {
  eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; crumbs: { label: string; href: string }[];
  children?: React.ReactNode; aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-peach/70 blur-[110px]" />
      <div className="pointer-events-none absolute -left-32 top-40 h-[320px] w-[320px] rounded-full bg-orange/10 blur-[90px]" />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={`mt-8 grid gap-12 ${aside ? "lg:grid-cols-[1.25fr_1fr] lg:items-end" : ""}`}>
          <Reveal>
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            <h1 className="h-display mt-5 max-w-5xl">{title}</h1>
            {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
            {children}
          </Reveal>
          {aside && <Reveal delay={0.15}>{aside}</Reveal>}
        </div>
      </div>
    </section>
  );
}
