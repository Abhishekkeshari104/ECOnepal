import { ICollectorRepository } from './ICollectorRepository';
import { CollectorProfile, LocationCoordinates } from '../models/types';
import { SEED_COLLECTORS } from '../data/seedData';

export class CollectorRepository implements ICollectorRepository {
  private collectors: Map<string, CollectorProfile> = new Map();

  constructor() {
    SEED_COLLECTORS.forEach((c) => {
      this.collectors.set(c.id, { ...c });
    });
  }

  async findById(id: string): Promise<CollectorProfile | null> {
    const col = this.collectors.get(id);
    return col ? { ...col } : null;
  }

  async findByUserId(userId: string): Promise<CollectorProfile | null> {
    for (const c of this.collectors.values()) {
      if (c.userId === userId) {
        return { ...c };
      }
    }
    return null;
  }

  async getAll(filter?: { status?: string; wardNumber?: number }): Promise<CollectorProfile[]> {
    let list = Array.from(this.collectors.values());
    if (filter?.status) {
      list = list.filter((c) => c.status === filter.status);
    }
    if (filter?.wardNumber !== undefined) {
      list = list.filter((c) => c.wardNumber === filter.wardNumber);
    }
    return list.map((c) => ({ ...c }));
  }

  async create(profileData: Omit<CollectorProfile, 'id' | 'createdAt'>): Promise<CollectorProfile> {
    const id = `collector_prof_${Date.now()}`;
    const profile: CollectorProfile = {
      ...profileData,
      id,
      createdAt: new Date().toISOString(),
    };
    this.collectors.set(id, profile);
    return { ...profile };
  }

  async update(id: string, updates: Partial<CollectorProfile>): Promise<CollectorProfile | null> {
    const existing = this.collectors.get(id);
    if (!existing) return null;

    const updated = {
      ...existing,
      ...updates,
    };
    this.collectors.set(id, updated);
    return { ...updated };
  }

  async updateLocation(id: string, location: LocationCoordinates): Promise<CollectorProfile | null> {
    return this.update(id, { currentLocation: location });
  }

  async incrementCompletedCount(id: string): Promise<number> {
    const existing = this.collectors.get(id);
    if (!existing) return 0;
    existing.completedPickupsCount = (existing.completedPickupsCount || 0) + 1;
    this.collectors.set(id, existing);
    return existing.completedPickupsCount;
  }
}

export const collectorRepository = new CollectorRepository();
