import bcrypt from 'bcryptjs';
import Student from '../models/Student.js';

// Register a new student
export const registerStudent = async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);
    const student = new Student({ ...req.body, password: hashedPassword });
    await student.save();
    res.json({ message: 'Student registered successfully', user: student });
  } catch (err) {
    res.status(500).json({ message: 'Error registering student', error: err });
  }
};

// Get student dashboard
export const getStudentDashboard = async (req, res) => {
  try {
    // In production, decode JWT to identify student
    const student = await Student.findOne(); // demo: return first student
    res.json(student);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching dashboard', error: err });
  }
};