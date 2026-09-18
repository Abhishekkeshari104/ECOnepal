import { Router } from 'express';
import { adminController } from '../controllers/AdminController';
import { authenticateToken, requireRoles } from '../middleware/authMiddleware';

const router = Router();

router.get('/analytics', authenticateToken, requireRoles('ADMIN'), (req, res) =>
  adminController.getAnalytics(req, res)
);
router.get('/settings', authenticateToken, (req, res) =>
  adminController.getSettings(req, res)
);
router.patch('/settings', authenticateToken, requireRoles('ADMIN'), (req, res) =>
  adminController.updateSettings(req, res)
);

export default router;
