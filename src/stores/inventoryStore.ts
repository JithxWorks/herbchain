import { create } from 'zustand';
import { HerbBatch, BatchStatus } from '../types';
import { MOCK_HERB_BATCHES } from '../data/mockData';

interface InventoryState {
  batches: HerbBatch[];
  selectedBatch: HerbBatch | null;
  searchQuery: string;
  statusFilter: string;
  setSearchQuery: (query: string) => void;
  setStatusFilter: (filter: string) => void;
  setSelectedBatch: (batch: HerbBatch | null) => void;
  addBatch: (batch: Omit<HerbBatch, 'batchId' | 'createdAt' | 'updatedAt' | 'traceabilityConfidence'>) => HerbBatch;
  updateBatchStatus: (batchId: string, status: BatchStatus) => void;
  splitBatch: (parentBatchId: string, childQuantities: number[]) => { parent: HerbBatch; children: HerbBatch[] };
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  batches: MOCK_HERB_BATCHES,
  selectedBatch: MOCK_HERB_BATCHES[0],
  searchQuery: '',
  statusFilter: 'ALL',
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setStatusFilter: (statusFilter) => set({ statusFilter }),
  setSelectedBatch: (selectedBatch) => set({ selectedBatch }),
  addBatch: (newBatchData) => {
    const idNum = Math.floor(1000 + Math.random() * 9000);
    const newBatch: HerbBatch = {
      ...newBatchData,
      batchId: `BCH-${idNum}X`,
      traceabilityConfidence: 95,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      blockchainTxHash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
    };
    set((state) => ({
      batches: [newBatch, ...state.batches],
      selectedBatch: newBatch,
    }));
    return newBatch;
  },
  updateBatchStatus: (batchId, status) => {
    set((state) => ({
      batches: state.batches.map((b) =>
        b.batchId === batchId ? { ...b, status, updatedAt: new Date().toISOString() } : b
      ),
    }));
  },
  splitBatch: (parentBatchId, childQuantities) => {
    const state = get();
    const parent = state.batches.find((b) => b.batchId === parentBatchId);
    if (!parent) throw new Error('Parent batch not found');

    const children: HerbBatch[] = childQuantities.map((qty, idx) => ({
      ...parent,
      batchId: `${parent.batchId}-S${idx + 1}`,
      quantity: qty,
      status: 'PROCESSING',
      parentBatchIds: [parent.batchId],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      blockchainTxHash: '0x' + Array.from({ length: 64 }, () => Math.floor(Math.random() * 16).toString(16)).join(''),
    }));

    const updatedParent: HerbBatch = {
      ...parent,
      status: 'PROCESSING',
      childBatchIds: children.map((c) => c.batchId),
      updatedAt: new Date().toISOString(),
    };

    set({
      batches: [
        ...children,
        ...state.batches.map((b) => (b.batchId === parentBatchId ? updatedParent : b)),
      ],
    });

    return { parent: updatedParent, children };
  },
}));
