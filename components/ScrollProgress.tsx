/** Reading-progress bar driven by a CSS scroll timeline (no JavaScript). */
export function ScrollProgress() {
  return <div aria-hidden className="sd-progress pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-orange-bright via-orange to-orange-deep" />;
}
