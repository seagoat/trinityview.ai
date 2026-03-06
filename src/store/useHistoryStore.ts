import { create } from 'zustand';
import { TimelineViewState } from '@/types/history';

interface HistoryStore extends TimelineViewState {
  isPlaying: boolean;
  playbackSpeed: number; // years per second
  setCurrentYear: (year: number) => void;
  setSelectedEventId: (id: string | null) => void;
  setZoomLevel: (level: number) => void;
  setIsPlaying: (playing: boolean) => void;
  setPlaybackSpeed: (speed: number) => void;
}

export const useHistoryStore = create<HistoryStore>((set) => ({
  currentYear: 1776, // Start with USA for testing
  zoomLevel: 1,
  selectedEventId: null,
  isPlaying: false,
  playbackSpeed: 5, // 5 years per step

  setCurrentYear: (year) => set({ currentYear: Math.round(year) }),
  setSelectedEventId: (id) => set({ selectedEventId: id }),
  setZoomLevel: (level) => set({ zoomLevel: Math.max(0.1, Math.min(10, level)) }),
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),
}));
