"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { navLinks, personalInfo } from "../../data/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      // Detect active section
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#030d14]/95 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_4px_30px_rgba(0,200,255,0.06)]"
          : "bg-[#030d14]/60 backdrop-blur-md border-b border-white/5"
      }`}
    >
      {/* Top glow line */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="#hero"
          className="group font-mono text-lg font-bold tracking-widest text-cyan-400 hover:text-cyan-300 transition-colors"
        >
          <span className="text-slate-500 group-hover:text-slate-400 transition-colors">&lt;</span>
          {personalInfo.name.split(" ")[0]}
          <span className="text-slate-500 group-hover:text-slate-400 transition-colors"> /&gt;</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className={`relative font-mono text-sm px-4 py-2 rounded-lg transition-all duration-300 group ${
                    isActive
                      ? "text-cyan-300 bg-cyan-500/10"
                      : "text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/5"
                  }`}
                >
                  <span className="text-cyan-600/70 text-xs mr-0.5">0{idx + 1}.</span>
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(0,200,255,0.8)]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <a
          href={`mailto:${personalInfo.email}`}
          className="hidden md:inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/40 text-cyan-400 text-sm font-mono rounded-lg hover:from-cyan-500/20 hover:to-blue-500/20 hover:border-cyan-400/60 hover:shadow-[0_0_20px_rgba(0,200,255,0.15)] transition-all duration-300"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          Hire Me
        </a>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2 rounded-lg hover:bg-cyan-500/10 transition-all"
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-cyan-400 transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-cyan-400 transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-cyan-400 transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-400 ${
          menuOpen ? "max-h-96 border-b border-cyan-500/10" : "max-h-0"
        } bg-[#030d14]/98 backdrop-blur-xl`}
      >
        <ul className="flex flex-col px-6 py-5 gap-1">
          {navLinks.map((link, idx) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 font-mono text-sm px-4 py-3 rounded-lg transition-all ${
                    isActive ? "text-cyan-300 bg-cyan-500/10" : "text-slate-400 hover:text-cyan-300 hover:bg-cyan-500/5"
                  }`}
                >
                  <span className="text-cyan-600 text-xs">0{idx + 1}.</span>
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li className="mt-3">
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex items-center gap-2 px-4 py-3 border border-cyan-500/40 text-cyan-400 text-sm font-mono rounded-lg hover:bg-cyan-500/10 transition-all"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Hire Me
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
