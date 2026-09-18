import { IRewardRepository } from './IRewardRepository';
import { RewardTransaction } from '../models/types';
import { SEED_REWARDS } from '../data/seedData';

export class RewardRepository implements IRewardRepository {
  private transactions: RewardTransaction[] = [];

  constructor() {
    this.transactions = [...SEED_REWARDS];
  }

  async createTransaction(txData: Omit<RewardTransaction, 'id' | 'timestamp'>): Promise<RewardTransaction> {
    const newTx: RewardTransaction = {
      ...txData,
      id: `rew_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toISOString(),
    };
    this.transactions.unshift(newTx);
    return { ...newTx };
  }

  async findByUserId(userId: string): Promise<RewardTransaction[]> {
    return this.transactions
      .filter((t) => t.userId === userId)
      .map((t) => ({ ...t }));
  }

  async getAll(): Promise<RewardTransaction[]> {
    return this.transactions.map((t) => ({ ...t }));
  }
}

export const rewardRepository = new RewardRepository();
