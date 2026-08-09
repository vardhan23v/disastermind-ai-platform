import type { WorldState, FloodPolygon, GeoZone } from '../../types';
import { pointInPolygon, polygonCentroid } from '../../utils/geoMath';
import { ROAD_GRAPH } from '../../data/roadNetwork';
import { ELEVATION_ZONES } from '../../data/cityData';

export interface DamageReport {
  buildingsDamaged: number;
  roadsDestroyed: number;
  powerLossPct: number;
  affectedPopulation: number;
  economicLossINR: number;
  floodedAreaKm2: number;
}

export function computeDamageReport(state: WorldState): DamageReport {
  const floodedZones: GeoZone[] = [];
  const affectedHospitals = state.hospitals.filter((h) =>
    state.floodPolygons.some((fp) => pointInPolygon(h.position, fp.polygon)),
  );

  for (const zone of ELEVATION_ZONES) {
    const centroid = polygonCentroid(zone.polygon);
    const isFlooded = state.floodPolygons.some((fp) => pointInPolygon(centroid, fp.polygon));
    if (isFlooded) floodedZones.push(zone);
  }

  const buildingsDamaged = floodedZones.reduce((sum, z) => sum + Math.round(z.population / 4), 0);
  const affectedPopulation = floodedZones.reduce((sum, z) => sum + z.population, 0);

  const bridgeEdges = ROAD_GRAPH.edges.filter((e) => e.isBridge);
  const floodedBridges = bridgeEdges.filter((e) => {
    const fromNode = ROAD_GRAPH.nodes[e.from];
    const toNode = ROAD_GRAPH.nodes[e.to];
    if (!fromNode || !toNode) return false;
    const mid = {
      lat: (fromNode.position.lat + toNode.position.lat) / 2,
      lng: (fromNode.position.lng + toNode.position.lng) / 2,
    };
    return state.floodPolygons.some((fp) => pointInPolygon(mid, fp.polygon));
  });
  const roadsDestroyed = state.closedRoadIds.length + floodedBridges.length;

  const totalHospitalCap = state.hospitals.reduce((sum, h) => sum + h.capacity, 0);
  const compromisedCap = affectedHospitals
    .filter((h) => !h.hasBackupPower)
    .reduce((sum, h) => sum + h.capacity, 0);
  const powerLossPct = totalHospitalCap > 0 ? compromisedCap / totalHospitalCap : 0;

  const floodedAreaKm2 = state.floodPolygons.reduce((sum, fp) => sum + polygonAreaKm2(fp), 0);

  const buildingCost = buildingsDamaged * 250_000;
  const roadCost = roadsDestroyed * 5_000_000;
  const popCost = affectedPopulation * 15_000;
  const areaCost = floodedAreaKm2 * 1_000_000;
  const economicLossINR = Math.round(buildingCost + roadCost + popCost + areaCost);

  return {
    buildingsDamaged,
    roadsDestroyed,
    powerLossPct,
    affectedPopulation,
    economicLossINR,
    floodedAreaKm2,
  };
}

function polygonAreaKm2(fp: FloodPolygon): number {
  const { vertices } = fp.polygon;
  const n = vertices.length;
  if (n < 3) return 0;
  const ref = polygonCentroid(fp.polygon);
  const latM = 111_320 * Math.cos((ref.lat * Math.PI) / 180);
  const lngM = 111_320;
  let area = 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const xi = vertices[i].lng * latM;
    const yi = vertices[i].lat * lngM;
    const xj = vertices[j].lng * latM;
    const yj = vertices[j].lat * lngM;
    area += xi * yj - xj * yi;
  }
  return Math.abs(area) / 2 / 1_000_000;
}
