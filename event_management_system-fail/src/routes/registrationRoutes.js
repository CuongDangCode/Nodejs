import express from 'express';
import {
  registerForEvent,
  unregisterFromEvent,
  getRegistrations,
  getRegistrationsByDate
} from '../controllers/registrationController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Protect all routes after this middleware
router.use(protect);

// Student routes
router.post('/', authorize('student'), registerForEvent);
router.delete('/:registrationId', authorize('student'), unregisterFromEvent);

// Admin routes
router.get('/', authorize('admin'), getRegistrations);
router.get('/search', authorize('admin'), getRegistrationsByDate);

export default router; 