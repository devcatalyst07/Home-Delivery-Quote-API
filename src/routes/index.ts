import { Application } from 'express';
import healthRouter from './health';
import quoteRouter from './quotes';
import shipmentRouter from './shipments';

export function setupRoutes(app: Application): void {
  app.use('/health', healthRouter);
  app.use('/api/quotes', quoteRouter);
  app.use('/api/shipments', shipmentRouter);
}