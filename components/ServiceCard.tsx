import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Service } from "@/content/services";
import { Icon } from "./Icon";
import { Tilt } from "./Tilt";

export function ServiceCard({ s, index }: { s: Service; index?: number }) {
  return (
    <Tilt className="group h-full rounded-[26px]">
    <Link
      href={`/services/${s.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-line bg-white p-6 transition-all duration-500 ease-out-expo hover:-translate-y-1 hover:border-orange/40 hover:shadow-[0_30px_60px_-30px_rgba(236,91,19,0.45)] sm:p-7"
    >
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-peach/0 transition-all duration-700 group-hover:bg-peach/70" />
      <div className="relative flex items-start justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-peach-soft text-orange transition-colors duration-500 group-hover:bg-orange group-hover:text-white">
          <Icon name={s.icon} className="h-6 w-6" />
        </span>
        {index !== undefined && <span className="font-display text-sm text-muted">{String(index + 1).padStart(2, "0")}</span>}
      </div>
      <h3 className="relative mt-8 text-2xl font-medium leading-tight">{s.short}</h3>
      <p className="relative mt-3 flex-1 text-[15px] leading-relaxed text-muted">{s.summary}</p>
      <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange-deep">
        Explore <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
    </Tilt>
  );
}
