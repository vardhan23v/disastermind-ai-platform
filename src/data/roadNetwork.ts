import type { RoadGraph } from '../types';

/**
 * Road network for the fictional coastal city of Kharapur.
 * Nodes are key intersections; edges represent road segments with travel times.
 */
export const ROAD_GRAPH: RoadGraph = {
  nodes: {
    // ─── Old Port area ──────────────────────────────────────────────────────
    n_port_1: { id: 'n_port_1', position: { lat: 17.405, lng: 83.190 }, district: 'Old Port' },
    n_port_2: { id: 'n_port_2', position: { lat: 17.402, lng: 83.195 }, district: 'Old Port' },
    n_port_3: { id: 'n_port_3', position: { lat: 17.408, lng: 83.198 }, district: 'Old Port' },

    // ─── Fisherman's Colony ─────────────────────────────────────────────────
    n_fc_1: { id: 'n_fc_1', position: { lat: 17.408, lng: 83.208 }, district: "Fisherman's Colony" },
    n_fc_2: { id: 'n_fc_2', position: { lat: 17.412, lng: 83.205 }, district: "Fisherman's Colony" },
    n_fc_3: { id: 'n_fc_3', position: { lat: 17.410, lng: 83.215 }, district: "Fisherman's Colony" },

    // ─── Market District ────────────────────────────────────────────────────
    n_mkt_1: { id: 'n_mkt_1', position: { lat: 17.392, lng: 83.218 }, district: 'Market District' },
    n_mkt_2: { id: 'n_mkt_2', position: { lat: 17.395, lng: 83.222 }, district: 'Market District' },
    n_mkt_3: { id: 'n_mkt_3', position: { lat: 17.388, lng: 83.225 }, district: 'Market District' },
    n_mkt_4: { id: 'n_mkt_4', position: { lat: 17.390, lng: 83.230 }, district: 'Market District' },

    // ─── Civil Lines ────────────────────────────────────────────────────────
    n_cl_1: { id: 'n_cl_1', position: { lat: 17.396, lng: 83.235 }, district: 'Civil Lines' },
    n_cl_2: { id: 'n_cl_2', position: { lat: 17.393, lng: 83.242 }, district: 'Civil Lines' },
    n_cl_3: { id: 'n_cl_3', position: { lat: 17.398, lng: 83.240 }, district: 'Civil Lines' },

    // ─── Medical Quarter ────────────────────────────────────────────────────
    n_med_1: { id: 'n_med_1', position: { lat: 17.385, lng: 83.225 }, district: 'Medical Quarter' },
    n_med_2: { id: 'n_med_2', position: { lat: 17.380, lng: 83.232 }, district: 'Medical Quarter' },
    n_med_3: { id: 'n_med_3', position: { lat: 17.378, lng: 83.238 }, district: 'Medical Quarter' },

    // ─── University Area ────────────────────────────────────────────────────
    n_uni_1: { id: 'n_uni_1', position: { lat: 17.375, lng: 83.212 }, district: 'University Area' },
    n_uni_2: { id: 'n_uni_2', position: { lat: 17.370, lng: 83.218 }, district: 'University Area' },
    n_uni_3: { id: 'n_uni_3', position: { lat: 17.368, lng: 83.225 }, district: 'University Area' },

    // ─── Industrial Estate ──────────────────────────────────────────────────
    n_ind_1: { id: 'n_ind_1', position: { lat: 17.365, lng: 83.245 }, district: 'Industrial Estate' },
    n_ind_2: { id: 'n_ind_2', position: { lat: 17.360, lng: 83.250 }, district: 'Industrial Estate' },
    n_ind_3: { id: 'n_ind_3', position: { lat: 17.370, lng: 83.255 }, district: 'Industrial Estate' },

    // ─── Suburban North ─────────────────────────────────────────────────────
    n_sn_1: { id: 'n_sn_1', position: { lat: 17.400, lng: 83.250 }, district: 'Suburban North' },
    n_sn_2: { id: 'n_sn_2', position: { lat: 17.403, lng: 83.255 }, district: 'Suburban North' },
    n_sn_3: { id: 'n_sn_3', position: { lat: 17.398, lng: 83.260 }, district: 'Suburban North' },

    // ─── Suburban South ─────────────────────────────────────────────────────
    n_ss_1: { id: 'n_ss_1', position: { lat: 17.358, lng: 83.230 }, district: 'Suburban South' },
    n_ss_2: { id: 'n_ss_2', position: { lat: 17.352, lng: 83.238 }, district: 'Suburban South' },
    n_ss_3: { id: 'n_ss_3', position: { lat: 17.350, lng: 83.245 }, district: 'Suburban South' },

    // ─── Coastal Highway ────────────────────────────────────────────────────
    n_ch_1: { id: 'n_ch_1', position: { lat: 17.400, lng: 83.178 }, district: 'Coastal Highway' },
    n_ch_2: { id: 'n_ch_2', position: { lat: 17.395, lng: 83.185 }, district: 'Coastal Highway' },
    n_ch_3: { id: 'n_ch_3', position: { lat: 17.390, lng: 83.190 }, district: 'Coastal Highway' },

    // ─── River Delta ────────────────────────────────────────────────────────
    n_rd_1: { id: 'n_rd_1', position: { lat: 17.370, lng: 83.265 }, district: 'River Delta' },
    n_rd_2: { id: 'n_rd_2', position: { lat: 17.378, lng: 83.268 }, district: 'River Delta' },
    n_rd_3: { id: 'n_rd_3', position: { lat: 17.382, lng: 83.262 }, district: 'River Delta' },

    // ─── Mangrove Belt ──────────────────────────────────────────────────────
    n_mb_1: { id: 'n_mb_1', position: { lat: 17.355, lng: 83.195 }, district: 'Mangrove Belt' },
    n_mb_2: { id: 'n_mb_2', position: { lat: 17.350, lng: 83.200 }, district: 'Mangrove Belt' },
    n_mb_3: { id: 'n_mb_3', position: { lat: 17.352, lng: 83.190 }, district: 'Mangrove Belt' },

    // ─── Bridge nodes (spanning the river) ──────────────────────────────────
    n_bridge_n: { id: 'n_bridge_n', position: { lat: 17.385, lng: 83.258 }, district: 'River Delta' },
    n_bridge_s: { id: 'n_bridge_s', position: { lat: 17.375, lng: 83.260 }, district: 'River Delta' },
    n_bridge_e: { id: 'n_bridge_e', position: { lat: 17.380, lng: 83.270 }, district: 'River Delta' },
  },

  edges: [
// ─── Old Port internal ──────────────────────────────────────────────────
    { id: 'e_port_12', from: 'n_port_1', to: 'n_port_2', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },
    { id: 'e_port_23', from: 'n_port_2', to: 'n_port_3', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },
    { id: 'e_port_31', from: 'n_port_3', to: 'n_port_1', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },

    // ─── Fisherman's Colony internal ────────────────────────────────────────
    { id: 'e_fc_12', from: 'n_fc_1', to: 'n_fc_2', travelTimeS: 90, distanceM: 450, isBridge: false, oneWay: false },
    { id: 'e_fc_13', from: 'n_fc_1', to: 'n_fc_3', travelTimeS: 150, distanceM: 750, isBridge: false, oneWay: false },
    { id: 'e_fc_23', from: 'n_fc_2', to: 'n_fc_3', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },

    // ─── Market District internal ───────────────────────────────────────────
    { id: 'e_mkt_12', from: 'n_mkt_1', to: 'n_mkt_2', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },
    { id: 'e_mkt_13', from: 'n_mkt_1', to: 'n_mkt_3', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },
    { id: 'e_mkt_24', from: 'n_mkt_2', to: 'n_mkt_4', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },
    { id: 'e_mkt_34', from: 'n_mkt_3', to: 'n_mkt_4', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },

    // ─── Civil Lines internal ───────────────────────────────────────────────
    { id: 'e_cl_12', from: 'n_cl_1', to: 'n_cl_2', travelTimeS: 130, distanceM: 650, isBridge: false, oneWay: false },
    { id: 'e_cl_13', from: 'n_cl_1', to: 'n_cl_3', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },
    { id: 'e_cl_23', from: 'n_cl_2', to: 'n_cl_3', travelTimeS: 110, distanceM: 550, isBridge: false, oneWay: false },

    // ─── Medical Quarter internal ───────────────────────────────────────────
    { id: 'e_med_12', from: 'n_med_1', to: 'n_med_2', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },
    { id: 'e_med_23', from: 'n_med_2', to: 'n_med_3', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },
    { id: 'e_med_31', from: 'n_med_3', to: 'n_med_1', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },

    // ─── University Area internal ───────────────────────────────────────────
    { id: 'e_uni_12', from: 'n_uni_1', to: 'n_uni_2', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },
    { id: 'e_uni_23', from: 'n_uni_2', to: 'n_uni_3', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },
    { id: 'e_uni_31', from: 'n_uni_3', to: 'n_uni_1', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },

    // ─── Industrial Estate internal ─────────────────────────────────────────
    { id: 'e_ind_12', from: 'n_ind_1', to: 'n_ind_2', travelTimeS: 110, distanceM: 550, isBridge: false, oneWay: false },
    { id: 'e_ind_23', from: 'n_ind_2', to: 'n_ind_3', travelTimeS: 130, distanceM: 650, isBridge: false, oneWay: false },
    { id: 'e_ind_31', from: 'n_ind_3', to: 'n_ind_1', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },

    // ─── Suburban North internal ────────────────────────────────────────────
    { id: 'e_sn_12', from: 'n_sn_1', to: 'n_sn_2', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },
    { id: 'e_sn_13', from: 'n_sn_1', to: 'n_sn_3', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },
    { id: 'e_sn_23', from: 'n_sn_2', to: 'n_sn_3', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },

    // ─── Suburban South internal ────────────────────────────────────────────
    { id: 'e_ss_12', from: 'n_ss_1', to: 'n_ss_2', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },
    { id: 'e_ss_23', from: 'n_ss_2', to: 'n_ss_3', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },
    { id: 'e_ss_31', from: 'n_ss_3', to: 'n_ss_1', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },

    // ─── Coastal Highway internal ───────────────────────────────────────────
    { id: 'e_ch_12', from: 'n_ch_1', to: 'n_ch_2', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },
    { id: 'e_ch_23', from: 'n_ch_2', to: 'n_ch_3', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },

    // ─── River Delta internal ───────────────────────────────────────────────
    { id: 'e_rd_12', from: 'n_rd_1', to: 'n_rd_2', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },
    { id: 'e_rd_13', from: 'n_rd_1', to: 'n_rd_3', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },
    { id: 'e_rd_23', from: 'n_rd_2', to: 'n_rd_3', travelTimeS: 130, distanceM: 650, isBridge: false, oneWay: false },

    // ─── Mangrove Belt internal ─────────────────────────────────────────────
    { id: 'e_mb_12', from: 'n_mb_1', to: 'n_mb_2', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },
    { id: 'e_mb_23', from: 'n_mb_2', to: 'n_mb_3', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },
    { id: 'e_mb_31', from: 'n_mb_3', to: 'n_mb_1', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },
// ═══════════════════════════════════════════════════════════════════════
    // INTER-DISTRICT CONNECTIONS
    // ═══════════════════════════════════════════════════════════════════════

    // Old Port ↔ Fisherman's Colony
    { id: 'e_port_fc', from: 'n_port_3', to: 'n_fc_1', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },
    { id: 'e_fc_port', from: 'n_fc_1', to: 'n_port_3', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },

    // Old Port ↔ Coastal Highway
    { id: 'e_port_ch', from: 'n_port_1', to: 'n_ch_2', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },

    // Fisherman's Colony ↔ Market District
    { id: 'e_fc_mkt', from: 'n_fc_3', to: 'n_mkt_1', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },

    // Market District ↔ Medical Quarter
    { id: 'e_mkt_med', from: 'n_mkt_3', to: 'n_med_1', travelTimeS: 100, distanceM: 500, isBridge: false, oneWay: false },

    // Market District ↔ Civil Lines
    { id: 'e_mkt_cl', from: 'n_mkt_4', to: 'n_cl_1', travelTimeS: 120, distanceM: 600, isBridge: false, oneWay: false },

    // Medical Quarter ↔ University Area
    { id: 'e_med_uni', from: 'n_med_1', to: 'n_uni_3', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },

    // Medical Quarter ↔ Civil Lines
    { id: 'e_med_cl', from: 'n_med_3', to: 'n_cl_2', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },

    // University Area ↔ Market District
    { id: 'e_uni_mkt', from: 'n_uni_1', to: 'n_mkt_1', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },

    // University Area ↔ Suburban South
    { id: 'e_uni_ss', from: 'n_uni_3', to: 'n_ss_1', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },

    // Civil Lines ↔ Suburban North
    { id: 'e_cl_sn', from: 'n_cl_3', to: 'n_sn_1', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },

    // Civil Lines ↔ Industrial Estate
    { id: 'e_cl_ind', from: 'n_cl_2', to: 'n_ind_1', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },

    // Industrial Estate ↔ Suburban North
    { id: 'e_ind_sn', from: 'n_ind_3', to: 'n_sn_3', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },

    // Industrial Estate ↔ Suburban South
    { id: 'e_ind_ss', from: 'n_ind_2', to: 'n_ss_3', travelTimeS: 140, distanceM: 700, isBridge: false, oneWay: false },

    // Suburban South ↔ Mangrove Belt
    { id: 'e_ss_mb', from: 'n_ss_1', to: 'n_mb_1', travelTimeS: 220, distanceM: 1100, isBridge: false, oneWay: false },

    // Mangrove Belt ↔ Coastal Highway
    { id: 'e_mb_ch', from: 'n_mb_3', to: 'n_ch_3', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },

    // Coastal Highway ↔ Old Port (alternate)
    { id: 'e_ch_port2', from: 'n_ch_2', to: 'n_port_2', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },

    // ═══════════════════════════════════════════════════════════════════════
    // BRIDGE CROSSINGS (over the Kharapur River)
    // ═══════════════════════════════════════════════════════════════════════

    // North Bridge: Civil Lines side ↔ River Delta
    { id: 'e_bridge_north', from: 'n_cl_2', to: 'n_bridge_n', travelTimeS: 90, distanceM: 450, isBridge: true, oneWay: false },
    { id: 'e_bridge_n_rd', from: 'n_bridge_n', to: 'n_rd_3', travelTimeS: 80, distanceM: 400, isBridge: true, oneWay: false },

    // South Bridge: Medical Quarter side ↔ River Delta
    { id: 'e_bridge_south', from: 'n_med_3', to: 'n_bridge_s', travelTimeS: 100, distanceM: 500, isBridge: true, oneWay: false },
    { id: 'e_bridge_s_rd', from: 'n_bridge_s', to: 'n_rd_1', travelTimeS: 90, distanceM: 450, isBridge: true, oneWay: false },

    // East Bridge: River Delta ↔ far bank
    { id: 'e_bridge_east', from: 'n_rd_2', to: 'n_bridge_e', travelTimeS: 60, distanceM: 300, isBridge: true, oneWay: false },

    // Bridge interconnects
    { id: 'e_bridge_ns', from: 'n_bridge_n', to: 'n_bridge_s', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },
    { id: 'e_bridge_se', from: 'n_bridge_s', to: 'n_bridge_e', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },
    { id: 'e_bridge_ne', from: 'n_bridge_n', to: 'n_bridge_e', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },

    // ═══════════════════════════════════════════════════════════════════════
    // MAJOR ARTERIAL ROADS (longer connections)
    // ═══════════════════════════════════════════════════════════════════════

    // Coastal Highway (north-south arterial)
    { id: 'e_artery_ch_n', from: 'n_ch_1', to: 'n_sn_2', travelTimeS: 300, distanceM: 1500, isBridge: false, oneWay: false },
    { id: 'e_artery_ch_s', from: 'n_ch_3', to: 'n_mb_2', travelTimeS: 280, distanceM: 1400, isBridge: false, oneWay: false },

    // East-West arterial through city centre
    { id: 'e_artery_ew_1', from: 'n_fc_3', to: 'n_mkt_2', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },
    { id: 'e_artery_ew_2', from: 'n_mkt_2', to: 'n_cl_1', travelTimeS: 220, distanceM: 1100, isBridge: false, oneWay: false },
    { id: 'e_artery_ew_3', from: 'n_cl_1', to: 'n_sn_1', travelTimeS: 240, distanceM: 1200, isBridge: false, oneWay: false },

    // North-South arterial (University to Industrial)
    { id: 'e_artery_ns_1', from: 'n_uni_2', to: 'n_med_2', travelTimeS: 220, distanceM: 1100, isBridge: false, oneWay: false },
    { id: 'e_artery_ns_2', from: 'n_med_2', to: 'n_ind_1', travelTimeS: 240, distanceM: 1200, isBridge: false, oneWay: false },

    // Ring road connectors
    { id: 'e_ring_1', from: 'n_sn_3', to: 'n_rd_1', travelTimeS: 260, distanceM: 1300, isBridge: false, oneWay: false },
    { id: 'e_ring_2', from: 'n_rd_3', to: 'n_ind_3', travelTimeS: 200, distanceM: 1000, isBridge: false, oneWay: false },
    { id: 'e_ring_3', from: 'n_ind_2', to: 'n_ss_2', travelTimeS: 180, distanceM: 900, isBridge: false, oneWay: false },
    { id: 'e_ring_4', from: 'n_ss_2', to: 'n_mb_2', travelTimeS: 160, distanceM: 800, isBridge: false, oneWay: false },
  ],
};