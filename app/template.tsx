/** Soft page transition on every route change (CSS only, content stays visible). */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
