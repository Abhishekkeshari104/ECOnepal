import { WasteReport, ReportStatus, StatusHistoryEntry } from '../models/types';

export interface ReportQueryFilters {
  status?: ReportStatus | ReportStatus[];
  citizenId?: string;
  assignedCollectorId?: string;
  wasteCategory?: string;
  urgency?: string;
  wardNumber?: number;
  municipality?: string;
  search?: string;
  sortBy?: 'createdAt' | 'urgency' | 'status';
  sortOrder?: 'asc' | 'desc';
  page?: number;
  limit?: number;
}

export interface PaginatedReports {
  reports: WasteReport[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface IReportRepository {
  create(report: Omit<WasteReport, 'id' | 'reportCode' | 'createdAt' | 'updatedAt' | 'statusHistory'>): Promise<WasteReport>;
  findById(id: string): Promise<WasteReport | null>;
  findByReportCode(code: string): Promise<WasteReport | null>;
  find(filters?: ReportQueryFilters): Promise<PaginatedReports>;
  update(id: string, updates: Partial<WasteReport>): Promise<WasteReport | null>;
  addStatusHistory(id: string, entry: Omit<StatusHistoryEntry, 'id' | 'timestamp'>): Promise<WasteReport | null>;
  delete(id: string): Promise<boolean>;
  getAnalyticsSummary(): Promise<{
    totalReports: number;
    submitted: number;
    underReview: number;
    verified: number;
    assigned: number;
    inProgress: number;
    completed: number;
    rejected: number;
    categoryCounts: Record<string, number>;
    wardCounts: Record<string, number>;
  }>;
}
