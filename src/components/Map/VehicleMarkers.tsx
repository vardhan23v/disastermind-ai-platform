import { useRef, useEffect } from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { Vehicle } from '../../types';

interface VehicleMarkersProps {
  vehicles: Vehicle[];
}

const VEHICLE_ICONS: Record<Vehicle['kind'], string> = {
  ambulance: '🚑',
  rescue_boat: '🚤',
  supply_truck: '🚛',
};

function createVehicleIcon(kind: Vehicle['kind'], status: Vehicle['status']): L.DivIcon {
  const baseClass = `vehicle-marker vehicle-${kind}`;
  const className = status === 'stuck' ? `${baseClass} vehicle-stuck` : baseClass;
  return L.divIcon({
    className: '',
    html: `<div class="${className}">${VEHICLE_ICONS[kind]}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

export function VehicleMarkers({ vehicles }: VehicleMarkersProps) {
  const prevVehiclesRef = useRef<Vehicle[]>([]);
  const markerRefs = useRef<Map<string, L.Marker>>(new Map());
  const animationFrames = useRef<Map<string, number>>(new Map());

  useEffect(() => {
    const prevMap = new Map(prevVehiclesRef.current.map((v) => [v.id, v]));

    vehicles.forEach((v) => {
      const layer = markerRefs.current.get(v.id);
      if (!layer) return;

      const prev = prevMap.get(v.id);
      if (
        prev &&
        (prev.position.lat !== v.position.lat || prev.position.lng !== v.position.lng)
      ) {
        const startPos = prev.position;
        const endPos = v.position;

        const existingFrame = animationFrames.current.get(v.id);
        if (existingFrame) cancelAnimationFrame(existingFrame);

        const startTime = performance.now();
        const duration = 1000;

        const animate = (now: number) => {
          const elapsed = now - startTime;
          const t = Math.min(elapsed / duration, 1);

          const lat = startPos.lat + (endPos.lat - startPos.lat) * t;
          const lng = startPos.lng + (endPos.lng - startPos.lng) * t;

          layer.setLatLng([lat, lng]);

          if (t < 1) {
            animationFrames.current.set(v.id, requestAnimationFrame(animate));
          } else {
            animationFrames.current.delete(v.id);
          }
        };

        animationFrames.current.set(v.id, requestAnimationFrame(animate));
      }
    });

    prevVehiclesRef.current = vehicles;

    return () => {
      animationFrames.current.forEach((frame) => cancelAnimationFrame(frame));
      animationFrames.current.clear();
    };
  }, [vehicles]);

  return (
    <>
      {vehicles.map((v) => (
        <Marker
          key={v.id}
          position={[v.position.lat, v.position.lng]}
          icon={createVehicleIcon(v.kind, v.status)}
          ref={(el) => {
            if (el) markerRefs.current.set(v.id, el);
          }}
        >
          <Popup>
            <div style={{ minWidth: 180 }}>
              <strong>{v.id}</strong>
              <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.6 }}>
                <div>Type: {v.kind.replace('_', ' ')}</div>
                <div>Status: {v.status}</div>
                <div>Fuel: {(v.fuel * 100).toFixed(0)}%</div>
                <div>Occupants: {v.occupants} / {v.capacity}</div>
                {v.assignedSOS && <div>Assigned SOS: {v.assignedSOS}</div>}
                {v.targetHospital && <div>Target Hospital: {v.targetHospital}</div>}
                {v.targetShelter && <div>Target Shelter: {v.targetShelter}</div>}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}
