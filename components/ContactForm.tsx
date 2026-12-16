"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { serviceOptions } from "@/content/services";
import { site } from "@/lib/site";

export function ContactForm({ defaultService }: { defaultService?: string }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", message: "", company_website: "" });
  const [services, setServices] = useState<string[]>(defaultService ? [defaultService] : []);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  // Pre-select a service from the link (?service=… or ?topic=events) without making the page dynamic.
  useEffect(() => {
    if (defaultService) return;
    const q = new URLSearchParams(window.location.search);
    const svc = q.get("service");
    const pick = svc && serviceOptions.includes(svc) ? svc : q.get("topic") === "events" ? "Events, Launches & Experiential" : null;
    if (pick) setServices([pick]);
  }, [defaultService]);

  const toggle = (s: string) => setServices((v) => (v.includes(s) ? v.filter((x) => x !== s) : [...v, s]));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending"); setError("");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, services }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setState("done");
    } catch (err) {
      setError((err as Error).message); setState("error");
    }
  }

  if (state === "done") {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-[32px] border border-line bg-white p-10 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange text-white"><CheckCircle2 className="h-8 w-8" /></span>
        <h2 className="mt-6 font-display text-4xl font-medium">Thank you, {form.name.split(" ")[0]}!</h2>
        <p className="mx-auto mt-3 max-w-md text-muted">Your message is with Alisa. She&apos;ll reply personally within one business day. A confirmation is on its way to {form.email}.</p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-[32px] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgba(60,25,5,0.45)] sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="mb-1.5 block text-sm font-medium">Name *</span><input required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" /></label>
        <label className="block"><span className="mb-1.5 block text-sm font-medium">Email *</span><input required type="email" className="input" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" /></label>
        <label className="block"><span className="mb-1.5 block text-sm font-medium">Phone / WhatsApp</span><input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" /></label>
        <label className="block"><span className="mb-1.5 block text-sm font-medium">Company</span><input className="input" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} autoComplete="organization" /></label>
      </div>
      <fieldset className="mt-6">
        <legend className="mb-3 text-sm font-medium">Services you&apos;re interested in</legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => {
            const on = services.includes(s);
            return (
              <button type="button" key={s} onClick={() => toggle(s)} aria-pressed={on}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${on ? "border-orange bg-orange text-white" : "border-line hover:border-orange/50 hover:bg-peach-soft"}`}>
                {s}
              </button>
            );
          })}
        </div>
      </fieldset>
      <label className="mt-6 block">
        <span className="mb-1.5 block text-sm font-medium">Your query *</span>
        <textarea required rows={5} className="input resize-none" placeholder="Tell Alisa about your brand, your goals and your timeline." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
      </label>
      <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.company_website} onChange={(e) => setForm({ ...form, company_website: e.target.value })} />
      {state === "error" && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button disabled={state === "sending"} className="btn-primary mt-6 w-full !py-4 text-base disabled:opacity-60 sm:w-auto">
        {state === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Send to Alisa <ArrowRight className="h-4 w-4" /></>}
      </button>
      <p className="mt-4 text-xs text-muted">Your details go only to Alisa at {site.email}. No spam, ever.</p>
    </form>
  );
}
