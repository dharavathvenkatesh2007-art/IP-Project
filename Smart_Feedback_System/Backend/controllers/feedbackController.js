import Feedback from '../models/Feedback.js';

// Simple sentiment analyzer
function analyzeSentiment(text) {
  const t = text.toLowerCase();
  if (t.includes('good') || t.includes('excellent') || t.includes('helpful') || t.includes('great')) return 'positive';
  if (t.includes('bad') || t.includes('poor') || t.includes('boring') || t.includes('terrible')) return 'negative';
  return 'neutral';
}

// Submit Feedback
export const submitFeedback = async (req, res) => {
  try {
    const { subject, text, rating } = req.body;
    const sentiment = analyzeSentiment(text);

    const feedback = new Feedback({ subject, text, rating, sentiment });
    await feedback.save();

    res.status(201).json({ message: 'Feedback submitted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// Get Feedback for Teacher
export const getFeedback = async (req, res) => {
  try {
    const { subjects } = req.user; // teacher subjects
    const feedbacks = await Feedback.find({ subject: { $in: subjects } });
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};