const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  movieId: { type: String, required: true, index: true },
  movieTitle: { type: String, required: true },
  username: { type: String, required: true },
  text: { type: String, required: true },
  rating: { type: Number, required: true, min: 0, max: 10 },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', ReviewSchema);
