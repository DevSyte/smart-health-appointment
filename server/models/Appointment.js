const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  doctorName: String,
  doctorSpecialty: String,
  patientName: String,
  patientEmail: String,
  patientPhone: String,
  date: { type: Date, required: true },
  time: String,
  symptoms: String,
  status: { type: String, default: 'pending' },
  amount: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
