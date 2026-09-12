"use client";

import React, { useState, useEffect } from "react";
import { useDesktop } from "@/context/DesktopContext";
import { Wifi, Battery, Search, Sliders, Volume2, VolumeX } from "lucide-react";
import { PORTFOLIO_OWNER } from "@/data/portfolioData";

export default function MenuBar() {
  const { activeWindowId, windows, openApp, soundEnabled, setSoundEnabled } = useDesktop();
  const [currentTime, setCurrentTime] = useState<string>("");
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        weekday: "short",
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      };
      setCurrentTime(now.toLocaleString("en-US", options).replace(/,/g, ""));
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeTitle = activeWindowId ? windows[activeWindowId]?.title : "Finder";

  return (
    <header className="fixed top-0 inset-x-0 h-7 z-[9999] bg-slate-900/60 backdrop-blur-2xl border-b border-white/10 px-3 flex items-center justify-between text-xs font-medium text-slate-200 select-none shadow-sm">
      {/* Left Menu Items */}
      <div className="flex items-center gap-1 sm:gap-3">
        {/* Apple Logo */}
        <div className="relative">
          <button
            onClick={() => setAppleMenuOpen(!appleMenuOpen)}
            className="px-1.5 py-0.5 rounded hover:bg-white/15 transition-colors cursor-default text-white font-bold text-sm leading-none"
            aria-label="Apple Menu"
          >
            
          </button>

          {/* Apple Dropdown */}
          {appleMenuOpen && (
            <div
              className="absolute left-0 top-7 w-56 bg-slate-900/90 backdrop-blur-2xl border border-white/15 rounded-xl shadow-2xl p-1.5 z-50 text-xs text-slate-200"
              onClick={() => setAppleMenuOpen(false)}
            >
              <div
                onClick={() => openApp("settings")}
                className="px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-lg cursor-default flex items-center justify-between"
              >
                <span>About This Developer</span>
                <span className="text-[10px] text-slate-400">⌘I</span>
              </div>
              <div
                onClick={() => openApp("settings")}
                className="px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-lg cursor-default"
              >
                System Settings...
              </div>
              <div className="h-[1px] bg-white/10 my-1"></div>
              <div
                onClick={() => openApp("preview")}
                className="px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-lg cursor-default"
              >
                Inspect Resume.pdf
              </div>
              <div
                onClick={() => openApp("terminal")}
                className="px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-lg cursor-default"
              >
                Launch Developer Terminal
              </div>
              <div className="h-[1px] bg-white/10 my-1"></div>
              <div
                onClick={() => window.open(PORTFOLIO_OWNER.github, "_blank")}
                className="px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-lg cursor-default"
              >
                Visit GitHub (@krishhsuri)
              </div>
              <div
                onClick={() => window.open(PORTFOLIO_OWNER.linkedin, "_blank")}
                className="px-3 py-1.5 hover:bg-blue-600 hover:text-white rounded-lg cursor-default"
              >
                Connect on LinkedIn
              </div>
            </div>
          )}
        </div>

        {/* Active Application Title */}
        <span className="font-bold text-white tracking-wide cursor-default px-1.5">
          {activeTitle}
        </span>

        {/* Standard App Menu Options */}
        <div className="hidden md:flex items-center gap-1 text-slate-300">
          <span className="px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-default">
            File
          </span>
          <span className="px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-default">
            Edit
          </span>
          <span className="px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-default">
            View
          </span>
          <span className="px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-default">
            Window
          </span>
          <span className="px-2 py-0.5 rounded hover:bg-white/10 transition-colors cursor-default">
            Help
          </span>
        </div>
      </div>

      {/* Right Menu Status Bar */}
      <div className="flex items-center gap-2 sm:gap-3 text-slate-300 text-xs">
        {/* Status Chip */}
        <div className="hidden lg:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[11px] font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>WorldQuant BRAIN Consultant</span>
        </div>

        {/* Sound Toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-1 rounded hover:bg-white/10 transition-colors cursor-default text-slate-300 hover:text-white"
          title={soundEnabled ? "Mute Sound Effects" : "Enable Sound Effects"}
        >
          {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
        </button>

        {/* WiFi Icon */}
        <div className="p-1 hover:bg-white/10 rounded transition-colors cursor-default">
          <Wifi size={13} className="text-slate-200" />
        </div>

        {/* Battery */}
        <div className="flex items-center gap-1 hover:bg-white/10 px-1 py-0.5 rounded transition-colors cursor-default">
          <span className="text-[11px] font-medium">100%</span>
          <Battery size={15} className="text-slate-200" />
        </div>

        {/* Spotlight Search (⌘K trigger) */}
        <button
          onClick={() => openApp("finder")}
          className="p-1 hover:bg-white/10 rounded transition-colors cursor-default text-slate-200 hover:text-white"
          title="Search Work (⌘K)"
        >
          <Search size={13} />
        </button>

        {/* Control Center Toggle */}
        <div className="relative">
          <button
            onClick={() => setControlCenterOpen(!controlCenterOpen)}
            className="p-1 hover:bg-white/10 rounded transition-colors cursor-default text-slate-200 hover:text-white"
            title="Control Center"
          >
            <Sliders size={13} />
          </button>

          {/* Control Center Dropdown */}
          {controlCenterOpen && (
            <div
              className="absolute right-0 top-7 w-64 bg-slate-900/90 backdrop-blur-2xl border border-white/15 rounded-2xl shadow-2xl p-3.5 z-50 text-xs text-slate-200 space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="font-semibold text-white flex justify-between items-center border-b border-white/10 pb-2">
                <span>Control Center</span>
                <span className="text-[10px] text-slate-400 font-mono">KrishOS 26</span>
              </div>

              {/* Status card */}
              <div className="bg-slate-800/60 rounded-xl p-2.5 border border-white/10 space-y-1">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Candidate Status</div>
                <div className="text-white font-medium">Open to Remote & Relocation</div>
                <div className="text-[11px] text-emerald-400">Available for Immediate Roles</div>
              </div>

              {/* Quick Toggles */}
              <div className="grid grid-cols-2 gap-2">
                <div
                  onClick={() => openApp("settings")}
                  className="bg-slate-800/60 hover:bg-slate-700/60 rounded-xl p-2 border border-white/10 cursor-default flex flex-col items-center justify-center gap-1 transition-colors"
                >
                  <span className="text-base">🎨</span>
                  <span className="text-[11px] text-white">Wallpapers</span>
                </div>
                <div
                  onClick={() => openApp("preview")}
                  className="bg-slate-800/60 hover:bg-slate-700/60 rounded-xl p-2 border border-white/10 cursor-default flex flex-col items-center justify-center gap-1 transition-colors"
                >
                  <span className="text-base">📄</span>
                  <span className="text-[11px] text-white">Resume PDF</span>
                </div>
              </div>

              <div className="pt-1 text-center">
                <button
                  onClick={() => setControlCenterOpen(false)}
                  className="text-[11px] text-blue-400 hover:underline"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Live Clock */}
        <span className="font-medium tracking-tight text-white/90 pl-1 cursor-default">
          {currentTime || "Sun Sep 12 4:40 PM"}
        </span>
      </div>
    </header>
  );
}
