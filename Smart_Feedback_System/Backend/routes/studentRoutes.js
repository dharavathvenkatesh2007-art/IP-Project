import express from 'express';
import { registerStudent, getStudentDashboard } from '../controllers/studentController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Student registration
router.post('/register', registerStudent);

// Student dashboard (protected)
router.get('/dashboard', protect, getStudentDashboard);

export default router;