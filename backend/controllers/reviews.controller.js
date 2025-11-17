const Review = require('../models/review.model');

exports.getAll = async (req, res) => {
  try {
    const reviews = await Review.find().sort({ date: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getByMovie = async (req, res) => {
  try {
    const movieId = req.params.movieId;
    const reviews = await Review.find({ movieId }).sort({ date: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.create = async (req, res) => {
  try {
    const { movieId, movieTitle, username, text, rating } = req.body;
    if (!movieId || !movieTitle || !username || !text || rating == null) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const review = new Review({ movieId, movieTitle, username, text, rating });
    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.update = async (req, res) => {
  try {
    const id = req.params.id;
    const update = req.body;
    const updated = await Review.findByIdAndUpdate(id, update, { new: true });
    if (!updated) return res.status(404).json({ message: 'Review not found' });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.remove = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await Review.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Review not found' });
    res.json({ message: 'Deleted', id: deleted._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
