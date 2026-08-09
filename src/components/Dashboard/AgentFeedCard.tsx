import { useState } from 'react';
import type { AgentMessage } from '../../types';
import { formatTime } from '../../utils/formatting';
import { AGENT_META, AGENT_COMMS, computeConfidence, renderBody, getExplanation } from './AgentFeedLogic';

interface AgentFeedCardProps {
  msg: AgentMessage;
}

export function AgentFeedCard({ msg }: AgentFeedCardProps) {
  const [expanded, setExpanded] = useState(false);
  const meta = AGENT_META[msg.kind] ?? { label: msg.kind, color: '#6b7280', icon: '•' };
  const confidence = computeConfidence(msg);
  const recipients = AGENT_COMMS[msg.kind] ?? [];

  return (
    <div
      className={`agent-feed-card ${expanded ? 'agent-feed-card-expanded' : ''}`}
      onClick={() => setExpanded((prev) => !prev)}
    >
      <div className="agent-feed-card-header">
        <span className="agent-feed-sender" style={{ color: meta.color }}>
          <span className="agent-feed-sender-icon">{meta.icon}</span>
          {meta.label}
        </span>

        {recipients.length > 0 && <span className="agent-feed-arrow">→</span>}

        {recipients.length > 0 && (
          <span className="agent-feed-recipients">
            {recipients.map((r) => {
              const rMeta = AGENT_META[r];
              return (
                <span key={r} className="agent-feed-recipient" style={{ color: rMeta?.color }}>
                  {rMeta?.label ?? r}
                </span>
              );
            })}
          </span>
        )}

        <span className="agent-feed-time">{formatTime(msg.tick)}</span>

        <span
          className={`agent-feed-confidence ${
            confidence >= 90
              ? 'agent-feed-conf-high'
              : confidence >= 70
                ? 'agent-feed-conf-mid'
                : 'agent-feed-conf-low'
          }`}
        >
          {confidence}%
        </span>
      </div>

      <div className="agent-feed-card-body">
        <p>{renderBody(msg)}</p>
      </div>

      {expanded && (
        <div className="agent-feed-explanation">
          <div className="agent-feed-explanation-header">
            <span>Agent Reasoning</span>
          </div>
          <p>{getExplanation(msg)}</p>
        </div>
      )}
    </div>
  );
}
