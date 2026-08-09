import { useCallback } from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import type { WorldState, RouteSegment } from '../../types';
import { MAP_CENTER, MAP_DEFAULT_ZOOM } from '../../constants';
import { ROAD_GRAPH } from '../../data/roadNetwork';
import { FloodLayer } from './FloodLayer';
import { WeatherOverlay } from './WeatherOverlay';
import { VehicleMarkers } from './VehicleMarkers';
import { SOSPins } from './SOSPins';
import { RouteLayer } from './RouteLayer';
import { FacilityMarkers } from './FacilityMarkers';
import './MapStyles.css';

export interface DisasterMapProps {
  worldState: WorldState;
  activeLayers: Record<string, boolean>;
  onToggleLayer?: (layer: string) => void;
}

const LAYER_NAMES: Record<string, string> = {
  floods: 'Floods',
  weather: 'Weather',
  vehicles: 'Vehicles',
  sos: 'SOS',
  routes: 'Routes',
  facilities: 'Facilities',
};

export function DisasterMap({ worldState, activeLayers, onToggleLayer }: DisasterMapProps) {
  const roadRoutes: RouteSegment[] = ROAD_GRAPH.edges.map((edge) => ({
    from: ROAD_GRAPH.nodes[edge.from].position,
    to: ROAD_GRAPH.nodes[edge.to].position,
    travelTimeS: edge.travelTimeS,
    distanceM: edge.distanceM,
    isBridge: edge.isBridge,
    isFlooded: false,
    isClosed: worldState.closedRoadIds.includes(edge.id),
  }));

  const vehicleRoutes: RouteSegment[] = worldState.vehicles
    .filter((v) => v.assignedSOS && (v.status === 'dispatched' || v.status === 'returning'))
    .map((v) => {
      const sos = worldState.sosQueue.find((s) => s.id === v.assignedSOS);
      if (!sos) return null;
      return {
        from: v.position,
        to: sos.position,
        travelTimeS: 0,
        distanceM: 0,
        isBridge: false,
        isFlooded: false,
        isClosed: false,
      };
    })
    .filter((r): r is RouteSegment => r !== null);

  const allRoutes = [...roadRoutes, ...vehicleRoutes];

  const handleToggle = useCallback(
    (layer: string) => {
      onToggleLayer?.(layer);
    },
    [onToggleLayer]
  );

  return (
    <div className="disaster-map">
      <MapContainer
        center={[MAP_CENTER.lat, MAP_CENTER.lng]}
        zoom={MAP_DEFAULT_ZOOM}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {activeLayers.routes !== false && <RouteLayer routes={allRoutes} />}
        {activeLayers.weather !== false && (
          <WeatherOverlay rainfall={worldState.rainfall} tick={worldState.tick} />
        )}
        {activeLayers.floods !== false && <FloodLayer polygons={worldState.floodPolygons} />}
        {activeLayers.facilities !== false && (
          <FacilityMarkers hospitals={worldState.hospitals} shelters={worldState.shelters} />
        )}
        {activeLayers.vehicles !== false && <VehicleMarkers vehicles={worldState.vehicles} />}
        {activeLayers.sos !== false && <SOSPins sosQueue={worldState.sosQueue} />}
      </MapContainer>

      <div className="layers-panel">
        <h4>Layers</h4>
        {Object.entries(LAYER_NAMES).map(([key, label]) => (
          <label key={key} className="layer-toggle">
            <input
              type="checkbox"
              checked={activeLayers[key] !== false}
              onChange={() => handleToggle(key)}
            />
            <span>{label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
