"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#060810]/90 backdrop-blur-xl border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-8">
        {/* ── Logo ── */}
        <Link href="/" className="flex items-center gap-1 mr-auto group">
          <span className="font-display text-xl font-bold text-[#00E5FF] tracking-tight group-hover:opacity-90 transition-opacity">
            Data
          </span>
          <span className="font-display text-xl font-bold text-white tracking-tight">
            Lens
          </span>
        </Link>

        {/* ── Desktop Links ── */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.filter((l) => l.label !== "Home").map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-[#00E5FF] bg-[#00E5FF]/10"
                    : "text-gray-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        {/* ── CTA Buttons ── */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-medium text-gray-300 border border-white/10 rounded-lg hover:border-white/20 hover:text-white transition-all duration-200"
          >
            Sign In
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 text-sm font-bold bg-[#00E5FF] text-[#060810] rounded-lg hover:bg-[#00C8E0] transition-all duration-200 shadow-lg shadow-[#00E5FF]/10"
          >
            Get Started
          </Link>
        </div>

        {/* ── Mobile Hamburger ── */}
        <button
          className="lg:hidden p-2 text-gray-300 hover:text-white transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle mobile menu"
        >
          <div className="flex flex-col gap-1.5 w-5">
            <span
              className={`block h-px bg-current transition-all duration-300 origin-center ${
                menuOpen ? "rotate-45 translate-y-[6px]" : ""
              }`}
            />
            <span
              className={`block h-px bg-current transition-all duration-300 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block h-px bg-current transition-all duration-300 origin-center ${
                menuOpen ? "-rotate-45 -translate-y-[6px]" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* ── Mobile Menu Dropdown ── */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#0A0D1A]/95 backdrop-blur-xl border-b border-white/[0.06] px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "text-[#00E5FF] bg-[#00E5FF]/08"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="flex gap-3 pt-3 mt-1 border-t border-white/[0.06]">
            <Link
              href="/contact"
              className="flex-1 py-2.5 text-sm font-medium text-center text-gray-300 border border-white/10 rounded-lg"
            >
              Sign In
            </Link>
            <Link
              href="/contact"
              className="flex-1 py-2.5 text-sm font-bold text-center bg-[#00E5FF] text-[#060810] rounded-lg"
            >
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
