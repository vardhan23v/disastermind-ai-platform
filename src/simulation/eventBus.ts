import type { AgentMessage } from '../types';

type Listener = (messages: AgentMessage[]) => void;

const listeners = new Set<Listener>();

export const eventBus = {
  publish(messages: AgentMessage[]): void {
    listeners.forEach((listener) => listener(messages));
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
