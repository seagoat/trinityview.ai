export type GeometryType = 'Point' | 'LineString' | 'Polygon' | 'MultiPolygon';

export interface GeometryPhase {
  year: number;
  geometryData: any; // GeoJSON or coordinate array
}

export interface HistoricalEvent {
  id: string;
  title: string;
  description: string;
  startYear: number;
  endYear?: number;
  locationName: string;
  
  geometryType: GeometryType;
  geometryData: any; 
  
  // Support for changing shapes over time
  temporalGeometry?: GeometryPhase[];
  
  // Optional child events (phases)
  subEvents?: HistoricalEvent[];
  
  category: 'Empire' | 'Conflict' | 'Migration' | 'Discovery' | 'Landmark';
}

export interface TimelineViewState {
  currentYear: number;
  zoomLevel: number;
  selectedEventId: string | null;
}
