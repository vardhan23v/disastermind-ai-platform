import { Polyline, Polygon, Circle } from 'react-leaflet';
import { MAP_CENTER } from '../../constants';

interface WeatherOverlayProps {
  rainfall: number;
  tick: number;
}

// Fictional cyclone track approaching Kharapur from the east (Bay of Bengal)
const CYCLONE_TRACK = [
  { lat: 17.385, lng: 83.35 },
  { lat: 17.39, lng: 83.3 },
  { lat: 17.388, lng: 83.26 },
  { lat: 17.385, lng: 83.22 },
];

export function WeatherOverlay({ rainfall, tick }: WeatherOverlayProps) {
  // Progress along the track (0 → 1 over the scenario)
  const progress = Math.min(tick / 60, 1);

  // Interpolated cyclone position
  const segCount = CYCLONE_TRACK.length - 1;
  const segIdx = Math.min(Math.floor(progress * segCount), segCount - 1);
  const segT = progress * segCount - segIdx;
  const a = CYCLONE_TRACK[segIdx];
  const b = CYCLONE_TRACK[segIdx + 1] ?? CYCLONE_TRACK[segCount];
  const curLat = a.lat + (b.lat - a.lat) * segT;
  const curLng = a.lng + (b.lng - a.lng) * segT;

  // Cone of uncertainty widens as the storm nears land
  const coneW = 0.015 + progress * 0.025;
  const coneL = 0.035;
  const conePolygon = [
    [curLat, curLng],
    [curLat + coneL * 0.4, curLng - coneW],
    [curLat + coneL * 0.8, curLng - coneW * 0.75],
    [curLat + coneL * 1.1, curLng],
    [curLat + coneL * 0.8, curLng + coneW * 0.75],
    [curLat + coneL * 0.4, curLng + coneW],
  ] as [number, number][];

  // Rainfall intensity drives circle opacity & radius
  const intensity = Math.min(rainfall / 100, 1);
  const rainRadius = 2500 + intensity * 4500;

  return (
    <>
      {/* Cyclone track */}
      <Polyline
        positions={CYCLONE_TRACK.map((p) => [p.lat, p.lng])}
        pathOptions={{
          color: '#f59e0b',
          weight: 2,
          opacity: 0.55,
          dashArray: '6, 6',
        }}
      />

      {/* Cone of uncertainty */}
      <Polygon
        positions={conePolygon}
        pathOptions={{
          fillColor: '#f59e0b',
          fillOpacity: 0.08,
          color: '#f59e0b',
          weight: 1,
          opacity: 0.25,
          dashArray: '4, 4',
        }}
      />

      {/* Rainfall heatmap — outer */}
      <Circle
        center={[MAP_CENTER.lat, MAP_CENTER.lng]}
        radius={rainRadius}
        pathOptions={{
          fillColor: '#3b82f6',
          fillOpacity: 0.06 + intensity * 0.12,
          color: '#3b82f6',
          weight: 1,
          opacity: 0.15 + intensity * 0.25,
        }}
      />

      {/* Rainfall heatmap — inner */}
      <Circle
        center={[MAP_CENTER.lat, MAP_CENTER.lng]}
        radius={rainRadius * 0.55}
        pathOptions={{
          fillColor: '#60a5fa',
          fillOpacity: 0.08 + intensity * 0.18,
          color: '#60a5fa',
          weight: 1,
          opacity: 0.25 + intensity * 0.35,
        }}
      />
    </>
  );
}
