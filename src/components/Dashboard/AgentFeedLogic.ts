import type { AgentMessage } from '../../types';

export interface AgentMeta {
  label: string;
  color: string;
  icon: string;
}

export const AGENT_META: Record<string, AgentMeta> = {
  weather: { label: 'Weather', color: '#60a5fa', icon: '🌤' },
  flood: { label: 'Flood', color: '#06b6d4', icon: '🌊' },
  resource: { label: 'Resource', color: '#818cf8', icon: '🚑' },
  evacuation: { label: 'Evacuation', color: '#fb923c', icon: '🏃' },
  satellite: { label: 'Satellite', color: '#22d3ee', icon: '🛰' },
  social_media: { label: 'Social Media', color: '#f472b6', icon: '📱' },
  sos: { label: 'SOS', color: '#ef4444', icon: '🆘' },
  shelter: { label: 'Shelter', color: '#34d399', icon: '🏠' },
  recommendation: { label: 'Decision Support', color: '#f59e0b', icon: '🧠' },
  report: { label: 'Report', color: '#a78bfa', icon: '📋' },
};

export const AGENT_COMMS: Record<string, string[]> = {
  weather: ['flood', 'evacuation', 'report'],
  flood: ['evacuation', 'resource', 'recommendation', 'report'],
  sos: ['resource', 'recommendation', 'report'],
  social_media: ['recommendation'],
  resource: ['report'],
  shelter: ['report'],
  satellite: ['flood', 'report'],
  evacuation: ['report'],
  recommendation: ['resource'],
  report: [],
};

export function computeConfidence(msg: AgentMessage): number {
  switch (msg.kind) {
    case 'weather':
      return 95;
    case 'flood':
      return 90;
    case 'resource':
      return 85;
    case 'evacuation':
      return 75;
    case 'satellite':
      return 92;
    case 'social_media':
      return Math.round(msg.credibility * 100);
    case 'sos':
      return 88;
    case 'shelter':
      return 82;
    case 'recommendation':
      return 70;
    case 'report':
      return 90;
    default:
      return 80;
  }
}

export function renderBody(msg: AgentMessage): string {
  switch (msg.kind) {
    case 'weather':
      return `${msg.rainfallMmH}mm/h rain · ${msg.windSpeedKmH}km/h wind · river ${msg.riverLevelM}m`;
    case 'flood':
      return `${msg.newPolygons.length} new flood zone${msg.newPolygons.length !== 1 ? 's' : ''} detected`;
    case 'resource':
      return `${msg.vehicleId}: ${msg.vehicleStatus} · fuel ${Math.round(msg.fuel * 100)}%`;
    case 'evacuation':
      return `${msg.zoneName}: ${msg.peopleAffected.toLocaleString()} people advised to evacuate`;
    case 'satellite':
      return 'Satellite imagery snapshot captured';
    case 'social_media':
      return `"${msg.text}"`;
    case 'sos':
      return `${msg.request.description} (${msg.request.peopleCount} people, ${msg.request.priority})`;
    case 'shelter':
      return `${msg.shelterName}: ${msg.occupied}/${msg.capacity} occupied (${msg.status})`;
    case 'recommendation':
      return `${msg.recommendation.title} — ${msg.recommendation.status}`;
    case 'report':
      return msg.summary;
    default:
      return '';
  }
}

export function getExplanation(msg: AgentMessage): string {
  switch (msg.kind) {
    case 'weather':
      return `Weather agent analysed meteorological data at tick ${msg.tick}. Rainfall at ${msg.rainfallMmH}mm/h with wind speeds of ${msg.windSpeedKmH}km/h. River level measured at ${msg.riverLevelM}m. Alert level: ${msg.alertLevel}. This data feeds the Flood and Evacuation agents for downstream risk assessment.`;
    case 'flood':
      return `Flood agent detected ${msg.newPolygons.length} new inundation zone${msg.newPolygons.length !== 1 ? 's' : ''} at tick ${msg.tick}. Each polygon was cross-referenced against elevation data and river gauge readings. Affected areas are flagged for the Evacuation and Resource agents.`;
    case 'resource':
      return `Resource agent tracking vehicle ${msg.vehicleId}. Current status: ${msg.vehicleStatus}, fuel at ${Math.round(msg.fuel * 100)}%. Position data feeds the routing engine for optimal dispatch decisions.`;
    case 'evacuation':
      return `Evacuation agent assessed zone "${msg.zoneName}" with ${msg.peopleAffected.toLocaleString()} people at risk. Flood overlap analysis triggered this advisory. Recommended shelters: ${msg.recommendedShelterIds.join(', ') || 'none available'}.`;
    case 'satellite':
      return `Satellite agent captured imagery over the operational area at tick ${msg.tick}. Bounding box covers the city centre and surrounding districts. Used by Flood agent for change detection.`;
    case 'social_media':
      return `Social media agent ingested a citizen report from ${msg.handle}. Credibility score: ${(msg.credibility * 100).toFixed(0)}%. Geolocated near (${msg.position.lat.toFixed(3)}, ${msg.position.lng.toFixed(3)}). Cross-referenced with SOS queue before escalation.`;
    case 'sos':
      return `SOS request "${msg.request.id}" received at tick ${msg.tick}. Priority: ${msg.request.priority}, ${msg.request.peopleCount} people affected. Status: ${msg.request.status}. Automatically routed to Resource agent for nearest-vehicle dispatch.`;
    case 'shelter':
      return `Shelter agent monitoring ${msg.shelterName}. Occupancy at ${msg.occupied}/${msg.capacity} (${Math.round((msg.occupied / msg.capacity) * 100)}%). Status: ${msg.status}. Alerts triggered when occupancy exceeds 80% threshold.`;
    case 'recommendation':
      return `Decision Support agent generated recommendation "${msg.recommendation.title}". Source: ${msg.recommendation.source}. Status: ${msg.recommendation.status}. Related entities: ${msg.recommendation.relatedIds.join(', ') || 'none'}. Awaiting human-in-the-loop approval.`;
    case 'report':
      return `Government Report agent compiled situation report at tick ${msg.tick}. Metrics snapshot: ${msg.metrics.totalSOS} SOS, ${msg.metrics.activeVehicles} active vehicles, ${msg.metrics.floodedAreaKm2.toFixed(1)} km² flooded. Distributed to all consuming agents.`;
    default:
      return 'No detailed explanation available for this message type.';
  }
}
