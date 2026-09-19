export type AppId = 'finder' | 'notes' | 'terminal' | 'settings' | 'preview' | 'mail';

export type WallpaperId = 'sonoma' | 'sequoia' | 'nebula' | 'midnight';

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export interface WindowState {
  id: AppId;
  title: string;
  icon: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  position: WindowPosition;
  size: WindowSize;
  zIndex: number;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'systems' | 'fintech' | 'ai';
  statusBadge?: string;
  isPrivate?: boolean;
  icon: string;
  tech: string[];
  metrics: string[];
  challenge: string;
  architecture: string;
  outcomes: string;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge?: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface NoteItem {
  id: string;
  title: string;
  date: string;
  category: string;
  snippet: string;
  content: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
  color: string;
}

export interface WallpaperOption {
  id: WallpaperId;
  name: string;
  previewGradient: string;
  backgroundStyle: string;
}
