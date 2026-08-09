import { useRef, useLayoutEffect } from 'react';
import { Polygon } from 'react-leaflet';
import L from 'leaflet';
import type { FloodPolygon, LatLng } from '../../types';
import { polygonCentroid } from '../../utils/geoMath';

interface FloodLayerProps {
  polygons: FloodPolygon[];
}

function lerpLatLng(a: LatLng, b: LatLng, t: number): LatLng {
  return {
    lat: a.lat + (b.lat - a.lat) * t,
    lng: a.lng + (b.lng - a.lng) * t,
  };
}

/** Ease-out cubic — fast start, gentle landing. */
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function FloodLayer({ polygons }: FloodLayerProps) {
  const prevPolygonsRef = useRef<FloodPolygon[]>([]);
  const layerRefs = useRef<Map<string, L.Polygon>>(new Map());
  const rafIds = useRef<Map<string, number>>(new Map());

  useLayoutEffect(() => {
    const prevIds = new Set(prevPolygonsRef.current.map((p) => p.id));

    polygons.forEach((fp) => {
      const layer = layerRefs.current.get(fp.id);
      if (!layer) return;

      if (!prevIds.has(fp.id)) {
        // ── New polygon: animate vertices from centroid ──
        const centroid = polygonCentroid(fp.polygon);
        const target = fp.polygon.vertices;

        const existing = rafIds.current.get(fp.id);
        if (existing) cancelAnimationFrame(existing);

        const startTime = performance.now();
        const duration = 900;

        const animate = (now: number) => {
          const elapsed = now - startTime;
          const t = Math.min(elapsed / duration, 1);
          const e = easeOutCubic(t);

          const current = target.map((v) => lerpLatLng(centroid, v, e));
          layer.setLatLngs(current.map((p) => [p.lat, p.lng]));
          layer.setStyle({
            opacity: 0.6 * e,
            fillOpacity: 0.35 * e,
          });

          if (t < 1) {
            rafIds.current.set(fp.id, requestAnimationFrame(animate));
          } else {
            rafIds.current.delete(fp.id);
          }
        };

        // Start collapsed at centroid with zero opacity
        layer.setLatLngs(target.map(() => [centroid.lat, centroid.lng]));
        layer.setStyle({ opacity: 0, fillOpacity: 0 });
        rafIds.current.set(fp.id, requestAnimationFrame(animate));
      }
    });

    // Cancel animations for removed polygons
    const currentIds = new Set(polygons.map((p) => p.id));
    prevPolygonsRef.current.forEach((fp) => {
      if (!currentIds.has(fp.id)) {
        const id = rafIds.current.get(fp.id);
        if (id) cancelAnimationFrame(id);
        rafIds.current.delete(fp.id);
      }
    });

    prevPolygonsRef.current = polygons;

    return () => {
      rafIds.current.forEach((id) => cancelAnimationFrame(id));
      rafIds.current.clear();
    };
  }, [polygons]);

  return (
    <>
      {polygons.map((fp) => (
        <Polygon
          key={fp.id}
          ref={(el) => {
            if (el) layerRefs.current.set(fp.id, el);
          }}
          positions={fp.polygon.vertices.map((v) => [v.lat, v.lng])}
          pathOptions={{
            fillColor: '#06b6d4',
            fillOpacity: 0.35,
            color: '#06b6d4',
            weight: 1.5,
            opacity: 0.6,
          }}
        />
      ))}
    </>
  );
}
