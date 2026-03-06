"use client";

import React, { useState } from 'react';
import { Clock, List, Map as MapIcon, ChevronRight } from 'lucide-react';
import dynamic from 'next/dynamic';
import { mockEvents } from '@/data/mockEvents';
import { useHistoryStore } from '@/store/useHistoryStore';
import Timeline from '@/components/Timeline';

const Map = dynamic(() => import('@/components/Map'), { 
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-slate-700 font-mono italic bg-slate-900">
      [ 正在载入 Leaflet 地图引擎... ]
    </div>
  )
});

export default function TrinityViewPage() {
  const selectedEventId = useHistoryStore(state => state.selectedEventId);
  const setSelectedEventId = useHistoryStore(state => state.setSelectedEventId);

  return (
    <main className="flex flex-col h-screen w-full bg-slate-950 overflow-hidden text-slate-300">
      {/* Upper Section: Minimized to 1/5 height */}
      <div className="flex h-1/5 w-full border-b border-slate-800">
        {/* Left: Event List (Compact) */}
        <div className="w-1/5 h-full border-r border-slate-800 flex flex-col bg-slate-900/20">
          <header className="p-1 px-3 border-b border-slate-800 bg-slate-900/50 flex items-center gap-2">
            <List className="w-3 h-3 text-sky-400" />
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Events</h2>
          </header>
          <div className="flex-1 overflow-y-auto p-1 space-y-0.5 custom-scrollbar">
            {mockEvents.map(event => (
              <div key={event.id} className="group">
                <div 
                  onClick={() => setSelectedEventId(event.id)}
                  className={`p-1.5 px-2 rounded-sm border border-transparent transition-all cursor-pointer flex items-center justify-between ${
                    selectedEventId === event.id 
                    ? 'bg-sky-500/10 border-sky-500/30' 
                    : 'hover:bg-slate-800/50'
                  }`}
                >
                  <span className={`text-[11px] font-medium truncate ${selectedEventId === event.id ? 'text-sky-400' : 'text-slate-400'}`}>
                    {event.title}
                  </span>
                  {event.subEvents && <ChevronRight className={`w-3 h-3 text-slate-600 ${selectedEventId === event.id ? 'rotate-90 text-sky-500' : ''}`} />}
                </div>
                
                {/* Nested Sub-events */}
                {(selectedEventId === event.id || event.subEvents?.some(s => s.id === selectedEventId)) && event.subEvents?.map(sub => (
                  <div 
                    key={sub.id}
                    onClick={(e) => { e.stopPropagation(); setSelectedEventId(sub.id); }}
                    className={`ml-3 mt-0.5 p-1 px-2 text-[10px] border-l border-slate-800 cursor-pointer transition-colors ${selectedEventId === sub.id ? 'text-sky-400 border-sky-500 bg-sky-500/5' : 'text-slate-500 hover:text-slate-300'}`}
                  >
                    {sub.title}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Gantt Timeline (Flexible) */}
        <div className="flex-1 h-full flex flex-col bg-slate-950/50 relative">
          <header className="p-1 px-3 border-b border-slate-800 bg-slate-900/50 flex items-center gap-2">
            <Clock className="w-3 h-3 text-emerald-400" />
            <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Temporal Navigation</h2>
          </header>
          <Timeline />
        </div>
      </div>

      {/* Lower Section: Map (Expanded) */}
      <div className="flex-1 w-full bg-slate-900 relative">
        <div className="absolute top-3 left-3 z-[1001] pointer-events-none">
          <div className="bg-slate-950/80 backdrop-blur border border-slate-800 p-2 px-3 rounded flex items-center gap-2 shadow-2xl">
            <MapIcon className="w-3.5 h-3.5 text-amber-500" />
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ChronoSpatial View</span>
          </div>
        </div>
        
        <Map />
      </div>

      <footer className="p-1 px-3 border-t border-slate-800 bg-slate-950 flex justify-between items-center text-[9px] text-slate-600 font-mono tracking-tighter">
        <div>TRINITYVIEW.AI // 2026_ALPHA</div>
        <div className="flex items-center gap-2">
          <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
          STREAMING HISTORICAL DATA
        </div>
      </footer>

      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 3px; height: 3px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
      `}</style>
    </main>
  );
}
