import { IReportRepository, ReportQueryFilters } from '../repositories/IReportRepository';
import { reportRepository } from '../repositories/ReportRepository';
import { ICollectorRepository } from '../repositories/ICollectorRepository';
import { collectorRepository } from '../repositories/CollectorRepository';
import { notificationService } from './NotificationService';
import { rewardService } from './RewardService';
import { WasteReport, ReportStatus, User, UrgencyLevel, WasteCategoryType } from '../models/types';

export class ReportService {
  constructor(
    private reportRepo: IReportRepository = reportRepository,
    private collectorRepo: ICollectorRepository = collectorRepository
  ) {}

  async createReport(
    citizen: User,
    data: {
      wasteCategory: WasteCategoryType;
      description: string;
      imageUrl: string;
      urgency?: UrgencyLevel;
      location: {
        latitude: number;
        longitude: number;
        address: string;
        wardNumber?: number;
        municipality?: string;
        landmark?: string;
      };
    }
  ): Promise<WasteReport> {
    if (!data.imageUrl) {
      throw new Error('A clear photograph of the waste is mandatory for verification.');
    }
    if (!data.location || typeof data.location.latitude !== 'number' || typeof data.location.longitude !== 'number') {
      throw new Error('Valid GPS latitude and longitude coordinates are required.');
    }
    if (!data.description || data.description.trim().length < 5) {
      throw new Error('Please provide a descriptive explanation (minimum 5 characters).');
    }

    const report = await this.reportRepo.create({
      citizenId: citizen.id,
      citizenName: citizen.name,
      citizenEmail: citizen.email,
      citizenPhone: citizen.phone,
      wasteCategory: data.wasteCategory,
      description: data.description.trim(),
      imageUrl: data.imageUrl,
      urgency: data.urgency || 'MEDIUM',
      location: {
        latitude: data.location.latitude,
        longitude: data.location.longitude,
        address: data.location.address || 'Kathmandu Valley, Nepal',
        wardNumber: data.location.wardNumber || citizen.wardNumber || 3,
        municipality: data.location.municipality || citizen.municipality || 'Kathmandu Metropolitan City',
        landmark: data.location.landmark,
      },
      status: 'SUBMITTED',
    });

    // Notify citizen
    await notificationService.notify(
      citizen.id,
      'Waste Report Registered',
      `Your report (${report.reportCode}) has been registered and queued for municipal inspection.`,
      'INFO',
      report.id
    );

    return report;
  }

  async getReports(user: User, filters?: ReportQueryFilters) {
    const queryFilters: ReportQueryFilters = { ...filters };

    // Enforce role-based query isolation
    if (user.role === 'CITIZEN') {
      queryFilters.citizenId = user.id;
    } else if (user.role === 'COLLECTOR') {
      // Find collector profile
      const collectorProfile = await this.collectorRepo.findByUserId(user.id);
      if (collectorProfile) {
        queryFilters.assignedCollectorId = collectorProfile.id;
      }
    }

    return this.reportRepo.find(queryFilters);
  }

  async getReportById(id: string, user: User): Promise<WasteReport> {
    const report = await this.reportRepo.findById(id);
    if (!report) {
      throw new Error('Waste report not found.');
    }

    // Role check: Citizen can only view their own
    if (user.role === 'CITIZEN' && report.citizenId !== user.id) {
      throw new Error('Unauthorized to view this report.');
    }

    return report;
  }

  async verifyReport(
    reportId: string,
    admin: User,
    notes?: string,
    urgencyOverride?: UrgencyLevel
  ): Promise<WasteReport> {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    if (report.status !== 'SUBMITTED' && report.status !== 'UNDER_REVIEW') {
      throw new Error(`Cannot verify a report that is already ${report.status}`);
    }

    const updates: Partial<WasteReport> = {
      verificationNotes: notes || 'Verified by municipal authority.',
    };
    if (urgencyOverride) {
      updates.urgency = urgencyOverride;
    }

    await this.reportRepo.update(reportId, updates);

    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'VERIFIED',
      changedByUserId: admin.id,
      changedByName: admin.name,
      changedByRole: 'ADMIN',
      note: notes || 'Report verified by municipal waste department.',
    });

    // Notify citizen
    await notificationService.notify(
      report.citizenId,
      'Report Verified by Municipality',
      `Your report ${report.reportCode} has been verified and will be assigned to a field collector shortly.`,
      'SUCCESS',
      report.id
    );

    return updated!;
  }

  async rejectReport(reportId: string, admin: User, reason: string): Promise<WasteReport> {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    if (!reason || reason.trim().length < 5) {
      throw new Error('Please provide an explicit rejection reason for citizen transparency.');
    }

    await this.reportRepo.update(reportId, {
      verificationNotes: `Rejected: ${reason}`,
    });

    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'REJECTED',
      changedByUserId: admin.id,
      changedByName: admin.name,
      changedByRole: 'ADMIN',
      note: `Rejected: ${reason}`,
    });

    await notificationService.notify(
      report.citizenId,
      'Report Rejected',
      `Your report ${report.reportCode} could not be approved: ${reason}`,
      'WARNING',
      report.id
    );

    return updated!;
  }

  async assignCollector(
    reportId: string,
    collectorProfileId: string,
    admin: User,
    assignmentNotes?: string
  ): Promise<WasteReport> {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    const collector = await this.collectorRepo.findById(collectorProfileId);
    if (!collector) throw new Error('Collector profile not found.');

    await this.reportRepo.update(reportId, {
      assignedCollectorId: collector.id,
      assignedCollectorName: collector.name,
      assignedCollectorPhone: collector.phone,
    });

    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'ASSIGNED',
      changedByUserId: admin.id,
      changedByName: admin.name,
      changedByRole: 'ADMIN',
      note: `Assigned to collector ${collector.name} (${collector.vehicleNumber}). ${assignmentNotes || ''}`,
    });

    // Notify Collector
    await notificationService.notify(
      collector.userId,
      'New Pickup Task Assigned',
      `Task ${report.reportCode} at ${report.location.address} assigned to you.`,
      'ALERT',
      report.id
    );

    // Notify Citizen
    await notificationService.notify(
      report.citizenId,
      'Collector Assigned',
      `Field collector ${collector.name} has been assigned to pick up waste report ${report.reportCode}.`,
      'INFO',
      report.id
    );

    return updated!;
  }

  async cancelReport(reportId: string, citizen: User, reason?: string): Promise<WasteReport> {
    const report = await this.reportRepo.findById(reportId);
    if (!report) throw new Error('Report not found.');

    if (report.citizenId !== citizen.id && citizen.role !== 'ADMIN') {
      throw new Error('Unauthorized to cancel this report.');
    }

    if (report.status === 'COLLECTED' || report.status === 'VERIFIED_COMPLETED') {
      throw new Error('Cannot cancel a task that has already been collected.');
    }

    const updated = await this.reportRepo.addStatusHistory(reportId, {
      status: 'CANCELLED',
      changedByUserId: citizen.id,
      changedByName: citizen.name,
      changedByRole: citizen.role,
      note: reason || 'Cancelled by reporting citizen.',
    });

    return updated!;
  }
}

export const reportService = new ReportService();
