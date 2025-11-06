import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import config from './config/index.js';
import imageRoutes from './routes/imageRoutes.js';
import configRoutes from './routes/configRoutes.js';
import scheduleRoutes from './routes/scheduleRoutes.js';
import schedulerService from './services/schedulerService.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (generated images)
app.use('/public', express.static(path.join(__dirname, '../public')));

// API Routes
app.use('/api', imageRoutes);
app.use('/api', configRoutes);
app.use('/api', scheduleRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: err.message 
  });
});

// Start server
const PORT = config.port;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${config.nodeEnv}`);
  
  // Start scheduler if enabled
  schedulerService.start();
});

export default app;

