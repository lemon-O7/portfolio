import { Router } from 'express';
import mongoose from 'mongoose';
import { getProjects } from '../controllers/projectController.js';
import { submitContact } from '../controllers/contactController.js';
import { contactRateLimiter } from '../middleware/rateLimit.js';

const router = Router();

router.get('/health', (_req, res) => {
  res.status(200).json({
    status: 'ok',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString(),
  });
});

router.get('/projects', getProjects);
router.post('/contact', contactRateLimiter, submitContact);

export default router;
