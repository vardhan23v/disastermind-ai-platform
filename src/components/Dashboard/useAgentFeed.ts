import { useEffect, useState } from 'react';
import type { AgentMessage } from '../../types';
import { eventBus } from '../../simulation/eventBus';

/**
 * Hook that subscribes to the simulation event bus and accumulates
 * all AgentMessages emitted since mount.
 */
export function useAgentFeed(): AgentMessage[] {
  const [messages, setMessages] = useState<AgentMessage[]>([]);

  useEffect(() => {
    const unsub = eventBus.subscribe((incoming) => {
      setMessages((prev) => [...prev, ...incoming]);
    });
    return unsub;
  }, []);

  return messages;
}