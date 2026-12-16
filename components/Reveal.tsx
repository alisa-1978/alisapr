/**
 * Entrance effects done in CSS (see globals.css "Motion without JavaScript").
 * These are plain server components: content is visible in the HTML from the
 * first paint and no hydration is needed to show it.
 */
type DivProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Kept for API compatibility; scroll position now drives the timing. */
  delay?: number;
  y?: number;
  once?: boolean;
  /** Above-the-fold content: play a short rise on load instead of waiting for scroll. */
  immediate?: boolean;
};

export function Reveal({ children, delay = 0, y: _y, once: _once, immediate = false, className = "", style, ...rest }: DivProps) {
  if (immediate) {
    return (
      <div className={`animate-rise ${className}`} style={{ animationDelay: delay ? `${delay}s` : undefined, ...style }} {...rest}>
        {children}
      </div>
    );
  }
  return (
    <div className={`sd-reveal ${className}`} style={style} {...rest}>
      {children}
    </div>
  );
}

export function Stagger({ children, className }: { children: React.ReactNode; className?: string; gap?: number }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`sd-item ${className}`}>{children}</div>;
}
