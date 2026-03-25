import express from 'express';
import { registerTeacher, getTeacherDashboard, markAttendance } from '../controllers/teacherController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Teacher registration
router.post('/register', registerTeacher);

// Teacher dashboard (protected)
router.get('/dashboard', protect, getTeacherDashboard);

// Mark attendance (protected)
router.post('/attendance', protect, markAttendance);

export default router;