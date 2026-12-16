import Image from "next/image";
import type { Client } from "@/content/clients";
import { shimmer } from "@/lib/shimmer";

export function LogoMarquee({ items, reverse = false, duration = 55 }: { items: Client[]; reverse?: boolean; duration?: number }) {
  const withLogo = items.filter((c) => c.logo);
  const row = [...withLogo, ...withLogo];
  return (
    <div className="group relative overflow-clip [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
      <ul
        className={`flex w-max gap-4 ${reverse ? "animate-marquee-rev" : "animate-marquee"} group-hover:[animation-play-state:paused]`}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {row.map((c, i) => (
          <li key={c.name + i} aria-hidden={i >= withLogo.length} className="flex h-20 w-40 shrink-0 items-center justify-center rounded-2xl border border-line bg-white px-4 sm:h-24 sm:w-48">
            <Image placeholder={shimmer} src={c.logo!} alt={i < withLogo.length ? `${c.name} logo` : ""} width={360} height={180} className="h-auto max-h-16 w-full object-contain grayscale-[35%] transition duration-500 hover:grayscale-0" />
          </li>
        ))}
      </ul>
    </div>
  );
}
