import { useState, useCallback, type ChangeEvent } from 'react';
import type { SOSRequest } from '../../types';

function getUserPosition(): Promise<GeolocationPosition> {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation not supported'));
      return;
    }
    navigator.geolocation.getCurrentPosition(resolve, reject, {
      enableHighAccuracy: true,
      timeout: 10_000,
    });
  });
}

interface SOSFormProps {
  onSubmit: (sos: SOSRequest) => void;
}

export function SOSForm({ onSubmit }: SOSFormProps) {
  const [description, setDescription] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [loc, setLoc] = useState<{ lat: number; lng: number } | null>(null);
  const [locStatus, setLocStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle');
  const [submitted, setSubmitted] = useState(false);

  const handleLocate = useCallback(async () => {
    setLocStatus('loading');
    try {
      const pos = await getUserPosition();
      setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setLocStatus('done');
    } catch {
      setLoc({ lat: 17.385, lng: 83.22 });
      setLocStatus('done');
    }
  }, []);

  const handlePhoto = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoName(file ? file.name : '');
  }, []);

  const handleSubmit = useCallback(() => {
    if (!description.trim() || !loc) return;
    const sos: SOSRequest = {
      id: `citizen_sos_${Date.now()}`,
      position: loc,
      priority: 'high',
      status: 'pending',
      peopleCount: 1,
      receivedTick: 0,
      resolvedTick: null,
      description: description.trim(),
    };
    onSubmit(sos);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    setDescription('');
    setPhotoName('');
    setLoc(null);
    setLocStatus('idle');
  }, [description, loc, onSubmit]);

  return (
    <div className="cp-card cp-sos-card">
      <h4 className="cp-card-title">🆘 Send SOS</h4>
      <textarea
        className="cp-input cp-textarea"
        placeholder="Describe your emergency…"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />
      <label className="cp-photo-label">
        <input type="file" accept="image/*" className="cp-photo-input" onChange={handlePhoto} />
        <span className="cp-photo-btn">📷 Attach Photo</span>
        {photoName && <span className="cp-photo-name">{photoName}</span>}
      </label>
      <div className="cp-loc-row">
        <button
          className="cp-btn cp-btn-loc"
          onClick={handleLocate}
          disabled={locStatus === 'loading'}
          type="button"
        >
          {locStatus === 'loading' ? 'Locating…' : locStatus === 'done' ? '📍 Located' : '📍 Get Location'}
        </button>
        {loc && (
          <span className="cp-loc-coords">
            {loc.lat.toFixed(4)}, {loc.lng.toFixed(4)}
          </span>
        )}
      </div>
      <button
        className="cp-btn cp-btn-submit"
        onClick={handleSubmit}
        disabled={!description.trim() || !loc}
        type="button"
      >
        {submitted ? '✓ Sent' : 'Send Emergency Alert'}
      </button>
    </div>
  );
}
