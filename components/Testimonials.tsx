import { Quote, ArrowUpRight } from "lucide-react";
import { publishedTestimonials } from "@/content/testimonials";
import { Stagger, StaggerItem } from "./Reveal";
import { Tilt } from "./Tilt";

export function Testimonials() {
  if (!publishedTestimonials.length) return null;
  return (
    <Stagger className="grid gap-5 md:grid-cols-3">
      {publishedTestimonials.map((t) => (
        <StaggerItem key={t.name} className="h-full">
          <Tilt className="group h-full rounded-[26px]" max={6}>
          <figure className="flex h-full flex-col rounded-[26px] border border-line bg-white p-7">
            <Quote className="h-8 w-8 text-orange" strokeWidth={1.5} />
            <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-ink">“{t.quote}”</blockquote>
            <figcaption className="mt-6 border-t border-line pt-5">
              <p className="font-semibold">{t.name}</p>
              <p className="text-sm text-muted">{t.role}, {t.company}</p>
              {t.source && (
                <a href={t.source.url} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-orange-deep hover:underline">
                  Source: {t.source.label} <ArrowUpRight className="h-3 w-3" />
                </a>
              )}
            </figcaption>
          </figure>
          </Tilt>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
