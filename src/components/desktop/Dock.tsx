"use client";

import React, { useState, useCallback } from "react";
import { useDesktop } from "@/context/DesktopContext";
import DockIcon from "./DockIcon";
import { PORTFOLIO_OWNER } from "@/data/portfolioData";
import { AppId } from "@/types/desktop";

interface DockItemConfig {
  id?: AppId;
  label: string;
  iconText: string;
  gradient: string;
  badge?: string;
  isExternal?: boolean;
  externalUrl?: string;
}

const DOCK_ITEMS: DockItemConfig[] = [
  {
    id: "finder",
    label: "Finder",
    iconText: "📁",
    gradient: "from-blue-600 via-sky-500 to-cyan-400",
  },
  {
    id: "notes",
    label: "Notes",
    iconText: "📝",
    gradient: "from-amber-500 via-yellow-400 to-orange-400",
  },
  {
    id: "terminal",
    label: "Terminal",
    iconText: "💻",
    gradient: "from-slate-900 via-purple-950 to-indigo-900",
  },
  {
    id: "settings",
    label: "System Settings",
    iconText: "⚙️",
    gradient: "from-slate-700 via-slate-600 to-zinc-500",
  },
  {
    id: "preview",
    label: "Resume (Preview)",
    iconText: "📄",
    gradient: "from-red-600 via-rose-500 to-pink-500",
    badge: "PDF",
  },
  {
    id: "mail",
    label: "Mail (Contact)",
    iconText: "✉️",
    gradient: "from-sky-500 via-blue-600 to-indigo-600",
  },
];

export default function Dock() {
  const { windows, openApp } = useDesktop();
  const [hoverFraction, setHoverFraction] = useState<number | null>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width > 0) {
      setHoverFraction((e.clientX - rect.left) / rect.width);
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    setHoverFraction(null);
  }, []);

  const totalIcons = DOCK_ITEMS.length + 2; // Including 2 external icons

  // Pure mathematical scale based on normalized icon position (0 to 1)
  const getScale = (index: number) => {
    if (hoverFraction === null) return 1;
    const iconFraction = (index + 0.5) / totalIcons;
    const distanceInIcons = Math.abs(hoverFraction - iconFraction) * totalIcons;
    const radiusInIcons = 2.2; // Influence radius across 2.2 icon slots

    if (distanceInIcons > radiusInIcons) return 1;
    const factor = Math.cos((distanceInIcons / radiusInIcons) * (Math.PI / 2));
    return 1 + 0.38 * (factor * factor);
  };

  return (
    <nav aria-label="Application Dock" className="fixed bottom-2 inset-x-0 flex justify-center z-[9990] pointer-events-none select-none">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="pointer-events-auto h-[68px] px-3 pb-1 pt-1.5 rounded-2xl bg-slate-900/55 backdrop-blur-3xl border border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)] flex items-end gap-2.5 transition-all duration-150"
      >
        {/* Core macOS Applications */}
        {DOCK_ITEMS.map((item, index) => {
          const scale = getScale(index);
          const isOpen = item.id ? windows[item.id]?.isOpen : false;

          return (
            <DockIcon
              key={item.label}
              id={item.id}
              label={item.label}
              iconText={item.iconText}
              gradient={item.gradient}
              badge={item.badge}
              isOpen={isOpen}
              scale={scale}
              onClick={() => {
                if (item.id) openApp(item.id);
              }}
            />
          );
        })}

        {/* Separator Line */}
        <div className="w-[1px] h-9 bg-white/20 mx-0.5 mb-3 self-end" />

        {/* External Social / Links */}
        <DockIcon
          label="GitHub (@krishhsuri)"
          iconText="🐙"
          gradient="from-neutral-800 via-neutral-900 to-black"
          scale={getScale(DOCK_ITEMS.length)}
          onClick={() => window.open(PORTFOLIO_OWNER.github, "_blank")}
        />

        <DockIcon
          label="LinkedIn"
          iconText="💼"
          gradient="from-blue-700 via-blue-800 to-indigo-900"
          scale={getScale(DOCK_ITEMS.length + 1)}
          onClick={() => window.open(PORTFOLIO_OWNER.linkedin, "_blank")}
        />
      </div>
    </nav>
  );
}
