export type UserRole = 'RECEIVER' | 'SELLER' | 'COLLECTOR' | 'TRADER' | 'PROCESSOR' | 'LAB' | 'MANUFACTURER' | 'AUDITOR';

export type LanguageCode = 'en' | 'kn' | 'hi' | 'ml' | 'ta' | 'te';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  photoURL?: string;
  role: UserRole;
  preferredLanguage: LanguageCode;
  organization?: string;
  location?: string;
  isVerified?: boolean;
  rewardsPoints?: number;
}

export type BatchStatus = 'AVAILABLE' | 'LOW_STOCK' | 'PROCESSING' | 'QUARANTINED' | 'VERIFIED' | 'EXPIRED' | 'RELEASED';

export interface HerbBatch {
  batchId: string;
  herbName: string;
  botanicalName: string;
  quantity: number;
  unit: 'kg' | 'g' | 'ton';
  sourceRegion: string;
  sourceType: 'Wild Harvest' | 'Organic Farm' | 'Cultivated Plot';
  collectorId: string;
  collectorName?: string;
  currentOwnerId: string;
  currentOwnerName?: string;
  status: BatchStatus;
  traceabilityConfidence: number; // 0-100
  harvestDate: string;
  expiryDate?: string;
  parentBatchIds?: string[];
  childBatchIds?: string[];
  activeCompounds?: {
    withanolides?: string;
    curcumin?: string;
    bacosides?: string;
    moisture?: string;
  };
  blockchainTxHash?: string;
  createdAt: string;
  updatedAt: string;
}

export type EventType =
  | 'HARVEST_COLLECTION'
  | 'LOGISTICS_TRANSFER'
  | 'PRIMARY_PROCESSING'
  | 'LABORATORY_ANALYSIS'
  | 'BATCH_SPLIT'
  | 'BATCH_MERGE'
  | 'FINAL_PRODUCT_RELEASE';

export interface TraceabilityEvent {
  eventId: string;
  batchId: string;
  eventType: EventType;
  title: string;
  description: string;
  actorId: string;
  actorName: string;
  timestamp: string;
  location: {
    name: string;
    latitude: number;
    longitude: number;
    accuracyMeters?: number;
    isGPSVerified: boolean;
    isGeofenceValid?: boolean;
  };
  evidenceIds: string[];
  evidenceList?: EvidenceItem[];
  previousEventHash: string;
  eventHash: string;
  status: 'VERIFIED' | 'PENDING_REVIEW' | 'ANOMALY_DETECTED';
  massBalance?: {
    inputKg: number;
    outputKg: number;
    wasteKg: number;
    lossKg: number;
    isBalanced: boolean;
  };
}

export interface EvidenceItem {
  evidenceId: string;
  eventId?: string;
  batchId: string;
  type: 'GPS' | 'PHOTO' | 'DOCUMENT' | 'VOICE' | 'LAB_REPORT' | 'QUANTITY_SLIP';
  title: string;
  fileUrl: string;
  hash: string;
  uploadedBy: string;
  createdAt: string;
  metadata?: {
    fileSize?: string;
    fileType?: string;
    coordinates?: string;
    aiExtractedNotes?: string;
  };
}

export interface ProvenanceNode {
  id: string;
  batchId: string;
  label: string;
  type: 'HARVEST' | 'PROCESS' | 'LAB' | 'TRANSFER' | 'PRODUCT';
  status: string;
  confidence: number;
  date: string;
  operator: string;
  location: string;
  active?: boolean;
}

export interface ProvenanceEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
  type?: 'TRANSFERRED_TO' | 'SPLIT_INTO' | 'MERGED_INTO' | 'PROCESSED_INTO';
}

export interface ProductOrder {
  orderId: string;
  customerId: string;
  customerName: string;
  date: string;
  status: 'Pending' | 'Processing' | 'Out for Delivery' | 'Delivered' | 'Cancelled';
  items: {
    productId: string;
    productName: string;
    batchId: string;
    quantity: number;
    price: number;
    image: string;
    evidenceBacked: boolean;
  }[];
  totalPrice: number;
  deliveryAddress: string;
  trackingNumber?: string;
  estimatedDelivery?: string;
  provenanceReportUrl?: string;
}

export interface ProductRecommendation {
  id: string;
  title: string;
  botanicalName: string;
  description: string;
  price: number;
  badge: string;
  batchId: string;
  image: string;
  matchReason?: string;
}

export interface AIInsight {
  id: string;
  title: string;
  type: 'DEMAND_SURGE' | 'ANOMALY' | 'EVIDENCE_GAP' | 'FORECAST';
  content: string;
  impact: 'High' | 'Medium' | 'Low';
  actionText: string;
  batchId?: string;
  createdAt: string;
}

export interface OfflineEvent {
  eventId: string;
  batchId: string;
  eventType: EventType;
  title: string;
  notes: string;
  quantity?: number;
  gps?: { lat: number; lng: number };
  createdAt: string;
  syncStatus: 'LOCAL_ONLY' | 'PENDING_SYNC' | 'SYNCING' | 'SYNCED' | 'FAILED';
}

export interface GeofenceZone {
  geofenceId: string;
  name: string;
  centerLat: number;
  centerLng: number;
  radiusMeters: number;
  type: 'COLLECTION_ZONE' | 'PROCESSING_HUB' | 'LAB_FACILITY' | 'WAREHOUSE';
  active: boolean;
}
