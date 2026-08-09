import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { SOSRequest } from '../../types';

interface SOSPinsProps {
  sosQueue: SOSRequest[];
}

function createSOSIcon(priority: SOSRequest['priority']): L.DivIcon {
  return L.divIcon({
    className: '',
    html: `<div class="sos-pin sos-pin-${priority}">!</div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
}

export function SOSPins({ sosQueue }: SOSPinsProps) {
  return (
    <>
      {sosQueue.map((sos) => (
        <Marker
          key={sos.id}
          position={[sos.position.lat, sos.position.lng]}
          icon={createSOSIcon(sos.priority)}
        >
          <Popup>
            <div style={{ minWidth: 220 }}>
              <strong
                style={{
                  color:
                    sos.priority === 'critical'
                      ? '#ef4444'
                      : sos.priority === 'high'
                        ? '#f97316'
                        : sos.priority === 'medium'
                          ? '#f59e0b'
                          : '#10b981',
                }}
              >
                {sos.priority.toUpperCase()} PRIORITY
              </strong>
              <div style={{ marginTop: 6 }}>{sos.description}</div>
              <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.6 }}>
                <div>People: {sos.peopleCount}</div>
                <div>Status: {sos.status}</div>
                <div>Received: tick {sos.receivedTick}</div>
                {sos.resolvedTick !== null && <div>Resolved: tick {sos.resolvedTick}</div>}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}
