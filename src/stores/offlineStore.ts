import { create } from 'zustand';
import { OfflineEvent } from '../types';

interface OfflineState {
  isOnline: boolean;
  pendingEvents: OfflineEvent[];
  setIsOnline: (status: boolean) => void;
  queueOfflineEvent: (event: Omit<OfflineEvent, 'eventId' | 'createdAt' | 'syncStatus'>) => void;
  syncPendingEvents: () => Promise<number>;
  clearPendingEvents: () => void;
}

export const useOfflineStore = create<OfflineState>((set, get) => ({
  isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
  pendingEvents: [],
  setIsOnline: (isOnline) => set({ isOnline }),
  queueOfflineEvent: (eventData) => {
    const id = `OFF-${Date.now()}`;
    const newEvent: OfflineEvent = {
      ...eventData,
      eventId: id,
      createdAt: new Date().toISOString(),
      syncStatus: 'LOCAL_ONLY',
    };
    set((state) => ({
      pendingEvents: [...state.pendingEvents, newEvent],
    }));
  },
  syncPendingEvents: async () => {
    const events = get().pendingEvents;
    if (events.length === 0) return 0;

    set((state) => ({
      pendingEvents: state.pendingEvents.map((e) => ({ ...e, syncStatus: 'SYNCING' })),
    }));

    // Simulate network delay for sync
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const count = events.length;
    set({ pendingEvents: [] });
    return count;
  },
  clearPendingEvents: () => set({ pendingEvents: [] }),
}));
