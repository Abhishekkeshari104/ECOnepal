import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { notificationService } from '../services/NotificationService';
import { sendSuccess, sendError } from '../utils/responseHelper';

export class NotificationController {
  async getAll(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const notifs = await notificationService.getUserNotifications(req.user.id);
      sendSuccess(res, notifs, 'Notifications retrieved');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_NOTIFICATIONS_FAILED');
    }
  }

  async markAsRead(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      await notificationService.markAsRead(req.params.id, req.user.id);
      sendSuccess(res, { read: true }, 'Marked as read');
    } catch (err: any) {
      sendError(res, err.message, 400, 'MARK_READ_FAILED');
    }
  }

  async markAllRead(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const count = await notificationService.markAllAsRead(req.user.id);
      sendSuccess(res, { count }, 'All marked as read');
    } catch (err: any) {
      sendError(res, err.message, 500, 'MARK_ALL_READ_FAILED');
    }
  }
}

export const notificationController = new NotificationController();
