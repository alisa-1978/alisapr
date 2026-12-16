/** Moves children vertically relative to scroll (CSS scroll timeline). */
export function Parallax({ children, speed = 60, className = "" }: { children: React.ReactNode; speed?: number; className?: string }) {
  return (
    <div className={`sd-parallax ${className}`} style={{ ["--speed" as string]: `${speed}px` }}>
      {children}
    </div>
  );
}

/** Image that reveals with a clip-path wipe and drifts inside its frame on scroll. */
export function RevealImage({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`sd-reveal-img relative overflow-clip ${className}`}>
      <div className="sd-drift absolute inset-[-7%]">{children}</div>
    </div>
  );
}
