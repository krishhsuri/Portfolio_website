"use client";

import React, { createContext, useContext, useState, useCallback, useRef, ReactNode } from "react";
import { AppId, WallpaperId, WindowPosition, WindowSize, WindowState } from "@/types/desktop";

interface DesktopContextType {
  windows: Record<AppId, WindowState>;
  activeWindowId: AppId | null;
  wallpaper: WallpaperId;
  soundEnabled: boolean;
  openApp: (id: AppId) => void;
  closeApp: (id: AppId) => void;
  minimizeApp: (id: AppId) => void;
  toggleMaximizeApp: (id: AppId) => void;
  focusApp: (id: AppId) => void;
  updateWindowPos: (id: AppId, pos: WindowPosition) => void;
  updateWindowSize: (id: AppId, size: WindowSize) => void;
  setWallpaper: (id: WallpaperId) => void;
  setSoundEnabled: (enabled: boolean) => void;
}

const INITIAL_WINDOWS: Record<AppId, WindowState> = {
  finder: {
    id: "finder",
    title: "Finder",
    icon: "📁",
    isOpen: true,
    isMinimized: false,
    isMaximized: false,
    position: { x: 60, y: 50 },
    size: { width: 920, height: 580 },
    zIndex: 10,
  },
  notes: {
    id: "notes",
    title: "Notes",
    icon: "📝",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 120, y: 70 },
    size: { width: 840, height: 540 },
    zIndex: 11,
  },
  terminal: {
    id: "terminal",
    title: "Terminal",
    icon: "💻",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 180, y: 100 },
    size: { width: 740, height: 460 },
    zIndex: 12,
  },
  settings: {
    id: "settings",
    title: "System Settings",
    icon: "⚙️",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 220, y: 90 },
    size: { width: 680, height: 500 },
    zIndex: 13,
  },
  preview: {
    id: "preview",
    title: "Preview — Resume",
    icon: "📄",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 140, y: 60 },
    size: { width: 750, height: 600 },
    zIndex: 14,
  },
  mail: {
    id: "mail",
    title: "Mail",
    icon: "✉️",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    position: { x: 240, y: 110 },
    size: { width: 680, height: 500 },
    zIndex: 15,
  },
};

const DesktopContext = createContext<DesktopContextType | undefined>(undefined);

export function DesktopProvider({ children }: { children: ReactNode }) {
  const [windows, setWindows] = useState<Record<AppId, WindowState>>(INITIAL_WINDOWS);
  const [activeWindowId, setActiveWindowId] = useState<AppId | null>("finder");
  const [wallpaper, setWallpaper] = useState<WallpaperId>("sonoma");
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const maxZIndexRef = useRef<number>(20);

  const focusApp = useCallback((id: AppId) => {
    setActiveWindowId(id);
    maxZIndexRef.current += 1;
    const nextZ = maxZIndexRef.current;
    setWindows((prevWindows) => ({
      ...prevWindows,
      [id]: {
        ...prevWindows[id],
        isMinimized: false,
        zIndex: nextZ,
      },
    }));
  }, []);

  const openApp = useCallback(
    (id: AppId) => {
      maxZIndexRef.current += 1;
      const nextZ = maxZIndexRef.current;
      setWindows((prevWindows) => ({
        ...prevWindows,
        [id]: {
          ...prevWindows[id],
          isOpen: true,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
      setActiveWindowId(id);
    },
    []
  );

  const closeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isOpen: false,
        isMinimized: false,
      },
    }));
    setActiveWindowId((current) => {
      if (current === id) {
        // Find remaining open windows
        return null;
      }
      return current;
    });
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMinimized: true,
      },
    }));
    setActiveWindowId((current) => (current === id ? null : current));
  }, []);

  const toggleMaximizeApp = useCallback((id: AppId) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        isMaximized: !prev[id].isMaximized,
      },
    }));
  }, []);

  const updateWindowPos = useCallback((id: AppId, pos: WindowPosition) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        position: pos,
      },
    }));
  }, []);

  const updateWindowSize = useCallback((id: AppId, size: WindowSize) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        size,
      },
    }));
  }, []);

  return (
    <DesktopContext.Provider
      value={{
        windows,
        activeWindowId,
        wallpaper,
        soundEnabled,
        openApp,
        closeApp,
        minimizeApp,
        toggleMaximizeApp,
        focusApp,
        updateWindowPos,
        updateWindowSize,
        setWallpaper,
        setSoundEnabled,
      }}
    >
      {children}
    </DesktopContext.Provider>
  );
}

export function useDesktop() {
  const context = useContext(DesktopContext);
  if (!context) {
    throw new Error("useDesktop must be used within a DesktopProvider");
  }
  return context;
}
