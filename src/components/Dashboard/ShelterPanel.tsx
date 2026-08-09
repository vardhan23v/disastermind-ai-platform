import { useState, useMemo } from 'react';
import type { Shelter } from '../../types';
import { haversineDistance } from '../../utils/geoMath';
import { formatDistance, formatPercent } from '../../utils/formatting';

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ShelterPanelProps {
  shelters: Shelter[];
}

// ─── Reference centre (city centre) ───────────────────────────────────────────

const CITY_CENTRE = { lat: 17.385, lng: 83.22 };

// ─── Component ────────────────────────────────────────────────────────────────

export function ShelterPanel({ shelters }: ShelterPanelProps) {
  const [filterWomenSafe, setFilterWomenSafe] = useState(false);
  const [filterPetFriendly, setFilterPetFriendly] = useState(false);

  const filtered = useMemo(() => {
    return shelters
      .filter((s) => {
        if (filterWomenSafe && !s.womenSafe) return false;
        if (filterPetFriendly && !s.petFriendly) return false;
        return true;
      })
      .map((s) => ({
        ...s,
        distanceM: haversineDistance(s.position, CITY_CENTRE),
        occupancyPct: s.capacity > 0 ? s.occupied / s.capacity : 0,
      }))
      .sort((a, b) => a.distanceM - b.distanceM);
  }, [shelters, filterWomenSafe, filterPetFriendly]);

  const totalCapacity = useMemo(
    () => shelters.reduce((sum, s) => sum + s.capacity, 0),
    [shelters]
  );
  const totalOccupied = useMemo(
    () => shelters.reduce((sum, s) => sum + s.occupied, 0),
    [shelters]
  );

  return (
    <div className="shelter-panel">
      <div className="shelter-panel-header">
        <h3>Shelters</h3>
        <span className="shelter-panel-count">
          {totalOccupied} / {totalCapacity} occupied
        </span>
      </div>

      {/* ─── Filters ───────────────────────────────────────────────── */}
      <div className="shelter-filters">
        <label className="shelter-filter-toggle">
          <input
            type="checkbox"
            checked={filterWomenSafe}
            onChange={(e) => setFilterWomenSafe(e.target.checked)}
          />
          <span>Women-safe</span>
        </label>
        <label className="shelter-filter-toggle">
          <input
            type="checkbox"
            checked={filterPetFriendly}
            onChange={(e) => setFilterPetFriendly(e.target.checked)}
          />
          <span>Pet-friendly</span>
        </label>
      </div>

      {/* ─── Cards ─────────────────────────────────────────────────── */}
      <div className="shelter-panel-list">
        {filtered.length === 0 && (
          <div className="shelter-panel-empty">
            <p>No shelters match the selected filters.</p>
          </div>
        )}

        {filtered.map((s) => {
          const pct = s.occupancyPct;
          const barColor =
            pct >= 0.9 ? '#ef4444' : pct >= 0.7 ? '#f59e0b' : '#10b981';

          return (
            <div key={s.id} className="shelter-card">
              <div className="shelter-card-header">
                <h4 className="shelter-card-name">{s.name}</h4>
                <span className={`shelter-status shelter-status-${s.status}`}>
                  {s.status}
                </span>
              </div>

              <div className="shelter-card-tags">
                {s.womenSafe && (
                  <span className="shelter-tag shelter-tag-women">women-safe</span>
                )}
                {s.petFriendly && (
                  <span className="shelter-tag shelter-tag-pet">pet-friendly</span>
                )}
                {s.wheelchairAccessible && (
                  <span className="shelter-tag shelter-tag-accessible">accessible</span>
                )}
                {s.isOpen && (
                  <span className="shelter-tag shelter-tag-open">open</span>
                )}
              </div>

              <div className="shelter-occupancy">
                <div className="shelter-occupancy-bar-bg">
                  <div
                    className="shelter-occupancy-bar-fill"
                    style={{
                      width: `${Math.min(pct * 100, 100)}%`,
                      background: barColor,
                    }}
                  />
                </div>
                <span className="shelter-occupancy-text">
                  {s.occupied} / {s.capacity} ({formatPercent(pct)})
                </span>
              </div>

              <div className="shelter-card-meta">
                <span>📍 {formatDistance(s.distanceM)} from centre</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
