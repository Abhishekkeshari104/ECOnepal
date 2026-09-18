import { IUserRepository } from './IUserRepository';
import { User } from '../models/types';
import { SEED_USERS } from '../data/seedData';

export class UserRepository implements IUserRepository {
  private users: Map<string, User> = new Map();

  constructor() {
    // Seed initial users
    SEED_USERS.forEach((u) => {
      this.users.set(u.id, { ...u });
    });
  }

  async findById(id: string): Promise<User | null> {
    const user = this.users.get(id);
    return user ? { ...user } : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const normalized = email.trim().toLowerCase();
    for (const u of this.users.values()) {
      if (u.email.toLowerCase() === normalized) {
        return { ...u };
      }
    }
    return null;
  }

  async findByGoogleId(googleId: string): Promise<User | null> {
    for (const u of this.users.values()) {
      if (u.googleId === googleId) {
        return { ...u };
      }
    }
    return null;
  }

  async create(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const now = new Date().toISOString();
    const id = `user_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`;
    const user: User = {
      ...userData,
      id,
      rewardPoints: userData.rewardPoints || 0,
      createdAt: now,
      updatedAt: now,
    };
    this.users.set(id, user);
    return { ...user };
  }

  async update(id: string, updates: Partial<User>): Promise<User | null> {
    const existing = this.users.get(id);
    if (!existing) return null;

    const updated: User = {
      ...existing,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    this.users.set(id, updated);
    return { ...updated };
  }

  async updatePoints(id: string, deltaPoints: number): Promise<number> {
    const user = this.users.get(id);
    if (!user) return 0;

    user.rewardPoints = Math.max(0, user.rewardPoints + deltaPoints);
    user.updatedAt = new Date().toISOString();
    this.users.set(id, user);
    return user.rewardPoints;
  }

  async getAll(filter?: { role?: string }): Promise<User[]> {
    let list = Array.from(this.users.values());
    if (filter?.role) {
      list = list.filter((u) => u.role === filter.role);
    }
    return list.map((u) => ({ ...u }));
  }
}

export const userRepository = new UserRepository();
