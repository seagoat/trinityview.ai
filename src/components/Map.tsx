"use client";

import { MapContainer, TileLayer, useMap, Marker, Popup, Polyline, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useState } from 'react';
import { useHistoryStore } from '@/store/useHistoryStore';
import { mockEvents } from '@/data/mockEvents';

// Fix for default marker icons
const fixLeafletIcon = () => {
  // @ts-ignore
  if (typeof L === 'undefined' || !L.Icon) return;
  delete L.Icon.Default.prototype._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  });
};

function MapController() {
  const map = useMap();
  const selectedEventId = useHistoryStore(state => state.selectedEventId);

  useEffect(() => {
    if (!selectedEventId) return;
    const event = mockEvents.find(e => e.id === selectedEventId);
    if (!event) return;

    if (event.id === 'exodus') {
      map.flyTo([28.5, 34.0], 6);
    } else if (event.id === 'tang-dynasty') {
      map.flyTo([34.2, 108.9], 4);
    } else if (event.id.startsWith('usa')) {
      map.flyTo([40.0, -100.0], 3);
    }
  }, [selectedEventId, map]);

  return null;
}

function RemoteGeoJSON({ url, style }: { url: string, style: any }) {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    fetch(url).then(res => res.json()).then(setData).catch(console.error);
  }, [url]);

  if (!data) return null;
  return <GeoJSON data={data} style={style} />;
}

export default function Map() {
  const selectedEventId = useHistoryStore(state => state.selectedEventId);
  const currentYear = useHistoryStore(state => state.currentYear);

  const exodusPath: [number, number][] = [[30.04, 31.23], [29.0, 33.0], [28.5, 34.0], [31.76, 35.21]];

  // Logic to find the correct GeoJSON based on year
  const getActiveGeoUrl = (event: typeof mockEvents[0]) => {
    if (event.temporalGeometry) {
      const sortedPhases = [...event.temporalGeometry].sort((a, b) => b.year - a.year);
      const phase = sortedPhases.find(p => currentYear >= p.year);
      return phase ? (phase.geometryData as string) : (event.temporalGeometry[0].geometryData as string);
    }
    return typeof event.geometryData === 'string' ? event.geometryData : null;
  };

  const activeEvents = mockEvents.filter(e => {
    const end = e.endYear || e.startYear;
    return currentYear >= e.startYear && currentYear <= end;
  });

  useEffect(() => { fixLeafletIcon(); }, []);

  return (
    <div className="w-full h-full relative group">
      <div className="absolute inset-0 z-[400] pointer-events-none opacity-30 mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/parchment.png')]"></div>
      
      <MapContainer 
        center={[30, 20]} zoom={3} 
        className="w-full h-full grayscale-[0.2] sepia-[0.2] brightness-[0.9] contrast-[1.1]"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MapController />

        {activeEvents.map(event => {
          const isSelected = selectedEventId === event.id || (event.subEvents?.some(s => s.id === selectedEventId));
          
          if (event.id === 'exodus') {
            return <Polyline key="exodus" positions={exodusPath} pathOptions={{ color: '#92400e', weight: 4, dashArray: '10, 10', opacity: isSelected ? 1 : 0.4 }} />;
          }

          const geoUrl = getActiveGeoUrl(event);
          if (geoUrl) {
            return (
              <RemoteGeoJSON 
                key={`${event.id}-${geoUrl}`} 
                url={geoUrl} 
                style={{ 
                  fillColor: event.id.startsWith('usa') ? '#1e3a8a' : '#991b1b',
                  fillOpacity: isSelected ? 0.4 : 0.2,
                  color: event.id.startsWith('usa') ? '#1e3a8a' : '#991b1b',
                  weight: isSelected ? 2 : 1
                }} 
              />
            );
          }

          return null;
        })}
      </MapContainer>
      <div className="absolute inset-0 z-[401] pointer-events-none shadow-[inset_0_0_100px_rgba(0,0,0,0.4)]"></div>
    </div>
  );
}
