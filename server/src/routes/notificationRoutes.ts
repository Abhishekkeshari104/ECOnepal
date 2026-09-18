import { Router } from 'express';
import { notificationController } from '../controllers/NotificationController';
import { authenticateToken } from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticateToken, (req, res) => notificationController.getAll(req, res));
router.patch('/:id/read', authenticateToken, (req, res) => notificationController.markAsRead(req, res));
router.post('/read-all', authenticateToken, (req, res) => notificationController.markAllRead(req, res));

export default router;
