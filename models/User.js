const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['patient', 'doctor'], required: true },
  specialization: { type: String, default: '' }, // only for doctors
  age: { type: Number },                          // only for patients
  phone: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
