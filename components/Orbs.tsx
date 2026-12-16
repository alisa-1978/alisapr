/** Glossy 3D-looking spheres that drift with scroll for depth (CSS scroll timeline). */
export function Orbs() {
  const sphere = "absolute rounded-full bg-[radial-gradient(circle_at_30%_28%,#fff4ea_0%,#ffb27d_22%,#ec5b13_55%,#8f2f05_100%)] shadow-[inset_-12px_-16px_30px_rgba(90,25,0,0.45),0_30px_60px_-20px_rgba(185,67,10,0.55)]";
  const d = (px: number) => ({ ["--depth" as string]: `${px}px` });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-clip">
      <span style={d(-160)} className={`${sphere} sd-page-y right-[46%] top-[18%] hidden h-10 w-10 lg:block`} />
      <span style={d(-60)} className={`${sphere} sd-page-y right-[45%] bottom-[22%] hidden h-14 w-14 opacity-90 lg:block`} />
      <span style={d(-240)} className={`${sphere} sd-page-y left-[44%] bottom-[8%] hidden h-6 w-6 lg:block`} />
      <span style={d(-60)} className="sd-page-y absolute right-[38%] top-[8%] hidden h-24 w-24 rounded-full border border-orange/25 lg:block"><span className="block h-full w-full rounded-full [transform:rotateX(65deg)]" /></span>
    </div>
  );
}
