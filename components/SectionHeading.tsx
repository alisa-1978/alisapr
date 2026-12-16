export function SectionHeading({
  eyebrow, title, intro, align = "left", className = "", light = false,
}: { eyebrow?: string; title: React.ReactNode; intro?: React.ReactNode; align?: "left" | "center"; className?: string; light?: boolean }) {
  return (
    <div className={`${align === "center" ? "mx-auto text-center" : ""} max-w-3xl ${className}`}>
      {eyebrow && <p className={`eyebrow sd-eyebrow ${light ? "!text-peach before:!bg-peach" : ""}`}>{eyebrow}</p>}
      <h2 className={`h-section sd-heading mt-4 ${light ? "text-white" : ""}`}>{title}</h2>
      {intro && <p className={`sd-reveal mt-5 text-lg leading-relaxed ${light ? "text-white/75" : "text-muted"}`}>{intro}</p>}
    </div>
  );
}
