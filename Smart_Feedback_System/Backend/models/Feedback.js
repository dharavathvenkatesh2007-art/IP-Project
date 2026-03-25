import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  text: { type: String, required: true },
  rating: { type: Number, min: 1, max: 5, required: true },
  sentiment: { type: String, enum: ['positive', 'negative', 'neutral'], required: true },
  timestamp: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Feedback', feedbackSchema);