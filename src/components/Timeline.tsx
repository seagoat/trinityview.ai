"use client";

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useHistoryStore } from '@/store/useHistoryStore';
import { mockEvents } from '@/data/mockEvents';
import { ZoomIn, ZoomOut, Target, Play, Pause, RotateCcw } from 'lucide-react';

const START_YEAR = -3000;
const END_YEAR = 2100;

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentYear = useHistoryStore(state => state.currentYear);
  const zoomLevel = useHistoryStore(state => state.zoomLevel);
  const selectedEventId = useHistoryStore(state => state.selectedEventId);
  const isPlaying = useHistoryStore(state => state.isPlaying);
  const playbackSpeed = useHistoryStore(state => state.playbackSpeed);

  const setCurrentYear = useHistoryStore(state => state.setCurrentYear);
  const setZoomLevel = useHistoryStore(state => state.setZoomLevel);
  const setSelectedEventId = useHistoryStore(state => state.setSelectedEventId);
  const setIsPlaying = useHistoryStore(state => state.setIsPlaying);
  const setPlaybackSpeed = useHistoryStore(state => state.setPlaybackSpeed);

  const [isDragging, setIsDragging] = useState(false);

  // Helper: Year to Pixel
  const getX = useCallback((year: number) => (year - START_YEAR) * zoomLevel, [zoomLevel]);
  // Helper: Pixel to Year
  const getYear = useCallback((x: number) => Math.round(x / zoomLevel + START_YEAR), [zoomLevel]);

  // Helper: Check if current event is playable (has duration or phases)
  const selectedEvent = mockEvents.find(e => e.id === selectedEventId);
  const isPlayable = selectedEvent && (
    (selectedEvent.endYear && selectedEvent.endYear > selectedEvent.startYear) || 
    (selectedEvent.temporalGeometry && selectedEvent.temporalGeometry.length > 1)
  );

  // Auto Playback logic
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        const nextYear = currentYear + (playbackSpeed / 10);
        if (selectedEvent) {
          const maxYear = selectedEvent.endYear || selectedEvent.startYear;
          if (nextYear >= maxYear) {
            setCurrentYear(maxYear);
            setIsPlaying(false);
            return;
          }
        }
        setCurrentYear(nextYear);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentYear, playbackSpeed, setCurrentYear, selectedEvent, setIsPlaying]);

  // Handle Dragging
  const handleMouseDown = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.current-year-handle')) {
      setIsPlaying(false);
      setIsDragging(true);
    }
  };

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging && containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left + containerRef.current.scrollLeft;
      const year = getYear(x);
      setCurrentYear(Math.max(START_YEAR, Math.min(END_YEAR, year)));
    }
  }, [isDragging, getYear, setCurrentYear]);

  const handleMouseUp = () => setIsDragging(false);

  // Auto-scroll logic: Keep red marker in view while playing
  useEffect(() => {
    if (isPlaying && containerRef.current) {
      const x = getX(currentYear);
      const container = containerRef.current;
      const margin = 100;

      if (x > container.scrollLeft + container.clientWidth - margin) {
        container.scrollLeft = x - container.clientWidth + margin;
      } else if (x < container.scrollLeft + margin) {
        container.scrollLeft = x - margin;
      }
    }
  }, [currentYear, isPlaying, getX]);

  // Handle Auto-scroll for selection
  useEffect(() => {
    if (selectedEventId && containerRef.current && !isPlaying) {
      const event = mockEvents.find(e => e.id === selectedEventId);
      if (event) {
        const x = getX(event.startYear);
        containerRef.current.scrollTo({
          left: x - containerRef.current.clientWidth / 2,
          behavior: 'smooth'
        });
        setCurrentYear(event.startYear);
      }
    }
  }, [selectedEventId, getX, setCurrentYear, isPlaying]);

  const tickInterval = zoomLevel < 0.5 ? 500 : zoomLevel < 2 ? 100 : 10;

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950/20 select-none overflow-hidden border-t border-slate-800">
      <div className="h-10 border-b border-slate-800 bg-slate-900/60 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button 
            disabled={!isPlayable}
            onClick={() => setIsPlaying(!isPlaying)}
            className={`p-1.5 rounded-full transition-all ${
              !isPlayable ? 'opacity-20 cursor-not-allowed' :
              isPlaying ? 'bg-amber-500/20 text-amber-500 ring-1 ring-amber-500/50' : 'bg-sky-500/20 text-sky-500 hover:bg-sky-500/30'
            }`}
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>
          
          <div className="flex bg-slate-800/50 rounded p-0.5">
            {[1, 5, 20].map(speed => (
              <button 
                key={speed}
                onClick={() => setPlaybackSpeed(speed)}
                className={`px-2 py-0.5 text-[9px] font-bold rounded transition-colors ${playbackSpeed === speed ? 'bg-slate-700 text-sky-400' : 'text-slate-500 hover:text-slate-300'}`}
              >
                {speed}x
              </button>
            ))}
          </div>

          <div className="text-[10px] font-mono bg-slate-900/80 px-2 py-1 rounded border border-slate-800">
            <span className="text-slate-500 mr-1">YEAR:</span>
            <span className="text-slate-100 font-bold w-16 inline-block">{currentYear < 0 ? `${Math.abs(currentYear)} BCE` : `${currentYear} CE`}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={() => setZoomLevel(zoomLevel / 1.5)} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors">
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setZoomLevel(zoomLevel * 1.5)} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors">
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => {
            const currentEvent = mockEvents.find(e => e.id === selectedEventId);
            if(currentEvent) containerRef.current?.scrollTo({ left: getX(currentEvent.startYear) - 200, behavior: 'smooth' });
          }} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white">
            <Target className="w-3.5 h-3.5" />
          </button>
          <button onClick={() => setCurrentYear(1776)} className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white">
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div 
        className="flex-1 relative overflow-x-auto overflow-y-auto custom-scrollbar" 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onMouseDown={handleMouseDown}
      >
        <div 
          className="sticky top-0 left-0 h-10 border-b border-slate-800 bg-slate-900/80 backdrop-blur z-20"
          style={{ width: (END_YEAR - START_YEAR) * zoomLevel }}
        >
          {Array.from({ length: Math.floor((END_YEAR - START_YEAR) / tickInterval) + 1 }).map((_, i) => {
            const year = Math.ceil(START_YEAR / tickInterval) * tickInterval + i * tickInterval;
            const isMajor = year % (tickInterval * 5) === 0;
            return (
              <div key={year} className="absolute bottom-0 flex flex-col items-center" style={{ left: getX(year) }}>
                <div className={`w-px bg-slate-700 ${isMajor ? 'h-4' : 'h-2'}`}></div>
                <span className={`text-[8px] font-mono mt-1 ${isMajor ? 'text-slate-400' : 'text-slate-600'}`}>
                  {year < 0 ? `${Math.abs(year)}B` : year === 0 ? '1C' : `${year}`}
                </span>
              </div>
            );
          })}
        </div>

        <div className="relative pt-12" style={{ width: (END_YEAR - START_YEAR) * zoomLevel, height: 240 }}>
          {mockEvents.map((event, idx) => {
            const startX = getX(event.startYear);
            const endYear = event.endYear || event.startYear + 1;
            const width = Math.max((endYear - event.startYear) * zoomLevel, 4);

            return (
              <div 
                key={event.id}
                onClick={() => setSelectedEventId(event.id)}
                className={`absolute h-8 rounded-sm cursor-pointer transition-colors flex items-center px-2 group ${
                  selectedEventId === event.id 
                  ? 'bg-sky-500/30 border border-sky-500 z-10' 
                  : 'bg-slate-800/40 border border-slate-700 hover:border-slate-500'
                }`}
                style={{ 
                  left: startX, 
                  width: width, 
                  top: 10 + (idx * 40) 
                }}
              >
                <span className={`text-[10px] whitespace-nowrap truncate font-medium ${
                  selectedEventId === event.id ? 'text-sky-300' : 'text-slate-400 group-hover:text-slate-200'
                }`}>
                  {event.title}
                </span>
              </div>
            );
          })}

          <div 
            className={`absolute top-0 bottom-0 w-px bg-red-500 z-[25] cursor-ew-resize current-year-handle ${isDragging ? 'bg-red-400 w-0.5 shadow-[0_0_100px_rgba(239,68,68,0.5)]' : ''}`}
            style={{ left: getX(currentYear) }}
          >
            <div className="absolute -top-1 -left-1.5 w-3 h-3 bg-red-500 rotate-45 border-2 border-slate-900"></div>
            <div className="absolute top-10 left-2 bg-red-600 text-white text-[9px] px-1 py-0.5 rounded shadow-lg font-bold pointer-events-none">
              {currentYear < 0 ? `${Math.abs(currentYear)} BCE` : `${currentYear} CE`}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
