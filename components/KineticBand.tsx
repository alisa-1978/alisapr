
const words = ["PR & Media Relations", "Brand Strategy", "Reputation & Crisis", "Influencer Marketing", "Media Training", "Events & Experiential", "Social Media", "Paid Advertising", "SEO · AEO · GEO", "Websites"];

/** Two crossing 3D-tilted text bands that slide with scroll (CSS scroll timeline). */
export function KineticBand() {
  const row = (key: string) => (
    <div key={key} className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center gap-8 px-8 font-display text-4xl font-medium whitespace-nowrap sm:text-6xl">
          {w}
          <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0 sm:h-8 sm:w-8" aria-hidden><path fill="currentColor" d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" /></svg>
        </span>
      ))}
    </div>
  );
  return (
    <section aria-hidden className="relative overflow-clip py-20 [perspective:1200px] sm:py-28">
      <div className="relative -ml-[5%] w-[110%] -rotate-[3deg] bg-orange py-4 text-white shadow-[0_30px_60px_-25px_rgba(185,67,10,0.7)] [transform:rotateX(14deg)] sm:py-5">
        <div className="sd-slide-l flex w-max">{row("a")}{row("b")}</div>
      </div>
      <div className="relative -ml-[5%] -mt-3 w-[110%] rotate-[2.5deg] border-y border-line bg-white py-4 text-ink shadow-[0_20px_40px_-25px_rgba(60,25,5,0.35)] sm:-mt-4 sm:py-5">
        <div className="sd-slide-r flex w-max">{row("c")}{row("d")}</div>
      </div>
    </section>
  );
}
