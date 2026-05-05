import { Timestamp } from 'firebase/firestore';

export type UserRole = 'customer' | 'tailor';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  role: UserRole;
  city: string;
  avatar?: string;
  bio?: string;
  rating?: number;
  completedProjects?: number;
  specialization?: string[];
  skills?: string[];
  portfolio?: PortfolioItem[];
  measurements?: MeasurementProfile;
}

export interface PortfolioItem {
  id: string;
  imageUrl: string;
  title: string;
  description?: string;
  fabricCategory?: string;
  fabricOrigin?: string;
}

export type DesignRequestStatus = 'pending' | 'bidding' | 'accepted' | 'in-production' | 'shipped' | 'completed';

export interface MeasurementProfile {
  unit: 'cm' | 'inch';
  neck?: number;
  chest?: number;
  waist?: number;
  hips?: number;
  sleeveLength?: number;
  shoulderWidth?: number;
  fullLength?: number;
  updatedAt: Timestamp;
}

export interface DesignRequest {
  id: string;
  customerId: string;
  fabricImageUrl: string;
  fabricCategory?: string;
  fabricOrigin?: string;
  description: string;
  status: DesignRequestStatus;
  suggestedDesigns: string[];
  selectedDesignUrl?: string;
  city: string;
  technicalSpecs?: {
    drape: string;
    weight: string;
    complexity: 'Simple' | 'Moderate' | 'Intricate';
    estimatedHours: number;
    measurementId?: string;
  };
  measurementProfile?: MeasurementProfile;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

export interface BidComment {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt: Timestamp;
}

export type BidStatus = 'pending' | 'accepted' | 'rejected' | 'completed';

export interface Bid {
  id: string;
  requestId: string;
  tailorId: string;
  tailorName: string;
  amount: number;
  deliveryDate: Timestamp;
  status: BidStatus;
  message: string;
  createdAt: Timestamp;
  comments?: BidComment[];
}

export interface Review {
  id: string;
  tailorId: string;
  customerId: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: Timestamp;
}

export interface FabricItem {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  vendorId: string;
  description: string;
  category: string;
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
  }
}
