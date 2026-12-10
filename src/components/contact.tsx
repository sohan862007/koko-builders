"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { Reveal } from "./ui/reveal";

type Fields = {
  name: string;
  email: string;
  postcode: string;
  projectType: string;
  budget: string;
  message: string;
};

type Status = "idle" | "submitting" | "success";

const initialFields: Fields = {
  name: "",
  email: "",
  postcode: "",
  projectType: "",
  budget: "",
  message: "",
};

const projectTypes = [
  "House extension",
  "Loft conversion",
  "Full renovation",
  "New build",
  "Kitchen or bathroom",
  "Commercial fit-out",
  "Something else",
];

const budgets = [
  "Under £25k",
  "£25k – £75k",
  "£75k – £150k",
  "£150k+",
  "Not sure yet",
];

function validate(fields: Fields) {
  const errors: Partial<Record<keyof Fields, string>> = {};

  if (fields.name.trim().length < 2) {
    errors.name = "Please tell us your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!/^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$/.test(fields.postcode.trim())) {
    errors.postcode = "Enter a valid UK postcode, e.g. TW5 9DH.";
  }
  if (!fields.projectType) {
    errors.projectType = "Pick the closest option.";
  }
  if (fields.message.trim().length < 20) {
    errors.message = "A little more detail helps — at least 20 characters.";
  }

  return errors;
}

export default function ContactSection() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("bommaramshiva77@gmail.com");
    } catch {
      // Clipboard access can be blocked; the mail link below still works.
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  const update = (key: keyof Fields, value: string) => {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => {
      if (!current[key]) return current;
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(fields);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      return;
    }

    setStatus("submitting");
    window.setTimeout(() => setStatus("success"), 1100);
  };

  return (
    <section
      id="contact"
      className="relative scroll-mt-28 overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 grid-lines mask-radial opacity-40" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[520px] rounded-full bg-brand-600/15 blur-[120px]" />
        <div className="absolute -right-32 top-10 h-[360px] w-[360px] rounded-full bg-aqua/10 blur-[110px]" />
      </div>

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* left column */}
          <div>
            <Reveal>
              <span className="eyebrow">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Book a survey
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="mt-6 text-balance text-4xl font-semibold leading-[1.02] tracking-tightest text-fog-100 sm:text-5xl">
                Tell us what you want to{" "}
                <span className="font-serif italic text-fog-300">build</span>.
              </h2>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-5 max-w-md text-pretty text-[15px] leading-relaxed text-fog-400">
                Send a few details and we will reply within one working day with
                next steps, a rough budget band and a date to visit the property.
                Surveys are free and there is no obligation to book.
              </p>
            </Reveal>

            <div className="mt-10 space-y-3">
              <Reveal delay={200}>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="group flex w-full items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 text-left transition-colors hover:border-white/20 hover:bg-white/[0.04]"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-brand-300">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="flex-1">
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-fog-500">
                      Email
                    </span>
                    <span className="mt-1 block text-sm text-fog-100">
                      bommaramshiva77@gmail.com
                    </span>
                    <span
                      className="mt-1 block text-[11px] text-fog-500"
                      aria-live="polite"
                    >
                      {copied ? "Copied to clipboard" : "Click to copy"}
                    </span>
                  </span>
                  <span
                    className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-300 ${
                      copied
                        ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                        : "border-white/10 bg-white/[0.03] text-fog-400 group-hover:border-white/25 group-hover:text-fog-100"
                    }`}
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </span>
                </button>
              </Reveal>

              <Reveal delay={240}>
                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-brand-300">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                      Office address
                    </p>
                    <address className="mt-1 text-sm not-italic leading-relaxed text-fog-200">
                      66 St. Leonards Gardens
                      <br />
                      Hounslow, Greater London
                      <br />
                      TW5 9DH, United Kingdom
                    </address>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <div className="flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-brand-300">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.18em] text-fog-500">
                      On site &amp; in the office
                    </p>
                    <p className="mt-1 text-sm text-fog-200">
                      Mon–Fri, 7:30am–5:30pm · Sat by arrangement
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={320}>
              <div className="mt-8 flex items-center gap-3">
                <a
                  href="mailto:bommaramshiva77@gmail.com?subject=Project%20enquiry"
                  className="inline-flex items-center gap-2 text-[13px] text-fog-400 transition-colors hover:text-fog-100"
                >
                  <span className="link-underline">Or email us directly</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* form */}
          <Reveal delay={140}>
            <div className="relative rounded-[28px] border border-white/[0.08] bg-ink-900/60 p-6 shadow-card backdrop-blur-xl sm:p-8">
              <div className="absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent" />

              {status === "success" ? (
                <div
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                    <Check className="h-7 w-7" />
                  </span>
                  <h3 className="mt-6 text-2xl font-medium tracking-tight text-fog-100">
                    Thanks{fields.name ? `, ${fields.name.split(" ")[0]}` : ""}.
                  </h3>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-fog-400">
                    Your enquiry is with us. We will reply to{" "}
                    <span className="text-fog-200">{fields.email}</span> within one
                    working day — usually sooner.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFields(initialFields);
                      setErrors({});
                      setStatus("idle");
                    }}
                    className="btn btn-ghost mt-8"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-medium text-fog-100">
                      Project enquiry
                    </h3>
                    <span className="text-[11px] text-fog-500">
                      Takes about 2 minutes
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-fog-500"
                      >
                        Your name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={fields.name}
                        onChange={(e) => update("name", e.target.value)}
                        placeholder="Alex Taylor"
                        className={`field ${errors.name ? "field-error" : ""}`}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "name-error" : undefined}
                      />
                      {errors.name ? (
                        <p id="name-error" role="alert" className="mt-1.5 text-[11.5px] text-red-400">
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-fog-500"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={fields.email}
                        onChange={(e) => update("email", e.target.value)}
                        placeholder="alex@email.co.uk"
                        className={`field ${errors.email ? "field-error" : ""}`}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "email-error" : undefined}
                      />
                      {errors.email ? (
                        <p id="email-error" role="alert" className="mt-1.5 text-[11.5px] text-red-400">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="postcode"
                        className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-fog-500"
                      >
                        Property postcode *
                      </label>
                      <input
                        id="postcode"
                        name="postcode"
                        type="text"
                        autoComplete="postal-code"
                        value={fields.postcode}
                        onChange={(e) => update("postcode", e.target.value)}
                        placeholder="TW5 9DH"
                        className={`field ${errors.postcode ? "field-error" : ""}`}
                        aria-invalid={Boolean(errors.postcode)}
                        aria-describedby={
                          errors.postcode ? "postcode-error" : undefined
                        }
                      />
                      {errors.postcode ? (
                        <p id="postcode-error" role="alert" className="mt-1.5 text-[11.5px] text-red-400">
                          {errors.postcode}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="projectType"
                        className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-fog-500"
                      >
                        Project type *
                      </label>
                      <div className="relative">
                        <select
                          id="projectType"
                          name="projectType"
                          value={fields.projectType}
                          onChange={(e) => update("projectType", e.target.value)}
                          className={`field appearance-none pr-10 ${
                            errors.projectType ? "field-error" : ""
                          }`}
                          aria-invalid={Boolean(errors.projectType)}
                          aria-describedby={
                            errors.projectType ? "projectType-error" : undefined
                          }
                        >
                          <option value="" className="bg-ink-900">
                            Select one
                          </option>
                          {projectTypes.map((type) => (
                            <option key={type} value={type} className="bg-ink-900">
                              {type}
                            </option>
                          ))}
                        </select>
                        <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-fog-500">
                          <svg
                            className="h-4 w-4"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            aria-hidden="true"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </span>
                      </div>
                      {errors.projectType ? (
                        <p
                          id="projectType-error"
                          role="alert"
                          className="mt-1.5 text-[11.5px] text-red-400"
                        >
                          {errors.projectType}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="mb-1.5 block text-[11px] uppercase tracking-[0.14em] text-fog-500"
                    >
                      Budget
                    </label>
                    <div className="relative">
                      <select
                        id="budget"
                        name="budget"
                        value={fields.budget}
                        onChange={(e) => update("budget", e.target.value)}
                        className="field appearance-none pr-10"
                      >
                        <option value="" className="bg-ink-900">
                          Select a range
                        </option>
                        {budgets.map((budget) => (
                          <option key={budget} value={budget} className="bg-ink-900">
                            {budget}
                          </option>
                        ))}
                      </select>
                      <span className="pointer-events-none absolute inset-y-0 right-4 grid place-items-center text-fog-500">
                        <svg
                          className="h-4 w-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          aria-hidden="true"
                        >
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between">
                      <label
                        htmlFor="message"
                        className="block text-[11px] uppercase tracking-[0.14em] text-fog-500"
                      >
                        Project details *
                      </label>
                      <span className="text-[11px] tabular-nums text-fog-500">
                        {fields.message.length}/600
                      </span>
                    </div>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      maxLength={600}
                      value={fields.message}
                      onChange={(e) => update("message", e.target.value)}
                      placeholder="The property, the rooms involved, what you want to change, and any deadlines (planning, a sale, a baby on the way)."
                      className={`field resize-none ${errors.message ? "field-error" : ""}`}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "message-error" : undefined}
                    />
                    {errors.message ? (
                      <p id="message-error" role="alert" className="mt-1.5 text-[11.5px] text-red-400">
                        {errors.message}
                      </p>
                    ) : null}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Request a site visit
                        <Send className="h-4 w-4" />
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] leading-relaxed text-fog-500">
                    By sending this you agree to be contacted about your enquiry.
                    We never share your details.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
