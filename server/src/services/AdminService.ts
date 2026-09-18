import { IReportRepository } from '../repositories/IReportRepository';
import { reportRepository } from '../repositories/ReportRepository';
import { ICollectorRepository } from '../repositories/ICollectorRepository';
import { collectorRepository } from '../repositories/CollectorRepository';
import { IUserRepository } from '../repositories/IUserRepository';
import { userRepository } from '../repositories/UserRepository';
import { SEED_CATEGORIES } from '../data/seedData';
import { SystemSetting, CollectorProfile } from '../models/types';

export class AdminService {
  private systemSettings: SystemSetting = {
    baseReportPoints: 10,
    recyclingBonusPoints: 10,
    highQualityBonusPoints: 5,
    municipalityName: 'Kathmandu Metropolitan Waste Authority',
    contactEmail: 'sanitation@kathmandu.gov.np',
    hotlinePhone: '1180 (Toll Free Kathmandu Civic Helpline)',
  };

  constructor(
    private reportRepo: IReportRepository = reportRepository,
    private collectorRepo: ICollectorRepository = collectorRepository,
    private userRepo: IUserRepository = userRepository
  ) {}

  async getAnalytics() {
    const reportStats = await this.reportRepo.getAnalyticsSummary();
    const collectors = await this.collectorRepo.getAll();
    const citizens = await this.userRepo.getAll({ role: 'CITIZEN' });

    const totalActiveCollectors = collectors.filter((c: CollectorProfile) => c.status !== 'OFF_DUTY').length;
    const resolvedCount = reportStats.completed;
    const totalCount = reportStats.totalReports || 1;
    const collectionRatePercent = Math.round((resolvedCount / totalCount) * 100);

    return {
      overview: {
        totalReports: reportStats.totalReports,
        pendingReports: reportStats.submitted + reportStats.underReview,
        verifiedReports: reportStats.verified,
        assignedReports: reportStats.assigned,
        inProgressReports: reportStats.inProgress,
        completedPickups: reportStats.completed,
        rejectedReports: reportStats.rejected,
        activeCollectors: totalActiveCollectors,
        totalCitizens: citizens.length,
        collectionRatePercent,
      },
      categoryDistribution: reportStats.categoryCounts,
      wardDistribution: reportStats.wardCounts,
      collectors: collectors.map((c: CollectorProfile) => ({
        id: c.id,
        name: c.name,
        phone: c.phone,
        vehicleNumber: c.vehicleNumber,
        vehicleType: c.vehicleType,
        assignedZone: c.assignedZone,
        wardNumber: c.wardNumber,
        status: c.status,
        currentLocation: c.currentLocation,
        completedPickupsCount: c.completedPickupsCount,
        rating: c.rating,
      })),
      categories: SEED_CATEGORIES,
      settings: this.systemSettings,
    };
  }

  async getSystemSettings(): Promise<SystemSetting> {
    return { ...this.systemSettings };
  }

  async updateSystemSettings(updates: Partial<SystemSetting>): Promise<SystemSetting> {
    this.systemSettings = {
      ...this.systemSettings,
      ...updates,
    };
    return { ...this.systemSettings };
  }
}

export const adminService = new AdminService();
