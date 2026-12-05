import { IReportRepository, ReportQueryFilters, PaginatedReports } from './IReportRepository';
import { WasteReport, StatusHistoryEntry } from '../models/types';
import { SEED_REPORTS } from '../data/seedData';

export class ReportRepository implements IReportRepository {
  private reports: Map<string, WasteReport> = new Map();
  private counter: number = 100;

  constructor() {
    SEED_REPORTS.forEach((r) => {
      this.reports.set(r.id, JSON.parse(JSON.stringify(r)));
    });
  }

  async create(reportData: Omit<WasteReport, 'id' | 'reportCode' | 'createdAt' | 'updatedAt' | 'statusHistory'>): Promise<WasteReport> {
    const now = new Date().toISOString();
    this.counter += 1;
    const year = new Date().getFullYear();
    const cityCode = reportData.location.municipality.toLowerCase().includes('kalaiya')
      ? 'KAL'
      : reportData.location.municipality.toLowerCase().includes('lalitpur')
      ? 'LAL'
      : reportData.location.municipality.toLowerCase().includes('bhaktapur')
      ? 'BKT'
      : 'KAL';
    const reportCode = `ECO-${cityCode}-${year}-${String(this.counter).padStart(3, '0')}`;
    const id = `rep_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;

    const initialHistoryEntry: StatusHistoryEntry = {
      id: `hist_${Date.now()}`,
      status: reportData.status || 'SUBMITTED',
      changedByUserId: reportData.citizenId,
      changedByName: reportData.citizenName,
      changedByRole: 'CITIZEN',
      timestamp: now,
      note: 'Report registered with location and photo evidence.',
    };

    const newReport: WasteReport = {
      ...reportData,
      id,
      reportCode,
      status: reportData.status || 'SUBMITTED',
      statusHistory: [initialHistoryEntry],
      createdAt: now,
      updatedAt: now,
    };

    this.reports.set(id, newReport);
    return JSON.parse(JSON.stringify(newReport));
  }

  async findById(id: string): Promise<WasteReport | null> {
    const report = this.reports.get(id);
    return report ? JSON.parse(JSON.stringify(report)) : null;
  }

  async findByReportCode(code: string): Promise<WasteReport | null> {
    const normalized = code.trim().toUpperCase();
    for (const r of this.reports.values()) {
      if (r.reportCode.toUpperCase() === normalized) {
        return JSON.parse(JSON.stringify(r));
      }
    }
    return null;
  }

  async find(filters?: ReportQueryFilters): Promise<PaginatedReports> {
    let list = Array.from(this.reports.values());

    if (filters) {
      if (filters.status) {
        if (Array.isArray(filters.status)) {
          list = list.filter((r) => (filters.status as string[]).includes(r.status));
        } else {
          list = list.filter((r) => r.status === filters.status);
        }
      }
      if (filters.citizenId) {
        list = list.filter((r) => r.citizenId === filters.citizenId);
      }
      if (filters.assignedCollectorId) {
        list = list.filter((r) => r.assignedCollectorId === filters.assignedCollectorId);
      }
      if (filters.wasteCategory) {
        list = list.filter((r) => r.wasteCategory.toLowerCase() === filters.wasteCategory!.toLowerCase());
      }
      if (filters.urgency) {
        list = list.filter((r) => r.urgency === filters.urgency);
      }
      if (filters.wardNumber !== undefined) {
        list = list.filter((r) => r.location.wardNumber === filters.wardNumber);
      }
      if (filters.search) {
        const q = filters.search.toLowerCase().trim();
        list = list.filter(
          (r) =>
            r.reportCode.toLowerCase().includes(q) ||
            r.description.toLowerCase().includes(q) ||
            r.wasteCategory.toLowerCase().includes(q) ||
            r.citizenName.toLowerCase().includes(q) ||
            r.location.address.toLowerCase().includes(q) ||
            (r.assignedCollectorName && r.assignedCollectorName.toLowerCase().includes(q))
        );
      }
    }

    // Sort
    const sortBy = filters?.sortBy || 'createdAt';
    const sortOrder = filters?.sortOrder || 'desc';
    list.sort((a, b) => {
      const valA = a[sortBy] || '';
      const valB = b[sortBy] || '';
      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    const page = Math.max(1, filters?.page || 1);
    const limit = Math.max(1, filters?.limit || 20);
    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginated = list.slice(startIndex, startIndex + limit);

    return {
      reports: paginated.map((r) => JSON.parse(JSON.stringify(r))),
      total,
      page,
      limit,
      totalPages,
    };
  }

  async update(id: string, updates: Partial<WasteReport>): Promise<WasteReport | null> {
    const existing = this.reports.get(id);
    if (!existing) return null;

    const updated: WasteReport = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.reports.set(id, updated);
    return JSON.parse(JSON.stringify(updated));
  }

  async addStatusHistory(
    id: string,
    entry: Omit<StatusHistoryEntry, 'id' | 'timestamp'>
  ): Promise<WasteReport | null> {
    const report = this.reports.get(id);
    if (!report) return null;

    const newEntry: StatusHistoryEntry = {
      ...entry,
      id: `hist_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };

    report.status = entry.status;
    report.statusHistory.push(newEntry);
    report.updatedAt = new Date().toISOString();

    this.reports.set(id, report);
    return JSON.parse(JSON.stringify(report));
  }

  async delete(id: string): Promise<boolean> {
    return this.reports.delete(id);
  }

  async getAnalyticsSummary() {
    const all = Array.from(this.reports.values());
    const categoryCounts: Record<string, number> = {};
    const wardCounts: Record<string, number> = {};

    let submitted = 0;
    let underReview = 0;
    let verified = 0;
    let assigned = 0;
    let inProgress = 0;
    let completed = 0;
    let rejected = 0;

    all.forEach((r) => {
      // Category count
      categoryCounts[r.wasteCategory] = (categoryCounts[r.wasteCategory] || 0) + 1;

      // Ward count
      const wardKey = `Ward ${r.location.wardNumber || 'General'}`;
      wardCounts[wardKey] = (wardCounts[wardKey] || 0) + 1;

      // Status count
      if (r.status === 'SUBMITTED') submitted++;
      else if (r.status === 'UNDER_REVIEW') underReview++;
      else if (r.status === 'VERIFIED') verified++;
      else if (r.status === 'ASSIGNED') assigned++;
      else if (r.status === 'COLLECTOR_EN_ROUTE' || r.status === 'COLLECTED') inProgress++;
      else if (r.status === 'VERIFIED_COMPLETED') completed++;
      else if (r.status === 'REJECTED') rejected++;
    });

    return {
      totalReports: all.length,
      submitted,
      underReview,
      verified,
      assigned,
      inProgress,
      completed,
      rejected,
      categoryCounts,
      wardCounts,
    };
  }
}

export const reportRepository = new ReportRepository();
