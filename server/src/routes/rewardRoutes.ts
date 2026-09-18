import { Router } from 'express';
import { rewardController } from '../controllers/RewardController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticateToken, (req, res) => rewardController.getSummary(req, res));
router.post('/redeem', authenticateToken, (req, res) => rewardController.redeem(req, res));

export default router;
