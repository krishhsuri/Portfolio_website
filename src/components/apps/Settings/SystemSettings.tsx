"use client";

import React, { useState } from "react";
import { useDesktop } from "@/context/DesktopContext";
import { WALLPAPERS, PORTFOLIO_OWNER } from "@/data/portfolioData";
import { WallpaperId } from "@/types/desktop";
import { Monitor, Info, Volume2, Cpu, HardDrive } from "lucide-react";

type SettingsTab = "wallpaper" | "about" | "sound";

export default function SystemSettings() {
  const { wallpaper, setWallpaper, soundEnabled, setSoundEnabled } = useDesktop();
  const [activeTab, setActiveTab] = useState<SettingsTab>("wallpaper");

  return (
    <div className="flex h-full w-full overflow-hidden select-none text-xs text-slate-200">
      {/* 1. Left Sidebar */}
      <div className="w-48 border-r border-white/10 bg-slate-950/60 p-3 space-y-1 shrink-0">
        <div className="px-2 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
          Settings
        </div>

        <button
          onClick={() => setActiveTab("wallpaper")}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-default ${
            activeTab === "wallpaper"
              ? "bg-blue-600 text-white font-medium"
              : "hover:bg-white/10 text-slate-300"
          }`}
        >
          <Monitor size={14} className="text-cyan-400" />
          <span>Wallpaper</span>
        </button>

        <button
          onClick={() => setActiveTab("about")}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-default ${
            activeTab === "about"
              ? "bg-blue-600 text-white font-medium"
              : "hover:bg-white/10 text-slate-300"
          }`}
        >
          <Info size={14} className="text-blue-400" />
          <span>About This Mac</span>
        </button>

        <button
          onClick={() => setActiveTab("sound")}
          className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left transition-colors cursor-default ${
            activeTab === "sound"
              ? "bg-blue-600 text-white font-medium"
              : "hover:bg-white/10 text-slate-300"
          }`}
        >
          <Volume2 size={14} className="text-amber-400" />
          <span>Sound & Haptics</span>
        </button>
      </div>

      {/* 2. Right Settings Content Pane */}
      <div className="flex-1 p-6 overflow-y-auto bg-slate-900/40">
        {activeTab === "wallpaper" && (
          <div className="space-y-4 max-w-lg">
            <div>
              <h3 className="text-base font-bold text-white">Desktop Wallpapers</h3>
              <p className="text-slate-400 text-xs mt-0.5">
                Select a high-resolution dark desktop background.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              {WALLPAPERS.map((w) => {
                const isSelected = wallpaper === w.id;
                return (
                  <div
                    key={w.id}
                    onClick={() => setWallpaper(w.id as WallpaperId)}
                    className={`p-2.5 rounded-xl border transition-all cursor-default flex flex-col gap-2 ${
                      isSelected
                        ? "bg-blue-600/20 border-blue-500 shadow-md ring-2 ring-blue-500/30"
                        : "bg-slate-950/60 hover:bg-slate-800/60 border-white/10"
                    }`}
                  >
                    <div
                      style={{ background: w.backgroundStyle }}
                      className="w-full h-20 rounded-lg shadow-inner border border-white/10"
                    />
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-white text-xs">{w.name}</span>
                      {isSelected && <span className="text-[10px] text-blue-400 font-bold">Active</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "about" && (
          <div className="space-y-5 max-w-lg">
            <div className="flex items-center gap-4 border-b border-white/10 pb-5">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-slate-700 via-slate-800 to-zinc-600 flex items-center justify-center text-3xl shadow-lg border border-white/20">
                
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">KrishOS</h3>
                <div className="text-xs text-slate-400">Version 2026.09 (Build 26A400)</div>
                <div className="text-xs text-blue-400 font-mono mt-0.5">Krish Suri Workstation</div>
              </div>
            </div>

            <div className="space-y-3 bg-slate-950/60 p-4 rounded-xl border border-white/10 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 flex items-center gap-2">
                  <Cpu size={14} className="text-cyan-400" />
                  <span>Chip</span>
                </span>
                <span className="text-white font-medium">Apple M3 Max (Systems & Neural Engine)</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400 flex items-center gap-2">
                  <HardDrive size={14} className="text-emerald-400" />
                  <span>Memory</span>
                </span>
                <span className="text-white font-medium">36 GB Unified Memory</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400">ATRISI Monorepo</span>
                <span className="text-white font-mono">713 Commits / 901 Files</span>
              </div>

              <div className="flex justify-between items-center py-1 border-b border-white/5">
                <span className="text-slate-400">WorldQuant BRAIN</span>
                <span className="text-white font-mono">Official Consultant (40+ Models)</span>
              </div>

              <div className="flex justify-between items-center py-1">
                <span className="text-slate-400">Matchbook Engine</span>
                <span className="text-white font-mono">50 Rust / 63 Python Tests Passing</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 font-mono">
              Designed by {PORTFOLIO_OWNER.name} in {PORTFOLIO_OWNER.location}. Open to Relocation & Remote.
            </div>
          </div>
        )}

        {activeTab === "sound" && (
          <div className="space-y-4 max-w-lg">
            <div>
              <h3 className="text-base font-bold text-white">Sound Effects</h3>
              <p className="text-slate-400 text-xs mt-0.5">
                Configure user interface audio feedback.
              </p>
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-white/10 flex items-center justify-between">
              <div>
                <div className="text-white font-medium">Play user interface sound effects</div>
                <div className="text-[11px] text-slate-400">Subtle click & window open feedback</div>
              </div>
              <input
                type="checkbox"
                checked={soundEnabled}
                onChange={(e) => setSoundEnabled(e.target.checked)}
                className="w-4 h-4 accent-blue-600 rounded cursor-pointer"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
