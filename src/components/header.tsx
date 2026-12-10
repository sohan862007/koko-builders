"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { Logo } from "./ui/logo";

const NAV_LINKS = [
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#estimate", label: "Estimate" },
  { href: "#pricing", label: "Pricing" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const height =
        document.documentElement.scrollHeight - window.innerHeight || 1;
      setProgress(Math.min(y / height, 1));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["services", "projects", "estimate", "pricing", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* scroll progress */}
      <div
        className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-brand-500 via-brand-300 to-aqua transition-opacity duration-300"
        style={{ transform: `scaleX(${progress})`, opacity: progress > 0.01 ? 1 : 0 }}
        aria-hidden="true"
      />

      <div
        className={`container-x transition-all duration-500 ${
          scrolled ? "pt-3" : "pt-4 sm:pt-6"
        }`}
      >
        <div
          className={`flex h-14 items-center justify-between rounded-full px-3.5 transition-all duration-500 sm:px-5 ${
            scrolled
              ? "glass border border-white/10 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.95)]"
              : "border border-transparent"
          }`}
        >
          <Logo />

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 ${
                    isActive
                      ? "text-fog-100"
                      : "text-fog-400 hover:text-fog-100"
                  }`}
                >
                  {isActive ? (
                    <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.05]" />
                  ) : null}
                  <span className="relative">{link.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#contact"
              className="group hidden items-center gap-1.5 rounded-full bg-fog-100 px-5 py-2.5 text-[13px] font-medium text-ink-950 transition-all duration-300 hover:bg-white hover:shadow-[0_0_40px_-8px_rgba(255,255,255,0.45)] sm:inline-flex"
            >
              Get a quote
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-fog-100 transition-colors hover:bg-white/[0.07] md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 top-0 z-40 md:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-ink-950/95 backdrop-blur-xl transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div className="relative flex h-full flex-col px-6 pb-10 pt-28">
          <nav className="flex flex-col" aria-label="Mobile">
            {[...NAV_LINKS, { href: "#contact", label: "Contact" }].map(
              (link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center justify-between border-b border-white/[0.07] py-5 transition-all duration-500 ${
                    open
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                  style={{ transitionDelay: `${80 + index * 55}ms` }}
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-serif text-xs italic text-fog-500">
                      0{index + 1}
                    </span>
                    <span className="text-3xl font-medium tracking-tight text-fog-100">
                      {link.label}
                    </span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-fog-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-400" />
                </a>
              )
            )}
          </nav>

          <div className="mt-auto space-y-4">
            <a
              href="mailto:bommaramshiva77@gmail.com"
              className="flex items-center gap-2 text-sm text-fog-400"
            >
              <Phone className="h-4 w-4" />
              bommaramshiva77@gmail.com
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn btn-primary w-full"
            >
              Get a free quote
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
