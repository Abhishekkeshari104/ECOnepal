import { Router } from 'express';
import authRoutes from './authRoutes';
import reportRoutes from './reportRoutes';
import collectorRoutes from './collectorRoutes';
import rewardRoutes from './rewardRoutes';
import notificationRoutes from './notificationRoutes';
import adminRoutes from './adminRoutes';

const apiRouter = Router();

apiRouter.use('/auth', authRoutes);
apiRouter.use('/reports', reportRoutes);
apiRouter.use('/collectors', collectorRoutes);
apiRouter.use('/rewards', rewardRoutes);
apiRouter.use('/notifications', notificationRoutes);
apiRouter.use('/admin', adminRoutes);

apiRouter.get('/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'Eco Nepal Smart Waste Management Platform',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

export default apiRouter;
