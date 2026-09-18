import { CollectorProfile, LocationCoordinates } from '../models/types';

export interface ICollectorRepository {
  findById(id: string): Promise<CollectorProfile | null>;
  findByUserId(userId: string): Promise<CollectorProfile | null>;
  getAll(filter?: { status?: string; wardNumber?: number }): Promise<CollectorProfile[]>;
  create(profile: Omit<CollectorProfile, 'id' | 'createdAt'>): Promise<CollectorProfile>;
  update(id: string, updates: Partial<CollectorProfile>): Promise<CollectorProfile | null>;
  updateLocation(id: string, location: LocationCoordinates): Promise<CollectorProfile | null>;
  incrementCompletedCount(id: string): Promise<number>;
}
