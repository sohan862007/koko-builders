"use client";

import { useState } from "react";
import { Globe, Link } from "lucide-react";

export function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterSuccess(true);

    setTimeout(() => {
      setNewsletterSuccess(false);
      setNewsletterEmail("");
    }, 3000);
  };

  return (
    <footer className="bg-[08090D] border-t border-[2A2D3A]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* Top Row: Logo + Nav */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-12">
          {/* Logo Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-[#F0F2F5]">NEXORA</span>
            </div>

            <p className="text-[var(--muted)] text-sm leading-relaxed">
              We craft digital experiences that push the boundaries of technology, design, and imagination.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white font-medium mb-4">Quick Links</h4>
            <nav className="space-y-3">
              <a
                href="#"
                className="hover:text-[#A855F7] transition-colors"
              >Home</a>
              <a
                href="#about"
                className="hover-text-[#A855F7] transition-colors"
              >About</a>
              <a
                href="#services"
                className="hover-text-[#A855F7] transition-colors"
              >Services</a>
              <a
                href="#projects"
                className="hover-text-[#A855F7] transition-colors"
              >Projects</a>
              <a
                href="#dashboard"
                className="hover-text-[#A855F7] transition-colors"
              >Dashboard</a>
            </nav>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white font-medium mb-4">Services</h4>
            <nav className="space-y-3">
              <a
                href="#"
                className="hover-text-[#A855F7] transition-colors"
              >AI & Machine Learning</a>
              <a
                href="#"
                className="hover-text-[#A855F7] transition-colors"
              >Web Development</a>
              <a
                href="#"
                className="hover-text-[#A855F7] transition-colors"
              >App Development</a>
              <a
                href="#"
                className="hover-text-[#A855F7] transition-colors"
              >UI/UX Design</a>
              <a
                href="#"
                className="hover-text-[#A855F7] transition-colors"
              >Cloud Solutions</a>
              <a
                href="#"
                className="hover-text-[#A855F7] transition-colors"
              >Digital Automation</a>
            </nav>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-medium mb-4">Contact</h4>
            <nav className="space-y-3">
              <a
                href="mailto:hello@nexora.co.uk"
                className="hover-text-[#A855F7] transition-colors"
              >hello@nexora.co.uk</a>
            </nav>
          </div>
        </div>

        {/* Bottom Row: Social + Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12 border-t border-[2A2D3A] pb-8">
          {/* Social Media */}
          <div>
            <h4 className="text-white font-medium mb-4">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-purple)] transition-colors"
              >
                <Link className="w-5 h-5 text-[#8B95A8]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-purple)] transition-colors"
              >
                <Link className="w-5 h-5 text-[#8B95A8]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-purple)] transition-colors"
              >
                <Link className="w-5 h-5 text-[#8B95A8]" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[var(--border)] flex items-center justify-center hover:bg-[var(--accent-purple)] transition-colors"
              >
                <Link className="w-5 h-5 text-[#8B95A8]" />
              </a>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h4 className="text-white font-medium mb-4">Newsletter</h4>
            <p className="text-[var(--muted)] text-sm mb-4">
              Get weekly insights on AI, design, and digital innovation delivered to your inbox.
            </p>
            <form
              onSubmit={handleNewsletterSubmit}
              className="flex gap-3"
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email"
                className="
                  flex-1 px-4 py-3 rounded-lg bg-[var(--border)]
                  text-[#F0F2F5] placeholder-[#8B95A8] focus:outline-none focus:ring-2 focus:ring-[#A855F7]
                "
                required
              />
              <button
                type="submit"
                className="
                  px-5 py-3 rounded-full bg-[#A855F7] text-white font-medium transition-all hover:opacity-90
                "
              >
                Subscribe
              </button>
            </form>
            {newsletterSuccess && (
              <p className="mt-3 text-green-400 text-sm">Thank you for subscribing!</p>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-12 border-t border-[2A2D3A] text-center text-[var(--muted)]">
          <p className="text-sm">
            2026 koko builders. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}