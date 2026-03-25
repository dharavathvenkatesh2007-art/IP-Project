import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  roll: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // hashed with bcrypt
  level: { type: String, required: true },    // UG or PG
  department: { type: String, required: true },
  year: { type: String, required: true },
  section: { type: String },
  academicYear: { type: String },
  subjects: { type: [String], default: [] },
  attendance: { type: Map, of: Number, default: {} }
}, { timestamps: true });

export default mongoose.model('Student', studentSchema);