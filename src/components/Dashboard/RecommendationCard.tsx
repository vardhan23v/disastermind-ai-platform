import { useState, useCallback, useMemo } from 'react';
import type { Recommendation, WorldState } from '../../types';
import { ConfidenceMeter } from '../UI/ConfidenceMeter';
import { useSimulationStore } from '../../simulation/store';
import { computeConfidence, computeFactors } from './RecommendationLogic';

interface RecommendationCardProps {
  rec: Recommendation;
  worldState: WorldState;
}

export function RecommendationCard({ rec, worldState }: RecommendationCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(rec.description);

  const approveRecommendation = useSimulationStore((s) => s.approveRecommendation);
  const rejectRecommendation = useSimulationStore((s) => s.rejectRecommendation);
  const modifyRecommendation = useSimulationStore((s) => s.modifyRecommendation);

  const confidence = useMemo(
    () => rec.confidence ?? computeConfidence(rec, worldState),
    [rec, worldState],
  );

  const factors = useMemo(
    () => rec.factors ?? computeFactors(rec, worldState),
    [rec, worldState],
  );

  const handleApprove = useCallback(() => {
    approveRecommendation(rec.id);
  }, [approveRecommendation, rec.id]);

  const handleReject = useCallback(() => {
    rejectRecommendation(rec.id);
  }, [rejectRecommendation, rec.id]);

  const handleModify = useCallback(() => {
    if (editing) {
      modifyRecommendation(rec.id, editText);
      setEditing(false);
    } else {
      setEditing(true);
    }
  }, [editing, editText, modifyRecommendation, rec.id]);

  const statusClass =
    rec.status === 'approved'
      ? 'rec-status-approved'
      : rec.status === 'rejected'
        ? 'rec-status-rejected'
        : 'rec-status-proposed';

  return (
    <div className={`rec-card ${statusClass}`}>
      <div className="rec-card-header">
        <div className="rec-card-title-row">
          <h4 className="rec-card-title">{rec.title}</h4>
          <ConfidenceMeter score={confidence} size={48} />
        </div>
        <span className="rec-card-source">{rec.source.replace('_', ' ')}</span>
      </div>

      <div className="rec-card-body">
        {editing ? (
          <textarea
            className="rec-edit-textarea"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            rows={3}
            autoFocus
          />
        ) : (
          <p className="rec-card-description">{rec.description}</p>
        )}

        <button
          className="rec-why-toggle"
          onClick={() => setExpanded((prev) => !prev)}
          type="button"
        >
          {expanded ? '▾ Why' : '▸ Why'}
        </button>

        {expanded && (
          <div className="rec-why-section">
            <div className="rec-why-header">Contributing factors</div>
            <ul className="rec-why-list">
              {factors.map((f, i) => (
                <li key={i}>{f}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {rec.status === 'proposed' && (
        <div className="rec-card-actions">
          <button className="rec-btn rec-btn-approve" onClick={handleApprove} type="button">
            Approve
          </button>
          <button className="rec-btn rec-btn-modify" onClick={handleModify} type="button">
            {editing ? 'Save' : 'Modify'}
          </button>
          <button className="rec-btn rec-btn-reject" onClick={handleReject} type="button">
            Reject
          </button>
        </div>
      )}

      {rec.status === 'approved' && (
        <div className="rec-card-status-badge rec-badge-approved">Approved</div>
      )}
    </div>
  );
}
