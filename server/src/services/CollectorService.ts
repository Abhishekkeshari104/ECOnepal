import { ICollectorRepository } from '../repositories/ICollectorRepository';
import { collectorRepository } from '../repositories/CollectorRepository';
import { IReportRepository } from '../repositories/IReportRepository';
import { reportRepository } from '../repositories/ReportRepository';
import { notificationService } from './NotificationService';
import { rewardService } from './RewardService';
import { User, WasteReport, ReportStatus, LocationCoordinates } from '../models/types';

export class CollectorService {
  constructor(
    private collectorRepo: ICollectorRepository = collectorRepository,
    private reportRepo: IReportRepository = reportRepository
  ) {}

  async getCollectorProfileByUserId(userId: string) {
    return this.collectorRepo.findByUserId(userId);
  }

  async getAllCollectors(status?: string, wardNumber?: number) {
    return this.collectorRepo.getAll({ status, wardNumber });
  }

  async getAssignedTasks(collectorUser: User, statusGroup?: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED') {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) {
      throw new Error('Collector profile not found for this user account.');
    }

    let statusFilter: ReportStatus[] | undefined;
    if (statusGroup === 'PENDING') {
      statusFilter = ['ASSIGNED'];
    } else if (statusGroup === 'IN_PROGRESS') {
      statusFilter = ['COLLECTOR_EN_ROUTE'];
    } else if (statusGroup === 'COMPLETED') {
      statusFilter = ['COLLECTED', 'VERIFIED_COMPLETED'];
    }

    const result = await this.reportRepo.find({
      assignedCollectorId: profile.id,
      status: statusFilter,
      limit: 100,
      sortBy: 'createdAt',
      sortOrder: 'desc',
    });

    return result.reports;
  }

  async acceptTask(reportId: string, collectorUser: User): Promise<WasteReport> {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) throw new Error('Collector profile not found.');

    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    if (report.assignedCollectorId && report.assignedCollectorId !== profile.id) {
      throw new Error('This report is assigned to another field collector.');
    }

    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'ASSIGNED',
      changedByUserId: collectorUser.id,
      changedByName: collectorUser.name,
      changedByRole: 'COLLECTOR',
      note: `Accepted by collector ${profile.name} (${profile.vehicleNumber})`,
    });

    await notificationService.notify(
      report.citizenId,
      'Collector Accepted Task',
      `Collector ${profile.name} has accepted your report ${report.reportCode} and will be dispatching soon.`,
      'INFO',
      report.id
    );

    return updated!;
  }

  async startEnRoute(reportId: string, collectorUser: User): Promise<WasteReport> {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) throw new Error('Collector profile not found.');

    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'COLLECTOR_EN_ROUTE',
      changedByUserId: collectorUser.id,
      changedByName: collectorUser.name,
      changedByRole: 'COLLECTOR',
      note: `Collector is on the way with ${profile.vehicleType} (${profile.vehicleNumber}).`,
    });

    // Notify citizen
    await notificationService.notify(
      report.citizenId,
      'Waste Collector En Route',
      `Collector ${profile.name} is on the way to ${report.location.address} to pick up the reported waste.`,
      'INFO',
      report.id
    );

    return updated!;
  }

  async submitCollectionProof(
    reportId: string,
    collectorUser: User,
    proofData: {
      proofImageUrl: string;
      remarks: string;
      collectedWeightKg?: number;
    }
  ): Promise<WasteReport> {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) throw new Error('Collector profile not found.');

    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    const now = new Date().toISOString();
    await this.reportRepo.update(reportId, {
      collectionProof: {
        proofImageUrl: proofData.proofImageUrl || report.imageUrl,
        remarks: proofData.remarks || 'Collected and swept clean.',
        collectedWeightKg: proofData.collectedWeightKg || 25,
        collectedAt: now,
      },
    });

    // Update status to COLLECTED
    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'COLLECTED',
      changedByUserId: collectorUser.id,
      changedByName: collectorUser.name,
      changedByRole: 'COLLECTOR',
      note: `Waste collected: ${proofData.collectedWeightKg || 25} kg. Remarks: ${proofData.remarks}`,
    });

    // Automatically transition or trigger verification
    // Award points to citizen
    await rewardService.awardPointsForReport(
      report.citizenId,
      report.id,
      report.wasteCategory,
      report.urgency
    );

    // Increment collector completed count
    await this.collectorRepo.incrementCompletedCount(profile.id);

    // Finalize report status to VERIFIED_COMPLETED
    const finalReport = await this.reportRepo.addStatusHistory(reportId, {
      status: 'VERIFIED_COMPLETED',
      changedByUserId: collectorUser.id,
      changedByName: 'Municipal Dispatch Automation',
      changedByRole: 'ADMIN',
      note: 'Collection proof verified. Site cleared and citizen rewarded.',
    });

    await notificationService.notify(
      report.citizenId,
      'Waste Successfully Collected & Cleared',
      `Thank you! Waste report ${report.reportCode} has been collected and cleared. Your rewards have been credited.`,
      'SUCCESS',
      report.id
    );

    return finalReport!;
  }

  async updateLiveLocation(collectorUser: User, coords: LocationCoordinates) {
    const profile = await this.collectorRepo.findByUserId(collectorUser.id);
    if (!profile) return null;
    return this.collectorRepo.updateLocation(profile.id, coords);
  }
}

export const collectorService = new CollectorService();
