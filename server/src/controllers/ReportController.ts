import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { reportService } from '../services/ReportService';
import { sendSuccess, sendError } from '../utils/responseHelper';

export class ReportController {
  async create(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const { wasteCategory, description, imageUrl, urgency, location } = req.body;

      if (!wasteCategory || !imageUrl || !location) {
        sendError(res, 'Waste category, image, and location coordinates are required.', 400, 'VALIDATION_ERROR');
        return;
      }

      const report = await reportService.createReport(req.user, {
        wasteCategory,
        description,
        imageUrl,
        urgency,
        location,
      });

      sendSuccess(res, report, 'Waste report registered successfully', 201);
    } catch (err: any) {
      sendError(res, err.message, 400, 'CREATE_REPORT_FAILED');
    }
  }

  async getAll(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const { status, wasteCategory, urgency, wardNumber, search, page, limit, sortBy, sortOrder } = req.query;

      const result = await reportService.getReports(req.user, {
        status: status as any,
        wasteCategory: wasteCategory as string,
        urgency: urgency as string,
        wardNumber: wardNumber ? parseInt(wardNumber as string, 10) : undefined,
        search: search as string,
        page: page ? parseInt(page as string, 10) : 1,
        limit: limit ? parseInt(limit as string, 10) : 20,
        sortBy: sortBy as any,
        sortOrder: sortOrder as any,
      });

      sendSuccess(res, result, 'Reports retrieved successfully');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_REPORTS_FAILED');
    }
  }

  async getById(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const report = await reportService.getReportById(req.params.id, req.user);
      sendSuccess(res, report, 'Report details retrieved');
    } catch (err: any) {
      sendError(res, err.message, 404, 'REPORT_NOT_FOUND');
    }
  }

  async verify(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'ADMIN') {
        sendError(res, 'Only municipal administrators can verify reports.', 403, 'FORBIDDEN');
        return;
      }

      const { notes, urgencyOverride } = req.body;
      const report = await reportService.verifyReport(req.params.id, req.user, notes, urgencyOverride);
      sendSuccess(res, report, 'Report verified successfully');
    } catch (err: any) {
      sendError(res, err.message, 400, 'VERIFY_REPORT_FAILED');
    }
  }

  async reject(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'ADMIN') {
        sendError(res, 'Only municipal administrators can reject reports.', 403, 'FORBIDDEN');
        return;
      }

      const { reason } = req.body;
      const report = await reportService.rejectReport(req.params.id, req.user, reason);
      sendSuccess(res, report, 'Report rejected');
    } catch (err: any) {
      sendError(res, err.message, 400, 'REJECT_REPORT_FAILED');
    }
  }

  async assign(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'ADMIN') {
        sendError(res, 'Only municipal administrators can assign collectors.', 403, 'FORBIDDEN');
        return;
      }

      const { collectorProfileId, notes } = req.body;
      if (!collectorProfileId) {
        sendError(res, 'collectorProfileId is required.', 400, 'VALIDATION_ERROR');
        return;
      }

      const report = await reportService.assignCollector(req.params.id, collectorProfileId, req.user, notes);
      sendSuccess(res, report, 'Collector assigned successfully');
    } catch (err: any) {
      sendError(res, err.message, 400, 'ASSIGN_COLLECTOR_FAILED');
    }
  }

  async cancel(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const { reason } = req.body;
      const report = await reportService.cancelReport(req.params.id, req.user, reason);
      sendSuccess(res, report, 'Report cancelled');
    } catch (err: any) {
      sendError(res, err.message, 400, 'CANCEL_REPORT_FAILED');
    }
  }
}

export const reportController = new ReportController();
