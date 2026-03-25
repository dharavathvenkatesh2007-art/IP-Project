import Teacher from '../models/Teacher.js';
import bcrypt from 'bcryptjs';

// Register Teacher
export const registerTeacher = async (req, res) => {
  try {
    const { name, email, username, password, department, level, subjects } = req.body;

    const existing = await Teacher.findOne({ $or: [{ email }, { username }] });
    if (existing) return res.status(400).json({ message: 'Teacher already exists' });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const teacher = new Teacher({
      name,
      email,
      username,
      password: hashedPassword,
      department,
      level,
      subjects
    });

    await teacher.save();
    res.status(201).json({ message: 'Teacher registered successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Teacher Dashboard
export const getTeacherDashboard = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.user.id).select('-password');
    res.json(teacher);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Mark Attendance
export const markAttendance = async (req, res) => {
  try {
    const { subject } = req.body;
    // In a real system, update student attendance here
    res.json({ message: `Attendance marked for ${subject}` });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};