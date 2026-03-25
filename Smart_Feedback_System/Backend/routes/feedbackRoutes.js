import express from 'express';
import { submitFeedback, getFeedback } from '../controllers/feedbackController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Submit feedback (student, protected)
router.post('/submit', protect, submitFeedback);

// Get feedback (teacher, protected)
router.get('/view', protect, getFeedback);

export default router;