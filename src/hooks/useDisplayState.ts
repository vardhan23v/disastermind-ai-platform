import { useState, useCallback, useMemo } from 'react';
import { useSimulationStore } from '../simulation/store';
import { SCENARIO_TOTAL_TICKS } from '../constants';

export function useDisplayState() {
  const worldState = useSimulationStore((s) => s.worldState);
  const tick = useSimulationStore((s) => s.tick);
  const isPlaying = useSimulationStore((s) => s.isPlaying);
  const speed = useSimulationStore((s) => s.speed);
  const predictedStates = useSimulationStore((s) => s.predictedStates);
  const startSimulation = useSimulationStore((s) => s.startSimulation);
  const reset = useSimulationStore((s) => s.reset);
  const togglePlayback = useSimulationStore((s) => s.togglePlayback);
  const setSpeed = useSimulationStore((s) => s.setSpeed);
  const generatePredictions = useSimulationStore((s) => s.generatePredictions);

  const [scrubTick, setScrubTick] = useState<number>(0);

  const handleScrub = useCallback(
    (newTick: number) => {
      setScrubTick(newTick);
      if (newTick > tick) {
        generatePredictions(newTick);
      }
    },
    [tick, generatePredictions],
  );

  const displayState = useMemo(() => {
    if (scrubTick <= tick) return worldState;
    const idx = scrubTick - tick - 1;
    if (idx >= 0 && idx < predictedStates.length) {
      return predictedStates[idx];
    }
    return worldState;
  }, [scrubTick, tick, worldState, predictedStates]);

  const isScrubbingFuture = scrubTick > tick;
  const displayTick = scrubTick > 0 ? scrubTick : tick;

  const handleSimulate = useCallback(() => {
    startSimulation('disaster-demo-seed');
    setScrubTick(0);
  }, [startSimulation]);

  const handleReset = useCallback(() => {
    reset();
    setScrubTick(0);
  }, [reset]);

  const handlePlayPause = useCallback(() => {
    togglePlayback();
    if (!isPlaying) {
      setScrubTick(tick);
    }
  }, [togglePlayback, isPlaying, tick]);

  return {
    worldState,
    tick,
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
  };
}
