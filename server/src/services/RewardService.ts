import { IRewardRepository } from '../repositories/IRewardRepository';
import { rewardRepository } from '../repositories/RewardRepository';
import { IUserRepository } from '../repositories/IUserRepository';
import { userRepository } from '../repositories/UserRepository';
import { RewardTransaction, WasteCategoryType, UrgencyLevel } from '../models/types';
import { notificationService } from './NotificationService';

export interface AvailableRewardItem {
  id: string;
  title: string;
  pointsRequired: number;
  category: 'TAX_REBATE' | 'VOUCHER' | 'COMMUNITY' | 'MERCH';
  partnerName: string;
  description: string;
  badge: string;
}

export const AVAILABLE_REWARDS_CATALOG: AvailableRewardItem[] = [
  {
    id: 'rew_item_1',
    title: '15% Municipal Property Sanitation Tax Discount',
    pointsRequired: 150,
    category: 'TAX_REBATE',
    partnerName: 'Kathmandu Metropolitan City Revenue Dept',
    description: 'Official tax discount certificate on annual municipal property sanitation levy.',
    badge: 'Municipal Verified',
  },
  {
    id: 'rew_item_2',
    title: 'NPR 250 Clean Grocery Voucher',
    pointsRequired: 80,
    category: 'VOUCHER',
    partnerName: 'Bhat-Bhateni Supermarket',
    description: 'Redeemable on organic and eco-friendly home grocery items at all branches.',
    badge: 'Eco Shopping',
  },
  {
    id: 'rew_item_3',
    title: 'Home Composting Bin Starter Kit (50% Off)',
    pointsRequired: 60,
    category: 'COMMUNITY',
    partnerName: 'Doko Recyclers Nepal',
    description: 'Aerobic waste composting bin with bokashi bran for household kitchen segregation.',
    badge: 'Zero Waste',
  },
  {
    id: 'rew_item_4',
    title: 'Kathmandu Green Citizen Tree Planting Certificate',
    pointsRequired: 40,
    category: 'COMMUNITY',
    partnerName: 'Nepal Forest & Environment Department',
    description: 'A native sapling planted along Ring Road Green Corridor in your honor.',
    badge: 'Environmental Pioneer',
  },
];

export class RewardService {
  // Configurable reward policy
  private basePoints = 10;
  private recyclableBonus = 10;
  private urgentHazardousBonus = 5;

  constructor(
    private rewardRepo: IRewardRepository = rewardRepository,
    private userRepo: IUserRepository = userRepository
  ) {}

  calculatePoints(category: WasteCategoryType, urgency: UrgencyLevel): { total: number; breakdown: string[] } {
    const breakdown: string[] = [`Base valid civic report: +${this.basePoints} pts`];
    let total = this.basePoints;

    const recyclableCategories: WasteCategoryType[] = ['Plastic', 'Paper', 'Glass', 'Metal', 'Electronic Waste'];
    if (recyclableCategories.includes(category)) {
      total += this.recyclableBonus;
      breakdown.push(`Recyclable segregation incentive (${category}): +${this.recyclableBonus} pts`);
    }

    if (urgency === 'HIGH' || urgency === 'CRITICAL') {
      total += this.urgentHazardousBonus;
      breakdown.push(`High priority public hazard report: +${this.urgentHazardousBonus} pts`);
    }

    return { total, breakdown };
  }

  async awardPointsForReport(
    userId: string,
    reportId: string,
    category: WasteCategoryType,
    urgency: UrgencyLevel
  ): Promise<RewardTransaction> {
    const { total, breakdown } = this.calculatePoints(category, urgency);

    const transaction = await this.rewardRepo.createTransaction({
      userId,
      reportId,
      points: total,
      type: 'EARNED',
      title: `Waste Collection Verified (+${total} Points)`,
      description: breakdown.join(' | '),
    });

    await this.userRepo.updatePoints(userId, total);

    await notificationService.notify(
      userId,
      'Eco Reward Points Awarded!',
      `Congratulations! You earned ${total} Eco Points for verified civic waste collection.`,
      'SUCCESS',
      reportId
    );

    return transaction;
  }

  async getUserRewardSummary(userId: string) {
    const user = await this.userRepo.findById(userId);
    const history = await this.rewardRepo.findByUserId(userId);
    return {
      currentPoints: user?.rewardPoints || 0,
      history,
      availableCatalog: AVAILABLE_REWARDS_CATALOG,
    };
  }

  async redeemReward(userId: string, rewardItemId: string) {
    const item = AVAILABLE_REWARDS_CATALOG.find((r) => r.id === rewardItemId);
    if (!item) {
      throw new Error('Selected reward item was not found in catalog.');
    }

    const user = await this.userRepo.findById(userId);
    if (!user) throw new Error('User not found.');

    if (user.rewardPoints < item.pointsRequired) {
      throw new Error(
        `Insufficient points. You need ${item.pointsRequired} points but have ${user.rewardPoints}.`
      );
    }

    // Deduct points
    await this.userRepo.updatePoints(userId, -item.pointsRequired);

    const tx = await this.rewardRepo.createTransaction({
      userId,
      points: -item.pointsRequired,
      type: 'REDEEMED',
      title: `Redeemed: ${item.title}`,
      description: `Coupon voucher code generated: ECO-VOUCHER-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    });

    await notificationService.notify(
      userId,
      'Reward Redeemed Successfully',
      `You redeemed "${item.title}". Voucher code has been activated for partner use.`,
      'SUCCESS'
    );

    return {
      transaction: tx,
      voucherCode: `ECO-${item.category}-${Date.now().toString(36).toUpperCase()}`,
      newBalance: user.rewardPoints - item.pointsRequired,
    };
  }
}

export const rewardService = new RewardService();
