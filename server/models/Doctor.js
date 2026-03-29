const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  name: String,
  specialty: String,
  experience: Number,
  education: String,
  fees: Number,
  rating: { type: Number, default: 4.5 },
  image: String,
  isAvailable: { type: Boolean, default: true }
});

module.exports = mongoose.model('Doctor', DoctorSchema);
