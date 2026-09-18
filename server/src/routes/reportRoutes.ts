import { Router } from 'express';
import { reportController } from '../controllers/ReportController';
import { authenticateToken, requireRoles } from '../middleware/authMiddleware';

const router = Router();

router.post('/', authenticateToken, (req, res) => reportController.create(req, res));
router.get('/', authenticateToken, (req, res) => reportController.getAll(req, res));
router.get('/:id', authenticateToken, (req, res) => reportController.getById(req, res));

// Admin Verification and Assignment
router.post('/:id/verify', authenticateToken, requireRoles('ADMIN'), (req, res) =>
  reportController.verify(req, res)
);
router.post('/:id/reject', authenticateToken, requireRoles('ADMIN'), (req, res) =>
  reportController.reject(req, res)
);
router.post('/:id/assign', authenticateToken, requireRoles('ADMIN'), (req, res) =>
  reportController.assign(req, res)
);
router.post('/:id/cancel', authenticateToken, (req, res) =>
  reportController.cancel(req, res)
);

export default router;
