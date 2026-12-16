/** Connector line that draws across the process steps as it scrolls into view (CSS scroll timeline). */
export function ProcessLine() {
  return (
    <div
      aria-hidden
      className="sd-draw absolute left-[6%] right-[6%] top-[38px] hidden h-[2px] origin-left rounded-full bg-gradient-to-r from-orange-bright via-orange to-orange-deep lg:block"
    />
  );
}
