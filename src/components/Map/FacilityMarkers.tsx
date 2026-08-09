import { CircleMarker, Popup } from 'react-leaflet';
import type { Hospital, Shelter } from '../../types';
import { formatPercent } from '../../utils/formatting';

interface FacilityMarkersProps {
  hospitals: Hospital[];
  shelters: Shelter[];
}

function getCapacityColor(ratio: number): string {
  if (ratio >= 1) return '#ef4444';
  if (ratio >= 0.9) return '#f97316';
  if (ratio >= 0.7) return '#f59e0b';
  return '#10b981';
}

export function FacilityMarkers({ hospitals, shelters }: FacilityMarkersProps) {
  return (
    <>
      {hospitals.map((h) => {
        const ratio = h.occupied / h.capacity;
        const color = getCapacityColor(ratio);
        return (
          <CircleMarker
            key={h.id}
            center={[h.position.lat, h.position.lng]}
            radius={10}
            pathOptions={{
              fillColor: 'rgba(6, 182, 212, 0.25)',
              fillOpacity: 1,
              color,
              weight: 2.5,
              opacity: 1,
            }}
          >
            <Popup>
              <div style={{ minWidth: 200 }}>
                <strong>{h.name}</strong>
                <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.6 }}>
                  <div>Status: {h.status}</div>
                  <div>
                    Occupancy: {h.occupied} / {h.capacity} ({formatPercent(ratio)})
                  </div>
                  <div>Backup Power: {h.hasBackupPower ? 'Yes' : 'No'}</div>
                  <div style={{ marginTop: 4, color: 'var(--text-muted)' }}>
                    {h.specialties.join(', ')}
                  </div>
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
      {shelters.map((s) => {
        const ratio = s.occupied / s.capacity;
        const color = getCapacityColor(ratio);
        const isOpen = s.isOpen === true;
        return (
          <CircleMarker
            key={s.id}
            center={[s.position.lat, s.position.lng]}
            radius={isOpen ? 10 : 8}
            pathOptions={{
              fillColor: isOpen ? 'rgba(245, 158, 11, 0.35)' : 'rgba(16, 185, 129, 0.25)',
              fillOpacity: 1,
              color: isOpen ? '#f59e0b' : color,
              weight: isOpen ? 3 : 2.5,
              opacity: 1,
            }}
          >
            <Popup>
              <div style={{ minWidth: 200 }}>
                <strong>{s.name}</strong>
                <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.6 }}>
                  <div>Status: {s.status}</div>
                  <div>
                    Occupancy: {s.occupied} / {s.capacity} ({formatPercent(ratio)})
                  </div>
                  <div>Pet Friendly: {s.petFriendly ? 'Yes' : 'No'}</div>
                  <div>Wheelchair: {s.wheelchairAccessible ? 'Yes' : 'No'}</div>
                  {isOpen && <div style={{ color: '#f59e0b', fontWeight: 600 }}>🟢 Open for evacuees</div>}
                </div>
              </div>
            </Popup>
          </CircleMarker>
        );
      })}
    </>
  );
}
