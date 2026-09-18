import { INotificationRepository } from './INotificationRepository';
import { AppNotification } from '../models/types';
import { SEED_NOTIFICATIONS } from '../data/seedData';

export class NotificationRepository implements INotificationRepository {
  private notifications: AppNotification[] = [];

  constructor() {
    this.notifications = [...SEED_NOTIFICATIONS];
  }

  async create(notifData: Omit<AppNotification, 'id' | 'createdAt'>): Promise<AppNotification> {
    const notif: AppNotification = {
      ...notifData,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      createdAt: new Date().toISOString(),
    };
    this.notifications.unshift(notif);
    return { ...notif };
  }

  async findByUserId(userId: string): Promise<AppNotification[]> {
    return this.notifications
      .filter((n) => n.userId === userId)
      .map((n) => ({ ...n }));
  }

  async markAsRead(id: string, userId: string): Promise<boolean> {
    const item = this.notifications.find((n) => n.id === id && n.userId === userId);
    if (!item) return false;
    item.read = true;
    return true;
  }

  async markAllAsRead(userId: string): Promise<number> {
    let count = 0;
    this.notifications.forEach((n) => {
      if (n.userId === userId && !n.read) {
        n.read = true;
        count++;
      }
    });
    return count;
  }
}

export const notificationRepository = new NotificationRepository();
