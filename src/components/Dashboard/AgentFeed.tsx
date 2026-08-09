import { useState, useMemo } from 'react';
import type { AgentMessage } from '../../types';
import { useAgentFeed } from './useAgentFeed';
import { AgentFeedCard } from './AgentFeedCard';

export interface AgentFeedProps {
  messages?: AgentMessage[];
}

export function AgentFeed({ messages: externalMessages }: AgentFeedProps) {
  const feedMessages = useAgentFeed();
  const messages = externalMessages ?? feedMessages;
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null);

  const visible = useMemo(() => messages.slice(-100).reverse(), [messages]);

  if (visible.length === 0) {
    return (
      <div className="agent-feed-empty">
        <span className="agent-feed-empty-icon">📡</span>
        <p>Agent feed waiting for events…</p>
      </div>
    );
  }

  return (
    <div className="agent-feed">
      {visible.map((msg, i) => (
        <div key={`${msg.kind}-${msg.tick}-${i}`} onClick={() => setExpandedIdx(expandedIdx === i ? null : i)}>
          <AgentFeedCard msg={msg} />
        </div>
      ))}
    </div>
  );
}
