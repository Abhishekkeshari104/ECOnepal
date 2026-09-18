export type UserRole = 'CITIZEN' | 'COLLECTOR' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatarUrl?: string;
  wardNumber?: number;
  municipality?: string;
  rewardPoints: number;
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
  reportCode: string;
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
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
  completedPickupsCount: number;
  rating: number;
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

export interface AvailableRewardItem {
  id: string;
  title: string;
  pointsRequired: number;
  category: 'TAX_REBATE' | 'VOUCHER' | 'COMMUNITY' | 'MERCH';
  partnerName: string;
  description: string;
  badge: string;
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

export interface AdminAnalyticsData {
  overview: {
    totalReports: number;
    pendingReports: number;
    verifiedReports: number;
    assignedReports: number;
    inProgressReports: number;
    completedPickups: number;
    rejectedReports: number;
    activeCollectors: number;
    totalCitizens: number;
    collectionRatePercent: number;
  };
  categoryDistribution: Record<string, number>;
  wardDistribution: Record<string, number>;
  collectors: CollectorProfile[];
  settings: {
    baseReportPoints: number;
    recyclingBonusPoints: number;
    highQualityBonusPoints: number;
    municipalityName: string;
    contactEmail: string;
    hotlinePhone: string;
  };
}
