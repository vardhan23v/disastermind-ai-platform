import type { Hospital } from '../../types';

interface ResourceRow extends Hospital {
  bedPct: number;
  hasICU: boolean;
  hasO2: boolean;
}

interface ResourceTableProps {
  rows: ResourceRow[];
  idleAmbulances: number;
}

export function ResourceTable({ rows, idleAmbulances }: ResourceTableProps) {
  return (
    <table className="resource-table">
      <thead>
        <tr>
          <th className="resource-th">Hospital</th>
          <th className="resource-th">Beds</th>
          <th className="resource-th resource-td-center">ICU</th>
          <th className="resource-th resource-td-center">O₂</th>
          <th className="resource-th resource-td-center">Ambulances</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((h) => {
          const bedColor = h.bedPct >= 0.9 ? '#ef4444' : h.bedPct >= 0.7 ? '#f59e0b' : '#10b981';
          return (
            <tr key={h.id} className={`resource-tr resource-tr-${h.status}`}>
              <td className="resource-td resource-td-name">
                <span className="resource-name">{h.name}</span>
                <span className={`resource-status-badge resource-status-badge-${h.status}`}>
                  {h.status}
                </span>
              </td>
              <td className="resource-td">
                <div className="resource-bar-cell">
                  <div className="resource-bar-bg">
                    <div
                      className="resource-bar-fill"
                      style={{ width: `${Math.min(h.bedPct * 100, 100)}%`, background: bedColor }}
                    />
                  </div>
                  <span className="resource-bar-text">
                    {h.occupied}/{h.capacity}
                  </span>
                </div>
              </td>
              <td className="resource-td resource-td-center">
                {h.hasICU ? <span className="resource-yes">✓</span> : <span className="resource-no">—</span>}
              </td>
              <td className="resource-td resource-td-center">
                {h.hasO2 ? <span className="resource-yes">✓</span> : <span className="resource-no">—</span>}
              </td>
              <td className="resource-td resource-td-center">
                <span className="resource-amb-count">{idleAmbulances}</span>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
