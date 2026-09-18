import express from 'express';
import path from 'path';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import apiRouter from './server/src/routes/index';
import { errorHandler } from './server/src/middleware/errorHandler';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  // Generous limit to safely allow waste photographs and pickup verification proofs in base64 / binary
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // API routes FIRST
  app.use('/api', apiRouter);

  // Central error handler for API routes
  app.use(errorHandler);

  // Vite middleware for development / static serving for production
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[ECO NEPAL] Civic Platform running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('[ECO NEPAL] Failed to start server:', err);
});
