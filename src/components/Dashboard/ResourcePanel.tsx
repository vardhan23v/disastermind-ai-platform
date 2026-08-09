import { useMemo } from 'react';
import type { Hospital } from '../../types';
import { useSimulationStore } from '../../simulation/store';
import { formatPercent } from '../../utils/formatting';
import { ResourceTable } from './ResourceTable';

export interface ResourcePanelProps {
  facilities: Hospital[];
}

function hasICU(h: Hospital): boolean {
  return h.specialties.some((s) => s.includes('intensive') || s.includes('icu') || s.includes('critical'));
}

function hasO2(h: Hospital): boolean {
  return h.hasBackupPower;
}

export function ResourcePanel({ facilities }: ResourcePanelProps) {
  const vehicles = useSimulationStore((s) => s.worldState.vehicles);

  const idleAmbulances = useMemo(
    () => vehicles.filter((v) => v.kind === 'ambulance' && v.status === 'idle').length,
    [vehicles],
  );

  const rows = useMemo(() => {
    return facilities.map((h) => ({
      ...h,
      bedPct: h.capacity > 0 ? h.occupied / h.capacity : 0,
      hasICU: hasICU(h),
      hasO2: hasO2(h),
    }));
  }, [facilities]);

  const totalBeds = useMemo(() => facilities.reduce((sum, h) => sum + h.capacity, 0), [facilities]);
  const totalOccupied = useMemo(() => facilities.reduce((sum, h) => sum + h.occupied, 0), [facilities]);

  return (
    <div className="resource-panel">
      <div className="resource-panel-header">
        <h3>Resource Availability</h3>
        <span className="resource-panel-count">
          {idleAmbulances} idle ambulances · {formatPercent(totalOccupied / totalBeds)} beds full
        </span>
      </div>

      <div className="resource-table-wrapper">
        <ResourceTable rows={rows} idleAmbulances={idleAmbulances} />
      </div>
    </div>
  );
}

