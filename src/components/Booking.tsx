import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type InputHTMLAttributes,
  type PointerEvent,
  type ReactNode,
} from "react";
import logoImg from "../assets/logo.jpg";
import { DAY_NAMES, DAY_SHORT, gym, programs, type OpenWindow } from "../data/gym";
import { submitBooking } from "../lib/api";
import { fmtRange, istNow, upcomingDays, windowsFor } from "../lib/time";
import { cn } from "../utils/cn";
import { Arrow, EASE } from "./ui";

export type ClassPick = { id: string; n: number } | null;

type FormState = {
  name: string;
  phone: string;
  email: string;
  dateKey: string;
  slot: OpenWindow["label"];
  activity: string; // "gym" or a program id
};

type Errors = Partial<Record<"name" | "phone" | "email", string>>;
type Status = "idle" | "sending" | "done" | "failed";

/* ───────────────────────── The pass ───────────────────────── */

const BARS = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 1, 4, 2, 1, 3, 1, 2, 2, 1, 4, 1, 3];

function Ticket({
  name,
  date,
  session,
  activity,
  detail,
  booked,
}: {
  name: string;
  date: string;
  session: string;
  activity: string;
  detail: string;
  booked: boolean;
}) {
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 170, damping: 18 });
  const ry = useSpring(0, { stiffness: 170, damping: 18 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(0);
  const glare = useMotionTemplate`radial-gradient(360px circle at ${gx}% ${gy}%, rgba(255,255,255,.17), transparent 65%)`;

  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 18);
    rx.set((0.5 - py) * 14);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const settle = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <div
      role="img"
      aria-label={`Your visit enquiry pass. Guest: ${name || "not entered yet"}. ${date}, ${session}. ${activity}. ${
        booked ? "Submitted." : "Not submitted yet."
      }`}
      className="[perspective:1300px]"
      onPointerMove={tilt}
      onPointerLeave={settle}
    >
      <motion.div
        aria-hidden
        style={{ rotateX: rx, rotateY: ry }}
        className="relative mx-auto w-full max-w-[410px] text-bone drop-shadow-[0_36px_44px_rgba(11,10,9,.42)]"
      >
        {/* Body */}
        <div className="relative overflow-hidden rounded-t-2xl bg-ink p-6 pb-7 md:p-7">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <img src={logoImg} alt="" className="h-6 w-6 rounded-sm bg-white object-contain p-0.5" />
              <span className="font-display text-sm font-black uppercase [font-stretch:115%]">{gym.short}</span>
            </span>
            <span className="eyebrow text-bone/60">Visit enquiry</span>
          </div>

          <p className="display mt-7 text-[3.8rem] leading-[0.84]">
            Plan
            <br />
            <span className="text-ember">your visit</span>
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5">
            <div className="col-span-2">
              <dt className="eyebrow text-bone/55">Guest</dt>
              <dd
                className={cn(
                  "mt-1 truncate border-b border-dashed border-bone/25 pb-2 text-2xl font-semibold",
                  !name && "text-bone/30",
                )}
              >
                {name || "Your name"}
              </dd>
            </div>
            <div>
              <dt className="eyebrow text-bone/55">Date</dt>
              <dd className="mt-1 font-semibold">{date}</dd>
            </div>
            <div>
              <dt className="eyebrow text-bone/55">Hours</dt>
              <dd className="mt-1 font-semibold">{session}</dd>
            </div>
            <div className="col-span-2">
              <dt className="eyebrow text-bone/55">Interested in</dt>
              <dd className="mt-1 font-semibold">{activity}</dd>
              <dd className="text-sm text-bone/60">{detail}</dd>
            </div>
          </dl>

          <AnimatePresence>
            {booked && (
              <motion.div
                initial={{ scale: 2.6, opacity: 0, rotate: -28 }}
                animate={{ scale: 1, opacity: 1, rotate: -11 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 520, damping: 22, delay: 0.25 }}
                className="absolute bottom-5 right-5 rounded-md border-[3px] border-ember bg-ink/70 px-3 pb-1 pt-1.5 outline outline-1 outline-offset-2 outline-ember"
              >
                <span className="display text-4xl text-ember [font-stretch:90%]">Sent</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Perforation */}
        <div className="relative -my-px flex h-[26px]">
          <span className="w-3 bg-[radial-gradient(circle_at_0_50%,transparent_11.5px,var(--color-ink)_12px)]" />
          <span className="flex flex-1 items-center bg-ink">
            <span className="w-full border-t-2 border-dashed border-bone/25" />
          </span>
          <span className="w-3 bg-[radial-gradient(circle_at_100%_50%,transparent_11.5px,var(--color-ink)_12px)]" />
        </div>

        {/* Stub */}
        <div className="flex items-end justify-between gap-4 rounded-b-2xl bg-ink p-6 pt-5 md:px-7">
          <div>
            <p className="eyebrow text-bone/55">Location</p>
            <p className="mt-2 font-mono text-[0.65rem] uppercase leading-relaxed tracking-[0.12em] text-bone/80">
              {gym.address.line1}
              <br />
              {gym.address.line2}
            </p>
            <p className="mt-2 font-mono text-[0.62rem] text-ember">{gym.phone.label}</p>
          </div>
          <div className="flex h-16 items-stretch gap-[3px]">
            {BARS.map((w, i) => (
              <span key={i} className="bg-bone/85" style={{ width: w }} />
            ))}
          </div>
        </div>

        <motion.div className="pointer-events-none absolute inset-0 rounded-2xl" style={{ background: glare }} />
      </motion.div>
    </div>
  );
}

/* ───────────────────────── Form pieces ───────────────────────── */

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-4 flex items-center gap-3 text-lg font-semibold">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-ink font-mono text-xs font-medium text-bone">{n}</span>
        {title}
      </legend>
      {children}
    </fieldset>
  );
}

function ErrorNote({ id, children }: { id: string; children: ReactNode }) {
  return (
    <p id={id} role="alert" className="mt-2 inline-block bg-ink px-2.5 py-1 text-sm font-medium text-bone">
      {children}
    </p>
  );
}

function TextField({
  label,
  error,
  optional,
  className,
  ...input
}: { label: string; error?: string; optional?: boolean } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-semibold">
        {label}
        {optional && <span className="font-mono text-[0.62rem] font-medium uppercase tracking-wider opacity-70">Optional</span>}
      </label>
      <input
        id={id}
        className="field"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...input}
      />
      {error && <ErrorNote id={`${id}-error`}>{error}</ErrorNote>}
    </div>
  );
}

function Chip({
  name,
  checked,
  onChange,
  children,
  className,
  label,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <label className="relative block cursor-pointer">
      <input type="radio" name={name} checked={checked} onChange={onChange} aria-label={label} className="peer sr-only" />
      <span
        className={cn(
          "block rounded-md border-[1.5px] transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink",
          checked ? "border-ink bg-ink text-bone" : "border-ink/55 hover:border-ink hover:bg-ink/10",
          className,
        )}
      >
        {children}
      </span>
    </label>
  );
}

/* ───────────────────────── Section ───────────────────────── */

export function Booking({ pick }: { pick: ClassPick }) {
  const [now] = useState(() => istNow());
  const days = useMemo(() => upcomingDays(now, 12), [now]);

  const [form, setForm] = useState<FormState>(() => ({
    name: "",
    phone: "",
    email: "",
    dateKey: days[0].key,
    slot: windowsFor(days[0], now)[0]?.label ?? "Full Day",
    activity: programs[0].id,
  }));
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgX = useTransform(scrollYProgress, [0, 1], ["6%", "-30%"]);

  const day = days.find((d) => d.key === form.dateKey) ?? days[0];
  const windows = windowsFor(day, now);
  const win = windows.find((w) => w.label === form.slot) ?? windows[0];
  const chosen = programs.find((p) => p.id === form.activity) ?? programs[0];

  const update = (patch: Partial<FormState>) => {
    setForm((prev) => {
      const next = { ...prev, ...patch };
      const d = days.find((x) => x.key === next.dateKey) ?? days[0];
      const ws = windowsFor(d, now);
      const w = ws.find((x) => x.label === next.slot) ?? ws[0];
      return { ...next, slot: w?.label ?? "Full Day" };
    });
    setErrors((prev) => {
      const next = { ...prev };
      for (const key of Object.keys(patch)) delete next[key as keyof Errors];
      return next;
    });
  };

  useEffect(() => {
    if (!pick) return;
    const prog = programs.find((p) => p.id === pick.id);
    if (!prog) return;
    setForm((prev) => ({ ...prev, activity: prog.id }));
    setStatus((s) => (s === "done" ? "idle" : s));
  }, [pick]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const found: Errors = {};
    const email = form.email.trim();
    const digits = form.phone.replace(/\D/g, "");
    if (form.name.trim().length < 2) found.name = "Tell us your name.";
    if (digits.length < 10 || digits.length > 13) found.phone = "Enter a phone number we can reach you on.";
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "That email doesn't look right.";

    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await submitBooking({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: email || null,
        date: day.key,
        session: win.label,
        activity: form.activity,
        ageGroup: "18+",
        parentalConsent: false,
        fitToExercise: true,
      });
      setStatus("done");
      requestAnimationFrame(() => sectionRef.current?.scrollIntoView({ block: "start" }));
    } catch {
      setStatus("failed");
    }
  };

  const resetForm = () => {
    setStatus("idle");
    setForm((prev) => ({ ...prev, name: "", phone: "", email: "" }));
  };

  const firstName = form.name.trim().split(/\s+/)[0];
  const sessionLabel = win ? fmtRange(win.start, win.end) : "Confirm by phone";

  return (
    <section id="free-pass" ref={sectionRef} className="on-ember relative isolate overflow-clip bg-ember text-ink">
      <motion.p
        aria-hidden
        className="display pointer-events-none absolute -top-[3vw] left-0 -z-10 whitespace-nowrap text-[36vw] leading-none text-ink/[0.07] [font-stretch:150%]"
        style={{ x: bgX }}
      >
        Visit us
      </motion.p>

      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20">
          {/* Left: pitch + form */}
          <div className="min-w-0">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="inline-block h-px w-8 bg-ink" />
              Visit &amp; enquiry
            </p>
            <h2 className="display mt-5 text-[clamp(2.5rem,8.6vw,8.6rem)]">
              Come see the <span className="text-chalk">floor.</span>
            </h2>

            <AnimatePresence mode="wait" initial={false}>
              {status === "done" ? (
                <motion.div
                  key="done"
                  role="status"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  className="mt-10 max-w-xl"
                >
                  <p className="text-2xl font-semibold leading-snug md:text-3xl">
                    Enquiry noted{firstName ? `, ${firstName}` : ""}. See you {day.isToday ? "today" : `on ${DAY_NAMES[day.day]}`}.
                  </p>
                  <p className="mt-4 text-lg leading-relaxed">
                    You selected <strong>{day.long}</strong> ({sessionLabel}) for <strong>{chosen.name}</strong>. Please
                    confirm membership fees, class timings, and trial availability directly with us by call or WhatsApp.
                  </p>

                  <div className="mt-8 grid gap-6 border-t-2 border-ink pt-6 sm:grid-cols-2">
                    <div>
                      <p className="eyebrow">Contact</p>
                      <p className="mt-3 font-medium leading-relaxed">
                        {gym.phone.label}
                        <br />
                        {gym.email.label}
                      </p>
                    </div>
                    <div>
                      <p className="eyebrow">Find us</p>
                      <p className="mt-3 font-medium leading-relaxed">
                        {gym.address.line1}
                        <br />
                        {gym.address.line2}
                      </p>
                    </div>
                  </div>

                  <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                    <a href={gym.whatsapp.href} target="_blank" rel="noreferrer" className="btn btn-dark">
                      WhatsApp us <Arrow />
                    </a>
                    <button type="button" onClick={resetForm} className="link-line">
                      Send another enquiry
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="mt-6 max-w-xl text-lg leading-relaxed md:text-xl">
                    Pick a day (Monday–Saturday) and let us know what you're interested in, or call{" "}
                    <a href={gym.phone.href} className="font-semibold underline underline-offset-4">
                      {gym.phone.label}
                    </a>{" "}
                    to confirm fees and timings.
                  </p>

                  <form ref={formRef} noValidate onSubmit={onSubmit} className="mt-12 space-y-11">
                    <Step n={1} title="Your details">
                      <div className="grid gap-5 sm:grid-cols-2">
                        <TextField
                          label="Name"
                          name="name"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => update({ name: e.target.value })}
                          error={errors.name}
                          maxLength={60}
                        />
                        <TextField
                          label="Phone"
                          name="phone"
                          type="tel"
                          inputMode="tel"
                          autoComplete="tel"
                          placeholder="+91"
                          value={form.phone}
                          onChange={(e) => update({ phone: e.target.value })}
                          error={errors.phone}
                          maxLength={20}
                        />
                        <TextField
                          className="sm:col-span-2"
                          label="Email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          optional
                          value={form.email}
                          onChange={(e) => update({ email: e.target.value })}
                          error={errors.email}
                          maxLength={120}
                        />
                      </div>
                    </Step>

                    <Step n={2} title="Which day? (Closed Sundays)">
                      <div className="grid grid-cols-6 gap-1.5">
                        {days.map((d) => (
                          <Chip
                            key={d.key}
                            name="date"
                            label={d.long}
                            checked={d.key === form.dateKey}
                            onChange={() => update({ dateKey: d.key })}
                            className="flex flex-col items-center gap-1 px-0 py-2.5"
                          >
                            <span className="font-mono text-[0.56rem] font-medium uppercase tracking-wider">
                              {d.isToday ? "Today" : DAY_SHORT[d.day]}
                            </span>
                            <span className="display text-2xl leading-none [font-stretch:82%]">{d.dateNum}</span>
                          </Chip>
                        ))}
                      </div>
                      <p className="mt-3 font-mono text-xs" aria-live="polite">
                        {day.long} · {sessionLabel}
                      </p>
                    </Step>

                    <Step n={3} title="What are you interested in?">
                      <div className="flex flex-wrap gap-2">
                        {programs.map((p) => (
                          <Chip
                            key={p.id}
                            name="activity"
                            checked={form.activity === p.id}
                            onChange={() => update({ activity: p.id })}
                            className="px-4 py-3"
                          >
                            <span className="block font-semibold">{p.name}</span>
                            <span className="block font-mono text-xs opacity-80">{p.category}</span>
                          </Chip>
                        ))}
                      </div>
                    </Step>

                    <div>
                      {status === "failed" && (
                        <p role="alert" className="mb-5 max-w-lg bg-ink px-4 py-3 font-medium text-bone">
                          Couldn't submit right now. Call or WhatsApp us on {gym.whatsapp.label}.
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                        <button type="submit" disabled={status === "sending"} className="btn btn-dark">
                          {status === "sending" ? "Sending…" : "Send visit enquiry"} <Arrow />
                        </button>
                      </div>
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: the live pass */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Ticket
              name={form.name.trim()}
              date={day.short}
              session={sessionLabel}
              activity={chosen.name}
              detail={chosen.category}
              booked={status === "done"}
            />
            <ul className="mx-auto mt-9 grid max-w-[410px] gap-2.5 text-sm font-medium">
              {[
                `Owner: ${gym.owner}`,
                "Unisex gym · Crossfit · Zumba · Sauna",
                "Wheelchair-accessible car parking",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check aria-hidden className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
