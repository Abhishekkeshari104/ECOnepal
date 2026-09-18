import { INotificationRepository } from '../repositories/INotificationRepository';
import { notificationRepository } from '../repositories/NotificationRepository';
import { AppNotification } from '../models/types';

export class NotificationService {
  constructor(private notifRepo: INotificationRepository = notificationRepository) {}

  async notify(
    userId: string,
    title: string,
    message: string,
    type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT' = 'INFO',
    reportId?: string
  ): Promise<AppNotification> {
    return this.notifRepo.create({
      userId,
      title,
      message,
      type,
      reportId,
      read: false,
    });
  }

  async getUserNotifications(userId: string): Promise<AppNotification[]> {
    return this.notifRepo.findByUserId(userId);
  }

  async markAsRead(id: string, userId: string): Promise<boolean> {
    return this.notifRepo.markAsRead(id, userId);
  }

  async markAllAsRead(userId: string): Promise<number> {
    return this.notifRepo.markAllAsRead(userId);
  }
}

export const notificationService = new NotificationService();
