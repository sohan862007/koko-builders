"use client";

import { useState, useEffect } from "react";
import { Menu, X, Search, Sun, Moon, Star, Globe } from "lucide-react";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");
    const storedMode = localStorage.getItem("nexora-theme");
    if (storedMode) {
      setIsDarkMode(storedMode === "dark");
    } else if (prefersDark.matches) {
      setIsDarkMode(true);
    }

    const handleChange = (e: MediaQueryListEvent) => {
      setIsDarkMode(e.matches);
      localStorage.setItem("nexora-theme", e.matches ? "dark" : "light");
    };
    prefersDark.addEventListener("change", handleChange);
    return () => {
      prefersDark.removeEventListener("change", handleChange);
    };
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen);
  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const themeBgClass = isDarkMode ? "bg-[08090D]" : "bg-[F8FAFC]";
  const textClass = isDarkMode ? "text-[F0F2F5]" : "text-[1E293B]";
  const borderClass = isDarkMode ? "border-gray-700" : "border-gray-200";
  const bgClass = isDarkMode ? "bg-gray-900" : "white";
  const menuLinkColor = isDarkMode ? "text-[F0F2F5]" : "text-[1E293B]";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[var(--background)] transition-colors">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#A855F7] to-[#3B82F6] flex items-center justify-center">
            <Sun className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter">
            {isDarkMode ? "koko builders" : "koko builders"}
          </span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden p-2 rounded-lg hover:bg-[var(--border)] transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:block flex items-center gap-8">
          <a
            href="#about"
            className={`hover:text-[#A855F7] transition-colors ${isMenuOpen ? "block" : "hidden"} flex items-center gap-2`}
          >
            <Star className="w-5 h-5" /> About
          </a>
          <a
            href="#services"
            className={`hover-text-[#A855F7] transition-colors ${isMenuOpen ? "block" : "hidden"} flex items-center gap-2`}
          >
            <Globe className="w-5 h-5" /> Services
          </a>
          <a
            href="#projects"
            className={`hover-text-[#A855F7] transition-colors ${isMenuOpen ? "block" : "hidden"} flex items-center gap-2`}
          >
            <Star className="w-5 h-5" /> Projects
          </a>
          <a
            href="#dashboard"
            className={`hover-text-[#A855F7] transition-colors ${isMenuOpen ? "block" : "hidden"} flex items-center gap-2`}
          >
            <Star className="w-5 h-5" /> Dashboard
          </a>
          <a
            href="#pricing"
            className={`hover-text-[#A855F7] transition-colors ${isMenuOpen ? "block" : "hidden"} flex items-center gap-2`}
          >
            <Star className="w-5 h-5" /> Pricing
          </a>
          <a
            href="#contact"
            className={`hover-text-[#A855F7] transition-colors ${isMenuOpen ? "block" : "hidden"} flex items-center gap-2`}
          >
            <Star className="w-5 h-5" /> Contact
          </a>
          <button
            onClick={toggleTheme}
            className={`ml-4 rounded-full p-2 hover:bg-[var(--border)] transition-colors ${isMenuOpen ? "hidden" : ""}`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="fixed inset-0 z-40 bg-[08090D]/90 backdrop-blur-xl">
            <div className="max-w-md mx-auto py-16 flex flex-col gap-6">
              <a
                href="#about"
                className="text-2xl font-bold text-white hover:text-[#A855F7] transition-colors"
              >About</a>
              <a
                href="#services"
                className="text-2xl font-bold text-white hover:text-[#A855F7] transition-colors"
              >Services</a>
              <a
                href="#projects"
                className="text-2xl font-bold text-white hover:text-[#A855F7] transition-colors"
              >Projects</a>
              <a
                href="#dashboard"
                className="text-2xl font-bold text-white hover:text-[#A855F7] transition-colors"
              >Dashboard</a>
              <a
                href="#pricing"
                className="text-2xl font-bold text-white hover:text-[#A855F7] transition-colors"
              >Pricing</a>
              <a
                href="#contact"
                className="text-2xl font-bold text-white hover:text-[#A855F7] transition-colors"
              >Contact</a>
              <button
                onClick={toggleMenu}
                className="align-self-end text-white"
                aria-label="Close menu"
              >
                <X className="w-8 h-8" />
              </button>
            </div>
          </div>
        )}

        {/* Mobile Search */}
        {isSearchOpen && (
          <div className="fixed inset-0 z-40 bg-[08090D]/90 backdrop-blur-xl">
            <div className="max-w-md mx-auto py-12 px-4 flex flex-col gap-4">
              <input
                type="search"
                placeholder="Search..."
                className="w-full px-4 py-3 rounded-lg bg-[var(--border)] text-[#F0F2F5] focus:outline-none focus:ring-2 focus:ring-[#A855F7]"
                aria-label="Search"
              />
              <button
                onClick={toggleSearch}
                className="self-end text-gray-400"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}