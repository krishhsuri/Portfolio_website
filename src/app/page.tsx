"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/studio/Navbar";
import Hero from "@/components/studio/Hero";
import EngineeringSpectrum from "@/components/studio/EngineeringSpectrum";
import SystemsBento from "@/components/studio/SystemsBento";
import ExperienceTimeline from "@/components/studio/ExperienceTimeline";
import ResumeSection from "@/components/studio/ResumeSection";
import Footer from "@/components/studio/Footer";
import TerminalDrawer from "@/components/studio/TerminalDrawer";

export default function Home() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  // Global keyboard shortcut: Cmd+K or Ctrl+K opens Terminal Console
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF7F2] text-stone-900 flex flex-col selection:bg-orange-500/20 selection:text-orange-950">
      {/* Floating Frosted Glass Header */}
      <Navbar onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Hero Section with Telemetry Ticker */}
      <Hero onOpenTerminal={() => setTerminalOpen(true)} />

      {/* Engineering Spectrum (What I Build & Solve) */}
      <EngineeringSpectrum />

      {/* Projects (Bento Grid) */}
      <SystemsBento />

      {/* Work Experience */}
      <ExperienceTimeline />

      {/* Resume Document Viewer & Print/Download */}
      <ResumeSection />

      {/* Minimalist Studio Footer */}
      <Footer />

      {/* Interactive Engineering Terminal Console */}
      <TerminalDrawer
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
      />
    </main>
  );
}
