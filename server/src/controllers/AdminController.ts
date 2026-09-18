import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { adminService } from '../services/AdminService';
import { sendSuccess, sendError } from '../utils/responseHelper';

export class AdminController {
  async getAnalytics(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'ADMIN') {
        sendError(res, 'Access denied. Municipal Admin only.', 403, 'FORBIDDEN');
        return;
      }

      const analytics = await adminService.getAnalytics();
      sendSuccess(res, analytics, 'Analytics data retrieved');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_ANALYTICS_FAILED');
    }
  }

  async getSettings(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      const settings = await adminService.getSystemSettings();
      sendSuccess(res, settings, 'System settings retrieved');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_SETTINGS_FAILED');
    }
  }

  async updateSettings(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user || req.user.role !== 'ADMIN') {
        sendError(res, 'Only municipal administrators can update system settings.', 403, 'FORBIDDEN');
        return;
      }

      const settings = await adminService.updateSystemSettings(req.body);
      sendSuccess(res, settings, 'System settings updated');
    } catch (err: any) {
      sendError(res, err.message, 400, 'UPDATE_SETTINGS_FAILED');
    }
  }
}

export const adminController = new AdminController();
