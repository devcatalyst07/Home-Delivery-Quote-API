import express from 'express';
import { PORT } from './config/environment';
import { initStorage } from './config/storage';
import { setupMiddleware } from './middleware';
import { setupRoutes } from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';

async function startServer() {
  try {
    const app = express();
    
    await initStorage();
    
    setupMiddleware(app);
    setupRoutes(app);
    
    app.use(notFoundHandler);
    app.use(errorHandler);
    
    app.listen(PORT, () => {
      
      console.log('Server Running Successfully');
    
      console.log(`Port: ${PORT}`);
      console.log(`Storage: node-persist (local)`);
      console.log(`Email: ADF/XML Format Enabled`);
   
      console.log('Endpoints:');
      console.log('  - Health: GET /health');
      console.log('  - Quotes: GET/POST /api/quotes');
      console.log('  - Shipments: GET/POST /api/shipments');
    
      console.log(`Test: http://localhost:${PORT}/health`);
    
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();