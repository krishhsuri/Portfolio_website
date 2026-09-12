"use client";

import React, { useState } from "react";
import { AppId } from "@/types/desktop";

interface DockIconProps {
  id?: AppId;
  label: string;
  iconText: string;
  gradient: string;
  badge?: string;
  isOpen?: boolean;
  scale?: number;
  onClick: () => void;
}

export default function DockIcon({
  label,
  iconText,
  gradient,
  badge,
  isOpen = false,
  scale = 1,
  onClick,
}: DockIconProps) {
  const [isBouncing, setIsBouncing] = useState(false);

  const handleClick = () => {
    setIsBouncing(true);
    onClick();
    setTimeout(() => setIsBouncing(false), 800);
  };

  // Base icon dimensions 50px scaled by dynamic factor
  const baseSize = 50;
  const currentSize = baseSize * scale;

  return (
    <div className="relative group flex flex-col items-center justify-end">
      {/* Frosted Tooltip */}
      <div className="absolute -top-9 opacity-0 group-hover:opacity-100 transition-all duration-150 pointer-events-none z-50 transform -translate-y-1 group-hover:translate-y-0">
        <div className="px-2.5 py-1 rounded-md bg-slate-900/90 backdrop-blur-xl border border-white/15 text-[11px] font-medium text-white shadow-xl whitespace-nowrap">
          {label}
        </div>
      </div>

      {/* Interactive Icon Box */}
      <button
        type="button"
        onClick={handleClick}
        style={{
          width: `${currentSize}px`,
          height: `${currentSize}px`,
          transformOrigin: "bottom center",
        }}
        className={`rounded-2xl bg-gradient-to-tr ${gradient} border border-white/20 shadow-lg flex items-center justify-center text-2xl transition-all duration-75 hover:brightness-110 active:scale-95 focus:outline-none relative ${
          isBouncing ? "animate-bounce" : ""
        }`}
        aria-label={label}
      >
        <span className="select-none pointer-events-none drop-shadow-md">{iconText}</span>

        {badge && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-tight shadow">
            {badge}
          </span>
        )}
      </button>

      {/* Running App Indicator Dot */}
      <div className="h-1.5 flex items-center justify-center mt-1">
        <span
          className={`w-1 h-1 rounded-full transition-opacity duration-200 ${
            isOpen ? "bg-white/80 opacity-100" : "opacity-0"
          }`}
        />
      </div>
    </div>
  );
}
