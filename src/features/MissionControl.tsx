import { useState, useCallback } from 'react';
import { useDisplayState } from '../hooks/useDisplayState';
import { DisasterMap } from '../components/Map/DisasterMap';
import { TimelineSlider } from '../components/Dashboard/TimelineSlider';
import { AgentFeed } from '../components/Dashboard/AgentFeed';
import { AnalyticsBar } from '../components/Dashboard/AnalyticsBar';
import { RecommendationPanel } from '../components/Dashboard/RecommendationPanel';
import { SOSTriageQueue } from '../components/Dashboard/SOSTriageQueue';
import { ShelterPanel } from '../components/Dashboard/ShelterPanel';
import { ResourcePanel } from '../components/Dashboard/ResourcePanel';
import { AlertBanner } from '../components/Dashboard/AlertBanner';
import { SitrepGenerator } from '../components/Dashboard/SitrepGenerator';
import { DamageAssessment, computeDamageReport } from '../components/Dashboard/DamageAssessment';
import { formatTime } from '../utils/formatting';

const DEFAULT_LAYERS: Record<string, boolean> = {
  floods: true,
  weather: true,
  vehicles: true,
  sos: true,
  routes: true,
  facilities: true,
};

const SPEED_OPTIONS = [1, 2, 4] as const;

export function MissionControl() {
  const {
    worldState,
    isPlaying,
    speed,
    displayState,
    displayTick,
    isScrubbingFuture,
    handleScrub,
    handleSimulate,
    handleReset,
    handlePlayPause,
    setSpeed,
    SCENARIO_TOTAL_TICKS,
  } = useDisplayState();

  const [activeLayers, setActiveLayers] = useState<Record<string, boolean>>(DEFAULT_LAYERS);

  const toggleLayer = useCallback((layer: string) => {
    setActiveLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  }, []);

  return (
    <div className="mission-control">
      <header className="mc-topbar">
        <div className="mc-brand">
          <span className="mc-logo">◈</span>
          <span className="mc-title">DisasterMind AI</span>
          <span className={`mc-alert-badge mc-alert-${worldState.alertLevel}`}>
            {worldState.alertLevel.toUpperCase()}
          </span>
        </div>
        <div className="mc-clock">
          <span className="mc-clock-time">{formatTime(displayTick)}</span>
          <span className="mc-clock-label">LOCAL TIME</span>
        </div>
      </header>

      <AlertBanner level={displayState.alertLevel} />
      <AnalyticsBar stats={displayState} />

      <div className="mc-main">
        <div className="mc-map-area">
          <DisasterMap
            worldState={displayState}
            activeLayers={activeLayers}
            onToggleLayer={toggleLayer}
          />
          {isScrubbingFuture && (
            <div className="mc-prediction-overlay">
              <span>PREDICTED — t+{displayTick - worldState.tick} ticks</span>
            </div>
          )}
        </div>

        <aside className="mc-feed-panel">
          <RecommendationPanel recommendations={displayState.recommendations} />
          <SOSTriageQueue sosQueue={displayState.sosQueue} />
          <ShelterPanel shelters={displayState.shelters} />
          <ResourcePanel facilities={displayState.hospitals} />
          <SitrepGenerator worldState={displayState} />
          <DamageAssessment report={computeDamageReport(displayState)} />
          <div className="mc-feed-header">
            <h3>Agent Feed</h3>
            <span className="mc-feed-count">{worldState.eventLog.length} events</span>
          </div>
          <AgentFeed />
        </aside>
      </div>

      <footer className="mc-controls">
        <div className="mc-playback">
          <button
            className="mc-btn mc-btn-simulate"
            onClick={handleSimulate}
            disabled={worldState.isRunning}
          >
            ⚡ Simulate Cyclone
          </button>

          <button className="mc-btn mc-btn-icon" onClick={handlePlayPause} title={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? '⏸' : '▶'}
          </button>

          <button className="mc-btn mc-btn-icon" onClick={handleReset} title="Reset">
            ↺
          </button>

          <div className="mc-speed-group">
            {SPEED_OPTIONS.map((s) => (
              <button
                key={s}
                className={`mc-btn mc-btn-speed ${speed === s ? 'mc-btn-speed-active' : ''}`}
                onClick={() => setSpeed(s)}
              >
                {s}×
              </button>
            ))}
          </div>

          <div className="mc-tick-display">
            <span className="mc-tick-value">Tick {displayTick}</span>
            <span className="mc-tick-max">/ {SCENARIO_TOTAL_TICKS}</span>
          </div>
        </div>

        <div className="mc-timeline-area">
          <TimelineSlider
            min={-24}
            max={SCENARIO_TOTAL_TICKS + 24}
            value={displayTick}
            onChange={handleScrub}
          />
        </div>
      </footer>
    </div>
  );
}
