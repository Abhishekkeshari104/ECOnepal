import { Router } from 'express';
import { collectorController } from '../controllers/CollectorController';
import { authenticateToken, requireRoles } from '../middleware/authMiddleware';

const router = Router();

router.get('/', authenticateToken, requireRoles('ADMIN', 'COLLECTOR'), (req, res) =>
  collectorController.getAll(req, res)
);
router.get('/me/profile', authenticateToken, requireRoles('COLLECTOR'), (req, res) =>
  collectorController.getMyProfile(req, res)
);
router.get('/tasks', authenticateToken, requireRoles('COLLECTOR', 'ADMIN'), (req, res) =>
  collectorController.getTasks(req, res)
);
router.post('/tasks/:id/accept', authenticateToken, requireRoles('COLLECTOR'), (req, res) =>
  collectorController.acceptTask(req, res)
);
router.post('/tasks/:id/start', authenticateToken, requireRoles('COLLECTOR'), (req, res) =>
  collectorController.startRoute(req, res)
);
router.post('/tasks/:id/complete', authenticateToken, requireRoles('COLLECTOR'), (req, res) =>
  collectorController.completeTask(req, res)
);
router.post('/location', authenticateToken, requireRoles('COLLECTOR'), (req, res) =>
  collectorController.updateLocation(req, res)
);

export default router;
