import { RewardTransaction } from '../models/types';

export interface IRewardRepository {
  createTransaction(tx: Omit<RewardTransaction, 'id' | 'timestamp'>): Promise<RewardTransaction>;
  findByUserId(userId: string): Promise<RewardTransaction[]>;
  getAll(): Promise<RewardTransaction[]>;
}
