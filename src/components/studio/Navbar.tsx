"use client";

import React, { useState, useEffect } from "react";
import { Terminal as TerminalIcon, Github, Linkedin, FileText, Menu, X } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolioData";

interface NavbarProps {
  onOpenTerminal: () => void;
}

export default function Navbar({ onOpenTerminal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Systems", href: "#spectrum" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Summary", href: "#summary" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 py-3 sm:py-4 transition-all duration-200">
      <nav
        aria-label="Main Navigation"
        className={`w-full max-w-5xl flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full border transition-all duration-300 ${
          scrolled
            ? "bg-[#FAF7F2]/90 backdrop-blur-xl border-stone-300/80 shadow-[0_8px_30px_rgba(40,25,10,0.06)]"
            : "bg-[#FAF7F2]/60 backdrop-blur-md border-stone-200/60"
        }`}
      >
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 border border-orange-400/40 flex items-center justify-center text-xs font-mono font-bold text-white shadow-sm group-hover:scale-105 transition-transform">
            KS
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-stone-900 tracking-tight leading-tight group-hover:text-orange-600 transition-colors">
              Krish Suri
            </span>
            <span className="text-[10px] font-mono text-stone-500 hidden sm:inline leading-none">
              Software & AI/ML Systems
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 text-xs font-medium text-stone-600">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="px-3 py-1.5 rounded-lg hover:text-stone-900 hover:bg-stone-200/50 transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Controls & External Links */}
        <div className="flex items-center gap-2">
          {/* Status Indicator Pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 border border-orange-200/80 text-[11px] text-orange-800 font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            <span>Open to Roles</span>
          </div>

          {/* Interactive Terminal Trigger */}
          <button
            onClick={onOpenTerminal}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 border border-stone-300/80 text-xs font-mono text-stone-800 hover:text-orange-700 transition-all shadow-sm group"
            title="Open Interactive Terminal (Cmd+K / Ctrl+K)"
          >
            <TerminalIcon size={13} className="text-orange-600 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Terminal</span>
            <kbd className="hidden sm:inline-block text-[9px] bg-white px-1.5 py-0.5 rounded text-stone-500 border border-stone-300 font-sans">
              ⌘K
            </kbd>
          </button>

          {/* Social Links */}
          <div className="hidden sm:flex items-center gap-1 border-l border-stone-300/80 pl-2">
            <a
              href={PORTFOLIO_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 rounded-lg transition-colors"
              aria-label="GitHub Profile"
            >
              <Github size={16} />
            </a>
            <a
              href={PORTFOLIO_OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 rounded-lg transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={16} />
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-stone-600 hover:text-stone-900 rounded-lg"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="absolute top-16 inset-x-4 bg-[#FAF7F2]/95 backdrop-blur-2xl border border-stone-300 rounded-2xl p-4 shadow-2xl flex flex-col gap-3 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-medium text-stone-800 hover:text-orange-600 px-3 py-2 rounded-lg hover:bg-stone-200/50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 border-t border-stone-200 flex justify-between items-center px-1">
            <div className="flex items-center gap-2">
              <a
                href={PORTFOLIO_OWNER.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-600 hover:text-stone-900 p-1"
              >
                <Github size={18} />
              </a>
              <a
                href={PORTFOLIO_OWNER.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-stone-600 hover:text-stone-900 p-1"
              >
                <Linkedin size={18} />
              </a>
            </div>
            <a
              href="/resume.pdf"
              download="Krish_Suri_Resume.pdf"
              className="flex items-center gap-1 text-xs text-orange-600 font-mono font-medium"
            >
              <FileText size={14} /> Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
