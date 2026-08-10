import { create } from 'zustand';
import { TraceabilityEvent, EvidenceItem } from '../types';
import { MOCK_TRACEABILITY_EVENTS, MOCK_EVIDENCE_ITEMS } from '../data/mockData';

interface TraceabilityState {
  events: Record<string, TraceabilityEvent[]>;
  evidenceMap: Record<string, EvidenceItem>;
  getEventsForBatch: (batchId: string) => TraceabilityEvent[];
  addEvent: (event: Omit<TraceabilityEvent, 'eventId' | 'eventHash'>) => TraceabilityEvent;
  calculateConfidenceScore: (batchId: string) => number;
}

export const useTraceabilityStore = create<TraceabilityState>((set, get) => {
  const initialEvidenceMap: Record<string, EvidenceItem> = {};
  MOCK_EVIDENCE_ITEMS.forEach((item) => {
    initialEvidenceMap[item.evidenceId] = item;
  });

  return {
    events: MOCK_TRACEABILITY_EVENTS,
    evidenceMap: initialEvidenceMap,
    getEventsForBatch: (batchId) => {
      return get().events[batchId] || MOCK_TRACEABILITY_EVENTS['HC-ASH-2026-001'] || [];
    },
    addEvent: (eventData) => {
      const state = get();
      const batchId = eventData.batchId;
      const existingEvents = state.events[batchId] || [];
      const prevHash = existingEvents.length > 0 ? existingEvents[existingEvents.length - 1].eventHash : '0x00000000';
      const eventId = `EVT-${Math.floor(100 + Math.random() * 900)}`;

      const newEvent: TraceabilityEvent = {
        ...eventData,
        eventId,
        previousEventHash: prevHash,
        eventHash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
      };

      set({
        events: {
          ...state.events,
          [batchId]: [...existingEvents, newEvent],
        },
      });

      return newEvent;
    },
    calculateConfidenceScore: (batchId) => {
      const events = get().getEventsForBatch(batchId);
      if (events.length === 0) return 50;

      let score = 50;
      const types = new Set(events.map((e) => e.eventType));

      if (types.has('HARVEST_COLLECTION')) score += 15;
      if (types.has('LOGISTICS_TRANSFER')) score += 10;
      if (types.has('PRIMARY_PROCESSING')) score += 10;
      if (types.has('LABORATORY_ANALYSIS')) score += 10;
      if (types.has('FINAL_PRODUCT_RELEASE')) score += 5;

      const hasGPS = events.some((e) => e.location.isGPSVerified);
      if (hasGPS) score += 5;

      return Math.min(score, 100);
    },
  };
});
