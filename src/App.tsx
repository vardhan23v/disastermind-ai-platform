import { useState } from 'react';
import { MissionControl } from './features/MissionControl';
import { CitizenPortal } from './components/Dashboard/CitizenPortal';

function App() {
  const [showPortal, setShowPortal] = useState(false);

  return (
    <>
      <MissionControl />
      <button
        className="citizen-portal-toggle"
        onClick={() => setShowPortal(true)}
        type="button"
        title="Open Citizen Portal"
      >
        📱
      </button>
      {showPortal && <CitizenPortal onClose={() => setShowPortal(false)} />}
      <div className="sim-watermark">Simulation / Demo</div>
    </>
  );
}

export default App;

