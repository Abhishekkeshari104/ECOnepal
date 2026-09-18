export type UserRole = 'CITIZEN' | 'COLLECTOR' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash?: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  googleId?: string;
  wardNumber?: number;
  municipality?: string;
  rewardPoints: number;
  createdAt: string;
  updatedAt: string;
}

export type WasteCategoryType =
  | 'Plastic'
  | 'Organic'
  | 'Paper'
  | 'Glass'
  | 'Metal'
  | 'Mixed Waste'
  | 'Construction Waste'
  | 'Electronic Waste'
  | 'Other';

export type ReportStatus =
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'VERIFIED'
  | 'ASSIGNED'
  | 'COLLECTOR_EN_ROUTE'
  | 'COLLECTED'
  | 'VERIFIED_COMPLETED'
  | 'REJECTED'
  | 'CANCELLED';

export type UrgencyLevel = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
}

export interface GeoLocation {
  type: 'Point';
  coordinates: [number, number]; // [longitude, latitude] GeoJSON standard
}

export interface StatusHistoryEntry {
  id: string;
  status: ReportStatus;
  changedByUserId: string;
  changedByName: string;
  changedByRole: UserRole;
  timestamp: string;
  note?: string;
}

export interface WasteReport {
  id: string;
  reportCode: string; // e.g. "ECO-KTM-2026-001"
  citizenId: string;
  citizenName: string;
  citizenEmail: string;
  citizenPhone?: string;
  wasteCategory: WasteCategoryType;
  description: string;
  imageUrl: string;
  urgency: UrgencyLevel;
  location: {
    latitude: number;
    longitude: number;
    address: string;
    wardNumber?: number;
    municipality: string;
    landmark?: string;
  };
  status: ReportStatus;
  assignedCollectorId?: string;
  assignedCollectorName?: string;
  assignedCollectorPhone?: string;
  statusHistory: StatusHistoryEntry[];
  verificationNotes?: string;
  collectionProof?: {
    proofImageUrl: string;
    remarks: string;
    collectedWeightKg?: number;
    collectedAt: string;
  };
  rewardEarned?: number;
  createdAt: string;
  updatedAt: string;
}

export interface CollectorProfile {
  id: string;
  userId: string;
  name: string;
  email: string;
  phone: string;
  vehicleNumber: string;
  vehicleType: string;
  assignedZone: string;
  wardNumber: number;
  status: 'AVAILABLE' | 'ON_DUTY' | 'OFF_DUTY';
  currentLocation?: LocationCoordinates;
  completedPickupsCount: number;
  rating: number;
  createdAt: string;
}

export interface RewardTransaction {
  id: string;
  userId: string;
  reportId?: string;
  points: number;
  type: 'EARNED' | 'REDEEMED' | 'BONUS';
  title: string;
  description: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT';
  reportId?: string;
  read: boolean;
  createdAt: string;
}

export interface WasteCategoryItem {
  id: string;
  name: WasteCategoryType;
  description: string;
  recyclable: boolean;
  baseRewardPoints: number;
  iconName: string;
}

export interface SystemSetting {
  baseReportPoints: number;
  recyclingBonusPoints: number;
  highQualityBonusPoints: number;
  municipalityName: string;
  contactEmail: string;
  hotlinePhone: string;
}
