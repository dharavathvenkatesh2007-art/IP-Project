import mongoose from 'mongoose';

const teacherSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed with bcrypt
  department: { type: String, required: true },
  level: { type: String, required: true },    // UG or PG
  subjects: { type: [String], default: [] }
}, { timestamps: true });

export default mongoose.model('Teacher', teacherSchema);