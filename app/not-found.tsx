import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-5">This story <em className="text-orange">isn&apos;t here.</em></h1>
      <p className="lead mt-6 max-w-xl">The page you&apos;re looking for has moved or never existed. Let&apos;s get you back on track.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Back to home</Link>
        <Link href="/contact" className="btn-ghost"><span>Talk to <strong className="font-bold">ALISA PR</strong></span></Link>
      </div>
    </section>
  );
}
