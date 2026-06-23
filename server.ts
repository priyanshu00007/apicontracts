import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mysql from 'mysql2/promise';
import bunkerRoutes from './routes/bunkers';
import projectorRoutes from './routes/projectors';
import { seed } from './seed';

async function main() {
  const DB_NAME = process.env.DB_NAME || 'projector_bunker';

  const init = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    waitForConnections: true,
    connectionLimit: 1,
    queueLimit: 0,
  });

  await init.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\``);
  await init.end();

  await seed();

  const app = express();

  app.use(helmet({ contentSecurityPolicy: false, crossOriginEmbedderPolicy: false }));
  app.use(cors());
  app.use(express.json());

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      status: 'OK',
      message: 'Projector & Bunker API is running',
      timestamp: new Date().toISOString(),
    });
  });

  app.use('/api/bunkers', bunkerRoutes);
  app.use('/api/projectors', projectorRoutes);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    console.error('Unhandled error:', err.message);
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
  });

  const PORT = Number(process.env.PORT) || 5001;
  app.listen(PORT, () => {
    console.log(`Projector & Bunker API running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

main().catch(err => {
  console.error('Failed to start:', err.message);
  process.exit(1);
});

