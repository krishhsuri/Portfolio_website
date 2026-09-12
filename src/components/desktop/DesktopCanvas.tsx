"use client";

import React, { useState } from "react";
import { useDesktop } from "@/context/DesktopContext";
import { WALLPAPERS } from "@/data/portfolioData";
import { AppId } from "@/types/desktop";

interface DesktopShortcut {
  id: AppId;
  label: string;
  iconText: string;
  badge?: string;
  color: string;
}

const SHORTCUTS: DesktopShortcut[] = [
  { id: "finder", label: "Projects", iconText: "📁", color: "from-blue-500/30 to-sky-600/30" },
  { id: "notes", label: "Notes", iconText: "📝", color: "from-amber-500/30 to-yellow-600/30" },
  { id: "terminal", label: "AI Terminal", iconText: "💻", color: "from-purple-500/30 to-indigo-600/30" },
  { id: "preview", label: "Resume.pdf", iconText: "📄", badge: "PDF", color: "from-red-500/30 to-rose-600/30" },
  { id: "settings", label: "Settings", iconText: "⚙️", color: "from-slate-600/30 to-slate-850/30" },
  { id: "mail", label: "Contact", iconText: "✉️", color: "from-cyan-500/30 to-blue-600/30" },
];

export default function DesktopCanvas({ children }: { children?: React.ReactNode }) {
  const { wallpaper, openApp } = useDesktop();
  const [selectedIcon, setSelectedIcon] = useState<AppId | null>(null);

  const currentWallpaper =
    WALLPAPERS.find((w) => w.id === wallpaper) || WALLPAPERS[0];

  return (
    <div
      onClick={() => setSelectedIcon(null)}
      className="relative w-screen h-screen overflow-hidden select-none transition-all duration-700"
      style={{
        background: currentWallpaper.backgroundStyle,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Subtle Grid / Texture Overlay for Mac Vibrancy */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)] pointer-events-none" />

      {/* Desktop Shortcut Icons (Arranged along the right side or left side like Mac) */}
      <div className="absolute top-12 left-6 flex flex-col gap-5 z-0 hidden sm:flex">
        {SHORTCUTS.map((shortcut) => {
          const isSelected = selectedIcon === shortcut.id;
          return (
            <div
              key={shortcut.id}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIcon(shortcut.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                openApp(shortcut.id);
              }}
              className={`flex flex-col items-center gap-1.5 p-2 rounded-xl cursor-default transition-all w-20 text-center ${
                isSelected
                  ? "bg-blue-600/30 border border-blue-400/40 backdrop-blur-md shadow-lg"
                  : "hover:bg-white/10 hover:backdrop-blur-sm border border-transparent"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${shortcut.color} border border-white/20 flex items-center justify-center text-2xl shadow-md transition-transform hover:scale-105 relative`}
              >
                <span>{shortcut.iconText}</span>
                {shortcut.badge && (
                  <span className="absolute -top-1.5 -right-1.5 bg-red-600 text-white text-[9px] font-bold px-1 rounded-full uppercase tracking-tighter">
                    {shortcut.badge}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] px-1.5 py-0.5 rounded leading-tight">
                {shortcut.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Windows Layer */}
      {children}
    </div>
  );
}
