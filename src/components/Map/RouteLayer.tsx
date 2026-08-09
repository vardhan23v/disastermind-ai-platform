import { Polyline } from 'react-leaflet';
import type { RouteSegment } from '../../types';

interface RouteLayerProps {
  routes: RouteSegment[];
}

export function RouteLayer({ routes }: RouteLayerProps) {
  return (
    <>
      {routes.map((route, i) => {
        const color = route.isClosed
          ? '#ef4444'
          : route.isFlooded
            ? '#f97316'
            : route.isBridge
              ? '#3b82f6'
              : '#4b5563';
        const weight = route.isClosed ? 4 : route.isFlooded ? 3 : route.isBridge ? 2.5 : 1.5;
        const opacity = route.isClosed ? 1 : route.isFlooded ? 0.8 : route.isBridge ? 0.6 : 0.35;
        const dashArray = route.isClosed ? '6 6' : undefined;

        return (
          <Polyline
            key={`route-${i}`}
            positions={[
              [route.from.lat, route.from.lng],
              [route.to.lat, route.to.lng],
            ]}
            pathOptions={{
              color,
              weight,
              opacity,
              dashArray,
              lineCap: 'round',
              lineJoin: 'round',
            }}
          />
        );
      })}
    </>
  );
}
