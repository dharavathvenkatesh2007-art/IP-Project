import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Student from '../models/Student.js';
import Faculty from '../models/Teacher.js';

export const login = async (req, res) => {
  const { identifier, password, role } = req.body;
  let user;

  try {
    if (role === 'student') {
      user = await Student.findOne({ $or: [{ email: identifier }, { roll: identifier }] });
    } else if (role === 'teacher') {
      user = await Faculty.findOne({ $or: [{ email: identifier }, { username: identifier }] });
    } else {
      return res.json({ message: 'Invalid role' });
    }

    if (!user) return res.json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ message: 'Invalid credentials' });

    // Generate JWT
    const token = jwt.sign({ id: user._id, role }, 'secretkey', { expiresIn: '1h' });

    // Remove password before sending
    const { password: _, ...userWithoutPassword } = user.toObject();

    res.json({ token, user: userWithoutPassword });
  } catch (err) {
    res.status(500).json({ message: 'Error logging in', error: err });
  }
};