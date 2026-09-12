"use client";

import React, { useRef, useState, useEffect, useCallback, ReactNode } from "react";
import { AppId } from "@/types/desktop";
import { useDesktop } from "@/context/DesktopContext";

interface WindowFrameProps {
  id: AppId;
  children: ReactNode;
}

export default function WindowFrame({ id, children }: WindowFrameProps) {
  const {
    windows,
    activeWindowId,
    focusApp,
    closeApp,
    minimizeApp,
    toggleMaximizeApp,
    updateWindowPos,
  } = useDesktop();

  const windowState = windows[id];
  const windowRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; winX: number; winY: number }>({
    mouseX: 0,
    mouseY: 0,
    winX: 0,
    winY: 0,
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(typeof window !== "undefined" && window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const isActive = activeWindowId === id;

  const handleMouseDownTitleBar = (e: React.MouseEvent) => {
    if (e.button !== 0 || windowState.isMaximized || isMobile) return;
    focusApp(id);
    setIsDragging(true);
    dragStartRef.current = {
      mouseX: e.clientX,
      mouseY: e.clientY,
      winX: windowState.position.x,
      winY: windowState.position.y,
    };
  };

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || windowState.isMaximized || isMobile) return;
      const deltaX = e.clientX - dragStartRef.current.mouseX;
      const deltaY = e.clientY - dragStartRef.current.mouseY;

      const newX = Math.max(10, Math.min(window.innerWidth - 200, dragStartRef.current.winX + deltaX));
      const newY = Math.max(32, Math.min(window.innerHeight - 100, dragStartRef.current.winY + deltaY));

      updateWindowPos(id, { x: newX, y: newY });
    },
    [isDragging, windowState.isMaximized, isMobile, id, updateWindowPos]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      return () => {
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  if (!windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  const windowStyles: React.CSSProperties = isMobile
    ? {
        position: "fixed",
        top: 36,
        left: 8,
        right: 8,
        width: "calc(100vw - 16px)",
        height: "calc(100dvh - 120px)",
        zIndex: windowState.zIndex,
      }
    : windowState.isMaximized
    ? {
        position: "fixed",
        top: 28,
        left: 0,
        right: 0,
        bottom: 72,
        width: "100vw",
        height: "calc(100vh - 100px)",
        zIndex: windowState.zIndex,
      }
    : {
        position: "absolute",
        top: windowState.position.y,
        left: windowState.position.x,
        width: windowState.size.width,
        height: windowState.size.height,
        maxWidth: "calc(100vw - 20px)",
        maxHeight: "calc(100vh - 100px)",
        zIndex: windowState.zIndex,
      };

  return (
    <div
      ref={windowRef}
      onMouseDown={() => focusApp(id)}
      style={windowStyles}
      className={`rounded-2xl flex flex-col overflow-hidden transition-all duration-150 select-none ${
        isActive
          ? "shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.2)] bg-slate-900/85 backdrop-blur-3xl"
          : "shadow-[0_12px_36px_-12px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.08)] bg-slate-900/75 backdrop-blur-2xl opacity-95"
      }`}
    >
      {/* Title Bar */}
      <div
        onMouseDown={handleMouseDownTitleBar}
        className={`h-9 px-3.5 flex items-center justify-between border-b border-white/10 cursor-grab ${
          isDragging ? "cursor-grabbing" : ""
        } ${isActive ? "bg-slate-900/60" : "bg-slate-900/40"}`}
      >
        {/* macOS Traffic Light Controls */}
        <div className="flex items-center gap-2 group/traffic">
          {/* Close / Red */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              closeApp(id);
            }}
            className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e] flex items-center justify-center text-[8px] text-black font-bold focus:outline-none"
            aria-label="Close"
          >
            <span className="opacity-0 group-hover/traffic:opacity-100 transition-opacity">✕</span>
          </button>

          {/* Minimize / Yellow */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              minimizeApp(id);
            }}
            className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123] flex items-center justify-center text-[8px] text-black font-bold focus:outline-none"
            aria-label="Minimize"
          >
            <span className="opacity-0 group-hover/traffic:opacity-100 transition-opacity">−</span>
          </button>

          {/* Maximize / Green */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeApp(id);
            }}
            className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29] flex items-center justify-center text-[8px] text-black font-bold focus:outline-none"
            aria-label="Zoom"
          >
            <span className="opacity-0 group-hover/traffic:opacity-100 transition-opacity">+</span>
          </button>
        </div>

        {/* Window Title */}
        <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-300">
          <span>{windowState.icon}</span>
          <span className="truncate max-w-[220px] sm:max-w-[360px]">{windowState.title}</span>
        </div>

        {/* Spacer to balance traffic lights */}
        <div className="w-12"></div>
      </div>

      {/* Window Body Container */}
      <div className="flex-1 overflow-auto text-slate-100 relative bg-slate-950/40">
        {children}
      </div>
    </div>
  );
}
