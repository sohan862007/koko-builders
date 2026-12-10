"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Mail } from "lucide-react";
import { Logo } from "./ui/logo";

const siteLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#estimate", label: "Cost estimator" },
  { href: "#pricing", label: "Guide pricing" },
  { href: "#contact", label: "Contact" },
];

const serviceLinks = [
  "Extensions & loft conversions",
  "New builds",
  "Full renovations",
  "Kitchens & bathrooms",
  "Groundworks & foundations",
  "Commercial fit-out",
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return;
    setSubscribed(true);
    setEmail("");
    window.setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-ink-950">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-brand-600/10 to-transparent"
        aria-hidden="true"
      />

      <div className="container-x pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr]">
          <div>
            <Logo size="md" />
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-fog-400">
              A family-run construction firm in west London. Extensions, loft
              conversions, renovations and new builds — fixed-price quotes,
              directly employed trades, finished properly.
            </p>

            <div className="mt-6 flex flex-col gap-2">
              <a
                href="mailto:shadulbaba123456@gmail.com"
                className="group inline-flex w-fit min-h-[36px] items-center gap-2.5 text-[13px] text-fog-200 transition-colors hover:text-brand-300"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-fog-300 transition-colors group-hover:border-white/25 group-hover:text-fog-100">
                  <Mail className="h-4 w-4" />
                </span>
                shadulbaba123456@gmail.com
              </a>
              <span className="text-[11.5px] text-fog-500">
                Mon–Fri, 7:30am–5:30pm
              </span>
            </div>
          </div>

          <nav aria-label="Site">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-fog-500">
              Site
            </h3>
            <ul className="mt-3 space-y-0.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="flex min-h-[26px] items-center text-[13px] text-fog-300 transition-colors hover:text-fog-100"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-fog-500">
              Services
            </h3>
            <ul className="mt-3 space-y-0.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="flex min-h-[26px] items-center text-[13px] text-fog-300 transition-colors hover:text-fog-100"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-fog-500">
              Get in touch
            </h3>

            <address className="mt-4 space-y-0.5 text-[13px] not-italic leading-relaxed text-fog-300">
              <p>66 St. Leonards Gardens</p>
              <p>Hounslow, Greater London</p>
              <p>TW5 9DH</p>
              <p>United Kingdom</p>
            </address>

            <a
              href="mailto:shadulbaba123456@gmail.com"
              className="mt-3 inline-flex min-h-[26px] items-center gap-1.5 break-all text-[13px] text-fog-200 transition-colors hover:text-brand-300"
            >
              shadulbaba123456@gmail.com
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
            </a>

            <form onSubmit={handleSubscribe} className="mt-6">
              <label
                htmlFor="newsletter"
                className="block text-[11px] text-fog-500"
              >
                Monthly site notes — projects, costs, planning
              </label>
              <div className="mt-2 flex gap-2">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@email.co.uk"
                  className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-[12.5px] text-fog-100 outline-none transition-colors placeholder:text-fog-500 focus:border-brand-400/60"
                />
                <button
                  type="submit"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fog-100 text-ink-950 transition-colors hover:bg-white"
                  aria-label="Subscribe to the newsletter"
                >
                  {subscribed ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p
                className={`mt-2 text-[11px] text-emerald-400 transition-opacity duration-300 ${
                  subscribed ? "opacity-100" : "opacity-0"
                }`}
                role="status"
              >
                You are on the list. See you next month.
              </p>
            </form>
          </div>
        </div>

        {/* giant wordmark */}
        <div className="mt-16 select-none border-t border-white/[0.06] pt-10">
          <p
            aria-hidden="true"
            className="bg-gradient-to-b from-white/[0.18] via-white/[0.10] to-white/[0.02] bg-clip-text text-center text-[clamp(2.5rem,11vw,9rem)] font-semibold leading-none tracking-tightest text-transparent"
          >
            koko
            <span className="font-serif italic"> builders</span>
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row">
          <p className="text-[11.5px] text-fog-500">
            © 2026 koko builders. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <p className="text-[11.5px] text-fog-500">
              Family-run builders in west London
            </p>
            <a
              href="#home"
              className="group inline-flex items-center gap-1.5 text-[11.5px] text-fog-400 transition-colors hover:text-fog-100"
            >
              Back to top
              <span className="grid h-6 w-6 place-items-center rounded-full border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/25">
                <ArrowUp className="h-3 w-3" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
