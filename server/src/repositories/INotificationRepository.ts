import { AppNotification } from '../models/types';

export interface INotificationRepository {
  create(notif: Omit<AppNotification, 'id' | 'createdAt'>): Promise<AppNotification>;
  findByUserId(userId: string): Promise<AppNotification[]>;
  markAsRead(id: string, userId: string): Promise<boolean>;
  markAllAsRead(userId: string): Promise<number>;
}
