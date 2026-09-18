import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { collectorService } from '../services/CollectorService';
import { sendSuccess, sendError } from '../utils/responseHelper';

export class CollectorController {
  async getAll(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const { status, wardNumber } = req.query;
      const collectors = await collectorService.getAllCollectors(
        status as string,
        wardNumber ? parseInt(wardNumber as string, 10) : undefined
      );
      sendSuccess(res, collectors, 'Collectors retrieved successfully');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_COLLECTORS_FAILED');
    }
  }

  async getMyProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }
      const profile = await collectorService.getCollectorProfileByUserId(req.user.id);
      sendSuccess(res, profile, 'Collector profile retrieved');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_PROFILE_FAILED');
    }
  }

  async getTasks(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || (req.user.role !== 'COLLECTOR' && req.user.role !== 'ADMIN')) {
        sendError(res, 'Access restricted to field waste collectors.', 403, 'FORBIDDEN');
        return;
      }

      const { group } = req.query;
      const tasks = await collectorService.getAssignedTasks(req.user, group as any);
      sendSuccess(res, tasks, 'Tasks retrieved successfully');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_TASKS_FAILED');
    }
  }

  async acceptTask(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'COLLECTOR') {
        sendError(res, 'Only collectors can accept collection tasks.', 403, 'FORBIDDEN');
        return;
      }

      const report = await collectorService.acceptTask(req.params.id, req.user);
      sendSuccess(res, report, 'Task accepted');
    } catch (err: any) {
      sendError(res, err.message, 400, 'ACCEPT_TASK_FAILED');
    }
  }

  async startRoute(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'COLLECTOR') {
        sendError(res, 'Only collectors can start collection dispatch.', 403, 'FORBIDDEN');
        return;
      }

      const report = await collectorService.startEnRoute(req.params.id, req.user);
      sendSuccess(res, report, 'Dispatch started - en route to location');
    } catch (err: any) {
      sendError(res, err.message, 400, 'START_ROUTE_FAILED');
    }
  }

  async completeTask(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'COLLECTOR') {
        sendError(res, 'Only collectors can mark collection completed.', 403, 'FORBIDDEN');
        return;
      }

      const { proofImageUrl, remarks, collectedWeightKg } = req.body;
      const report = await collectorService.submitCollectionProof(req.params.id, req.user, {
        proofImageUrl,
        remarks,
        collectedWeightKg: collectedWeightKg ? parseFloat(collectedWeightKg) : undefined,
      });

      sendSuccess(res, report, 'Waste pickup successfully completed and verified');
    } catch (err: any) {
      sendError(res, err.message, 400, 'COMPLETE_TASK_FAILED');
    }
  }

  async updateLocation(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'COLLECTOR') {
        sendError(res, 'Only collectors can update location.', 403, 'FORBIDDEN');
        return;
      }

      const { latitude, longitude } = req.body;
      if (typeof latitude !== 'number' || typeof longitude !== 'number') {
        sendError(res, 'Valid coordinates are required.', 400, 'VALIDATION_ERROR');
        return;
      }

      const updated = await collectorService.updateLiveLocation(req.user, { latitude, longitude });
      sendSuccess(res, updated, 'Collector location updated');
    } catch (err: any) {
      sendError(res, err.message, 400, 'UPDATE_LOCATION_FAILED');
    }
  }
}

export const collectorController = new CollectorController();
