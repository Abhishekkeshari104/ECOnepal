import { Response } from 'express';
import { AuthenticatedRequest } from '../middleware/authMiddleware';
import { rewardService } from '../services/RewardService';
import { sendSuccess, sendError } from '../utils/responseHelper';

export class RewardController {
  async getSummary(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const summary = await rewardService.getUserRewardSummary(req.user.id);
      sendSuccess(res, summary, 'Reward summary retrieved');
    } catch (err: any) {
      sendError(res, err.message, 500, 'FETCH_REWARDS_FAILED');
    }
  }

  async redeem(req: AuthenticatedRequest, res: Response): Promise<void> {
    try {
      if (!req.user) {
        sendError(res, 'Authentication required', 401, 'UNAUTHORIZED');
        return;
      }

      const { rewardItemId } = req.body;
      if (!rewardItemId) {
        sendError(res, 'rewardItemId is required.', 400, 'VALIDATION_ERROR');
        return;
      }

      const result = await rewardService.redeemReward(req.user.id, rewardItemId);
      sendSuccess(res, result, 'Reward redeemed successfully');
    } catch (err: any) {
      sendError(res, err.message, 400, 'REDEEM_FAILED');
    }
  }
}

export const rewardController = new RewardController();
