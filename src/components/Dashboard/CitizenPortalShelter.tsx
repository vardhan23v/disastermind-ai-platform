import { useMemo } from 'react';
import { useSimulationStore } from '../../simulation/store';
import { haversineDistance } from '../../utils/geoMath';

function useNearestShelter(position: { lat: number; lng: number }) {
  const shelters = useSimulationStore((s) => s.worldState.shelters);
  return useMemo(() => {
    const open = shelters.filter((s) => s.isOpen || s.status === 'operational');
    if (open.length === 0) return null;
    return open.sort(
      (a, b) => haversineDistance(position, a.position) - haversineDistance(position, b.position),
    )[0];
  }, [shelters, position]);
}

export function NearestShelterCard() {
  const userPos = { lat: 17.385, lng: 83.22 };
  const nearest = useNearestShelter(userPos);

  if (!nearest) {
    return (
      <div className="cp-card cp-shelter-card">
        <h4 className="cp-card-title">🏠 Nearest Shelter</h4>
        <p className="cp-empty">No shelters currently open</p>
      </div>
    );
  }

  const distance = haversineDistance(userPos, nearest.position);
  const occupancyPct = nearest.capacity > 0 ? nearest.occupied / nearest.capacity : 0;

  return (
    <div className="cp-card cp-shelter-card">
      <h4 className="cp-card-title">🏠 Nearest Shelter</h4>
      <div className="cp-shelter-name">{nearest.name}</div>
      <div className="cp-shelter-meta">
        <span>{(distance / 1000).toFixed(1)} km away</span>
        <span
          className="cp-shelter-cap"
          style={{ color: occupancyPct > 0.9 ? '#ef4444' : occupancyPct > 0.7 ? '#f59e0b' : '#10b981' }}
        >
          {nearest.occupied}/{nearest.capacity} occupied
        </span>
      </div>
      <div className="cp-shelter-tags">
        {nearest.wheelchairAccessible && <span className="cp-tag">♿ Accessible</span>}
        {nearest.petFriendly && <span className="cp-tag">🐾 Pet Friendly</span>}
        {nearest.womenSafe && <span className="cp-tag">🛡 Women Safe</span>}
      </div>
    </div>
  );
}
