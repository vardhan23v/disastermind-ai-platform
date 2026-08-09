import { jsPDF } from 'jspdf';
import type { WorldState, AgentMessage } from '../../types';
import { formatTime } from '../../utils/formatting';

export function generateSitrepPdf(worldState: WorldState): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const margin = 16;
  let y = 16;

  const addText = (text: string, x: number, yy: number, opts?: { bold?: boolean; size?: number; color?: string }) => {
    const size = opts?.size ?? 11;
    doc.setFontSize(size);
    doc.setFont('helvetica', opts?.bold ? 'bold' : 'normal');
    if (opts?.color) {
      const rgb = hexToRgb(opts.color);
      if (rgb) doc.setTextColor(rgb.r, rgb.g, rgb.b);
    } else {
      doc.setTextColor(20, 20, 20);
    }
    doc.text(text, x, yy);
  };

  const addLine = (yy: number) => {
    doc.setDrawColor(200, 200, 200);
    doc.line(margin, yy, pageW - margin, yy);
  };

  addText('DISASTERMIND AI — SITUATION REPORT', margin, y, { bold: true, size: 16, color: '#0f172a' });
  y += 8;
  addText(`Generated: ${new Date().toLocaleString()}`, margin, y, { size: 9, color: '#64748b' });
  y += 6;
  addText(`Scenario Tick: ${worldState.tick} · Local Time: ${formatTime(worldState.tick)}`, margin, y, { size: 9, color: '#64748b' });
  y += 10;
  addLine(y);
  y += 8;

  addText('EXECUTIVE SUMMARY', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;
  addText(`Current Alert Level: ${worldState.alertLevel.toUpperCase()}`, margin, y);
  y += 6;
  addText(`Rainfall: ${worldState.rainfall} mm/h · River Level: ${worldState.riverLevel} m`, margin, y);
  y += 6;
  addText(`Active Flood Zones: ${worldState.floodPolygons.length}`, margin, y);
  y += 6;
  addText(`Total SOS Requests: ${worldState.sosQueue.length}`, margin, y);
  y += 10;
  addLine(y);
  y += 8;

  addText('EVENT TIMELINE', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;

  const timeline = worldState.eventLog.slice(-40);
  for (const msg of timeline) {
    if (y > 270) { doc.addPage(); y = 16; }
    const time = formatTime(msg.tick);
    const kind = msg.kind.toUpperCase().replace('_', ' ');
    addText(`[${time}] ${kind}`, margin, y, { bold: true, size: 9, color: '#334155' });
    y += 5;
    const body = sitrepBody(msg);
    const lines = doc.splitTextToSize(body, pageW - margin * 2);
    addText(lines, margin + 4, y, { size: 9, color: '#475569' });
    y += lines.length * 3.8 + 3;
  }

  y += 4;
  addLine(y);
  y += 8;

  addText('RESOURCES DEPLOYED', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;
  const activeVehicles = worldState.vehicles.filter((v) => v.status === 'dispatched');
  const stuckVehicles = worldState.vehicles.filter((v) => v.status === 'stuck');
  addText(`Active Vehicles: ${activeVehicles.length}`, margin, y);
  y += 6;
  addText(`Stuck / Out-of-Fuel Vehicles: ${stuckVehicles.length}`, margin, y);
  y += 6;
  for (const v of activeVehicles.slice(0, 8)) {
    if (y > 270) { doc.addPage(); y = 16; }
    addText(`  · ${v.id} (${v.kind}) — fuel ${Math.round(v.fuel * 100)}%`, margin + 4, y, { size: 9, color: '#475569' });
    y += 5;
  }
  y += 4;
  addLine(y);
  y += 8;

  addText('SOS REQUESTS', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;
  const resolved = worldState.sosQueue.filter((s) => s.status === 'rescued');
  const pending = worldState.sosQueue.filter((s) => s.status === 'pending');
  const assigned = worldState.sosQueue.filter((s) => s.status === 'assigned' || s.status === 'in_progress');
  addText(`Resolved: ${resolved.length}`, margin, y);
  y += 6;
  addText(`In Progress: ${assigned.length}`, margin, y);
  y += 6;
  addText(`Pending: ${pending.length}`, margin, y);
  y += 6;
  const peopleRescued = resolved.reduce((sum, s) => sum + s.peopleCount, 0);
  addText(`People Rescued: ${peopleRescued}`, margin, y);
  y += 10;
  addLine(y);
  y += 8;

  addText('CASUALTIES PREVENTED (EST.)', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;
  addText(`Estimated Lives Saved: ${Math.round(peopleRescued * 0.85)}`, margin, y);
  y += 10;
  addLine(y);
  y += 8;

  addText('FORECAST', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;
  const lastWeather = [...worldState.eventLog].reverse().find((m) => m.kind === 'weather');
  if (lastWeather && lastWeather.kind === 'weather') {
    addText(`Rainfall trending: ${lastWeather.rainfallMmH > 60 ? 'Severe' : lastWeather.rainfallMmH > 30 ? 'Moderate' : 'Light'}`, margin, y);
    y += 6;
    addText(`Wind Speed: ${lastWeather.windSpeedKmH} km/h`, margin, y);
    y += 6;
    addText(`River Level: ${lastWeather.riverLevelM} m`, margin, y);
    y += 6;
  } else {
    addText('No recent weather data available.', margin, y);
    y += 6;
  }
  y += 4;
  addLine(y);
  y += 8;

  addText('ACTIONS TAKEN', margin, y, { bold: true, size: 13, color: '#0f172a' });
  y += 7;
  const approvedRecs = worldState.recommendations.filter((r) => r.status === 'approved');
  addText(`Approved Recommendations: ${approvedRecs.length}`, margin, y);
  y += 6;
  for (const r of approvedRecs.slice(0, 10)) {
    if (y > 270) { doc.addPage(); y = 16; }
    const txt = `  · ${r.title}`;
    const lines = doc.splitTextToSize(txt, pageW - margin * 2 - 4);
    addText(lines, margin + 4, y, { size: 9, color: '#475569' });
    y += lines.length * 3.8 + 2;
  }

  const closedRoads = worldState.closedRoadIds.length;
  if (closedRoads > 0) {
    y += 2;
    addText(`Roads Closed: ${closedRoads}`, margin, y);
    y += 6;
  }

  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  const footerY = y > 270 ? 285 : y + 10;
  doc.text('DisasterMind AI · Generated for training purposes · No real emergency data', margin, footerY);

  return doc;
}

function sitrepBody(msg: AgentMessage): string {
  switch (msg.kind) {
    case 'weather':
      return `${msg.rainfallMmH} mm/h rainfall · ${msg.windSpeedKmH} km/h wind · river ${msg.riverLevelM} m · alert ${msg.alertLevel}`;
    case 'flood':
      return `${msg.newPolygons.length} new flood zone(s) detected`;
    case 'resource':
      return `Vehicle ${msg.vehicleId}: ${msg.vehicleStatus} · fuel ${Math.round(msg.fuel * 100)}%`;
    case 'evacuation':
      return `Zone ${msg.zoneName}: ${msg.peopleAffected.toLocaleString()} people advised to evacuate`;
    case 'satellite':
      return 'Satellite imagery captured';
    case 'social_media':
      return `${msg.handle}: "${msg.text}" (credibility ${(msg.credibility * 100).toFixed(0)}%)`;
    case 'sos':
      return `${msg.request.description} — ${msg.request.peopleCount} people · ${msg.request.priority}`;
    case 'shelter':
      return `${msg.shelterName}: ${msg.occupied}/${msg.capacity} occupied`;
    case 'recommendation':
      return `${msg.recommendation.title} — ${msg.recommendation.status}`;
    case 'report':
      return `${msg.summary} · SOS ${msg.metrics.totalSOS} · Vehicles ${msg.metrics.activeVehicles} · Flooded ${msg.metrics.floodedAreaKm2.toFixed(1)} km²`;
    default:
      return '';
  }
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const m = hex.replace('#', '').match(/^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (!m) return null;
  return { r: parseInt(m[1], 16), g: parseInt(m[2], 16), b: parseInt(m[3], 16) };
}
