"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, CalendarCheck2, CheckCircle2, Clock, Globe2, Loader2, Video } from "lucide-react";
import { serviceOptions } from "@/content/services";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./SocialIcons";

type Slot = { start: string; end: string };
type Props = { days: number[]; maxDaysAhead: number; timezone: string; defaultService?: string };

const ease = [0.16, 1, 0.3, 1] as const;

const POPULAR = [
  "Asia/Dubai", "Asia/Riyadh", "Asia/Qatar", "Asia/Bahrain", "Asia/Kuwait", "Asia/Muscat", "Africa/Cairo",
  "Asia/Kolkata", "Asia/Karachi", "Asia/Singapore", "Asia/Hong_Kong", "Asia/Tokyo", "Australia/Sydney",
  "Europe/London", "Europe/Paris", "Europe/Berlin", "Europe/Istanbul",
  "America/New_York", "America/Chicago", "America/Los_Angeles", "America/Toronto",
];

function offsetLabel(tz: string) {
  try {
    const part = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "longOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName")?.value || "GMT";
    return part === "GMT" ? "GMT+00:00" : part;
  } catch { return "GMT"; }
}
const offsetMinutes = (label: string) => {
  const m = label.match(/GMT([+-])(\d{2}):(\d{2})/);
  return m ? (m[1] === "-" ? -1 : 1) * (+m[2] * 60 + +m[3]) : 0;
};
const tzName = (tz: string) => tz.split("/").slice(-1)[0].replace(/_/g, " ");

function useTimezones() {
  return useMemo(() => {
    let all: string[] = POPULAR;
    try {
      const sv = (Intl as unknown as { supportedValuesOf?: (k: string) => string[] }).supportedValuesOf;
      if (sv) all = sv("timeZone");
    } catch { /* older browsers */ }
    const toOpt = (tz: string) => { const off = offsetLabel(tz); return { tz, off, mins: offsetMinutes(off), label: `(${off.replace("GMT", "GMT ")}) ${tzName(tz)}${tz.includes("/") ? ` · ${tz.split("/")[0].replace("America", "Americas")}` : ""}` }; };
    const popular = POPULAR.map(toOpt);
    const rest = all.filter((t) => !POPULAR.includes(t) && t.includes("/")).map(toOpt).sort((a, b) => a.mins - b.mins || a.tz.localeCompare(b.tz));
    return { popular, rest };
  }, []);
}

function TimezoneSelect({ value, onChange, compact = false }: { value: string; onChange: (tz: string) => void; compact?: boolean }) {
  const { popular, rest } = useTimezones();
  const known = popular.some((o) => o.tz === value) || rest.some((o) => o.tz === value);
  return (
    <label className={`flex items-center gap-2 ${compact ? "text-sm" : ""}`}>
      <Globe2 className="h-4 w-4 shrink-0 text-orange" />
      <span className="sr-only">Your timezone</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`input !py-2 ${compact ? "!text-sm" : ""}`} aria-label="Your timezone">
        {!known && <option value={value}>({offsetLabel(value)}) {tzName(value)}</option>}
        <optgroup label="Popular">
          {popular.map((o) => <option key={"p" + o.tz} value={o.tz}>{o.label}</option>)}
        </optgroup>
        <optgroup label="All timezones">
          {rest.map((o) => <option key={o.tz} value={o.tz}>{o.label}</option>)}
        </optgroup>
      </select>
    </label>
  );
}

function dubaiDates(days: number[], max: number, tz: string) {
  const out: { iso: string; date: Date }[] = [];
  const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" });
  const seen = new Set<string>();
  for (let i = 0; i <= max; i++) {
    const d = new Date(Date.now() + i * 86400_000);
    const iso = fmt.format(d);
    if (seen.has(iso)) continue;
    seen.add(iso);
    const [y, m, dd] = iso.split("-").map(Number);
    const dow = new Date(Date.UTC(y, m - 1, dd)).getUTCDay();
    if (days.includes(dow)) out.push({ iso, date: new Date(Date.UTC(y, m - 1, dd, 12)) });
  }
  return out;
}

export function BookingWidget({ days, maxDaysAhead, timezone, defaultService }: Props) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [visitorTz, setVisitorTz] = useState("UTC");
  const [date, setDate] = useState<string | null>(null);
  const [slots, setSlots] = useState<Slot[] | null>(null);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slot, setSlot] = useState<Slot | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", service: defaultService || "", notes: "", company_website: "" });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<{ confirmed: boolean; meetLink?: string; when: string } | null>(null);

  useEffect(() => {
    const aliases: Record<string, string> = { "Asia/Calcutta": "Asia/Kolkata", "Asia/Katmandu": "Asia/Kathmandu", "Asia/Saigon": "Asia/Ho_Chi_Minh", "Europe/Kiev": "Europe/Kyiv" };
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    setVisitorTz(aliases[tz] || tz);
    // Pre-select a service from the link (?service=…) without making the page dynamic.
    const svc = new URLSearchParams(window.location.search).get("service");
    if (!defaultService && svc && serviceOptions.includes(svc)) setForm((f) => ({ ...f, service: svc }));
  }, [defaultService]);
  const dates = useMemo(() => dubaiDates(days, maxDaysAhead, timezone), [days, maxDaysAhead, timezone]);

  useEffect(() => {
    if (!date) return;
    setLoadingSlots(true); setSlots(null); setSlot(null);
    fetch(`/api/booking/slots?date=${date}`)
      .then((r) => r.json())
      .then((j) => setSlots(j.slots || []))
      .catch(() => setSlots([]))
      .finally(() => setLoadingSlots(false));
  }, [date]);

  const t = (iso: string, tz: string) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: true }).format(new Date(iso));
  const longDate = (iso: string, tz: string) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long" }).format(new Date(iso));
  const sameTz = visitorTz === timezone || t(new Date().toISOString(), visitorTz) === t(new Date().toISOString(), timezone);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!slot) return;
    setSubmitting(true); setError("");
    try {
      const r = await fetch("/api/booking", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, start: slot.start, timezone: visitorTz }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setResult(j);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  }

  if (result) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease }} className="rounded-[32px] border border-line bg-white p-8 text-center sm:p-12">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-orange text-white"><CheckCircle2 className="h-8 w-8" /></span>
        <h2 className="mt-6 font-display text-4xl font-medium">{result.confirmed ? "You're booked!" : "Request received"}</h2>
        <p className="mx-auto mt-3 max-w-md text-lg text-muted">{result.when}</p>
        <p className="mx-auto mt-4 max-w-md text-muted">
          {result.confirmed
            ? "A Google Calendar invite with your Meet link is on its way to your inbox. Alisa has it in her calendar too."
            : "Alisa will confirm your time shortly with a Google Meet invite by email."}
        </p>
        {result.meetLink && (
          <a href={result.meetLink} target="_blank" rel="noopener" className="btn-primary mt-8"><Video className="h-4 w-4" /> Open Google Meet link</a>
        )}
      </motion.div>
    );
  }

  return (
    <div className="overflow-clip rounded-[32px] border border-line bg-white shadow-[0_40px_80px_-50px_rgba(60,25,5,0.45)]">
      {/* steps */}
      <div className="flex items-center gap-2 border-b border-line px-6 py-4 text-sm sm:px-8">
        {["Date", "Time", "Details"].map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`grid h-7 w-7 place-items-center rounded-full text-xs font-bold transition ${step > i ? "bg-orange text-white" : "bg-sand text-muted"}`}>{i + 1}</span>
            <span className={`hidden sm:inline ${step === i + 1 ? "font-semibold" : "text-muted"}`}>{label}</span>
            {i < 2 && <span className="mx-1 h-px w-6 bg-line sm:w-10" />}
          </div>
        ))}
        <span className="ml-auto hidden items-center gap-1.5 text-xs text-muted md:flex"><Clock className="h-3.5 w-3.5" /> 1 hour · Google Meet</span>
      </div>

      <div className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease }}>
              <div className="rounded-2xl bg-peach-soft p-4">
                <p className="mb-2 text-sm font-semibold">Which timezone are you in?</p>
                <TimezoneSelect value={visitorTz} onChange={setVisitorTz} />
                <p className="mt-2 text-xs text-muted">We&apos;ve detected it automatically. Change it if you&apos;ll be somewhere else for the call. Times will be shown in this timezone.</p>
              </div>
              <h2 className="mt-7 font-display text-3xl font-medium">Pick a day</h2>
              <p className="mt-1 text-sm text-muted">Available weekdays over the next {maxDaysAhead} days.</p>
              <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {dates.map(({ iso, date: d }) => (
                  <button key={iso} type="button" onClick={() => { setDate(iso); setStep(2); }}
                    className={`rounded-2xl border px-2 py-3 text-center transition hover:border-orange hover:bg-peach-soft ${date === iso ? "border-orange bg-peach-soft" : "border-line"}`}>
                    <span className="block text-[11px] font-semibold tracking-wider uppercase text-muted">{d.toLocaleDateString("en-GB", { weekday: "short", timeZone: "UTC" })}</span>
                    <span className="block font-display text-2xl">{d.getUTCDate()}</span>
                    <span className="block text-xs text-muted">{d.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" })}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease }}>
              <button onClick={() => setStep(1)} className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Change day</button>
              <h2 className="mt-3 font-display text-3xl font-medium">Choose a time</h2>
              <div className="mt-3 max-w-md"><TimezoneSelect value={visitorTz} onChange={setVisitorTz} compact /></div>
              <p className="mt-2 text-xs text-muted">Times shown in {tzName(visitorTz)} time{!sameTz && ", with UAE time underneath"}.</p>
              {loadingSlots && (
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-busy="true" aria-label="Loading available times">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <div key={i} className={`shimmer rounded-xl ${sameTz ? "h-[50px]" : "h-[66px]"}`} />
                  ))}
                </div>
              )}
              {slots && slots.length === 0 && (
                <div className="mt-8 rounded-2xl bg-sand p-6 text-center">
                  <p className="font-medium">No times left on this day.</p>
                  <button onClick={() => setStep(1)} className="mt-2 text-sm font-semibold text-orange-deep hover:underline">Pick another day</button>
                </div>
              )}
              {slots && slots.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {slots.map((s) => (
                    <button key={s.start} type="button" onClick={() => { setSlot(s); setStep(3); }}
                      className={`rounded-xl border px-3 py-3 text-center transition hover:border-orange hover:bg-peach-soft ${slot?.start === s.start ? "border-orange bg-peach-soft" : "border-line"}`}>
                      <span className="block font-semibold">{t(s.start, visitorTz)}</span>
                      {!sameTz && <span className="block text-[11px] text-muted">{t(s.start, timezone)} UAE</span>}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {step === 3 && slot && (
            <motion.form key="s3" onSubmit={submit} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4, ease }}>
              <button type="button" onClick={() => setStep(2)} className="inline-flex items-center gap-1 text-sm font-medium text-muted hover:text-ink"><ArrowLeft className="h-4 w-4" /> Change time</button>
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-peach-soft p-4">
                <CalendarCheck2 className="h-6 w-6 shrink-0 text-orange" />
                <div className="text-sm">
                  <p className="font-semibold">{longDate(slot.start, visitorTz)} · {t(slot.start, visitorTz)}</p>
                  <p className="text-muted">Your time ({tzName(visitorTz)}) · 1-hour Google Meet with Alisa D&apos;Souza{!sameTz && ` · ${t(slot.start, timezone)} UAE time`}</p>
                </div>
              </div>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field label="Full name *"><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" autoComplete="name" /></Field>
                <Field label="Email *"><input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" autoComplete="email" /></Field>
                <Field label="Phone / WhatsApp"><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" autoComplete="tel" /></Field>
                <Field label="Company"><input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} className="input" autoComplete="organization" /></Field>
                <Field label="What would you like help with?" className="sm:col-span-2">
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} className="input">
                    <option value="">Select a service</option>
                    {serviceOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Anything Alisa should know?" className="sm:col-span-2">
                  <textarea rows={3} value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="input resize-none" placeholder="Your goals, timeline, markets..." />
                </Field>
                <input tabIndex={-1} autoComplete="off" aria-hidden className="hidden" value={form.company_website} onChange={(e) => setForm({ ...form, company_website: e.target.value })} />
              </div>
              {error && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error} <a href={site.whatsapp} className="underline"><span>Talk to <strong className="font-bold">ALISA PR</strong> on WhatsApp</span></a></p>}
              <button disabled={submitting} className="btn-primary mt-6 w-full !py-4 text-base disabled:opacity-60">
                {submitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <>Confirm booking <ArrowRight className="h-4 w-4" /></>}
              </button>
              <p className="mt-3 text-center text-xs text-muted">You&apos;ll get a Google Calendar invite with the Meet link by email.</p>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-sand/50 px-6 py-4 text-sm sm:px-8">
        <span className="text-muted">Prefer to chat first?</span>
        <a href={site.whatsapp} target="_blank" rel="noopener" className="inline-flex items-center gap-2 font-semibold"><WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp {site.phone}</a>
      </div>
    </div>
  );
}

function Field({ label, children, className = "" }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}
