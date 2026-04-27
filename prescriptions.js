const express = require('express');
const router = express.Router();
const Prescription = require('./Prescription');
const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided' });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
};

// ADD PRESCRIPTION (doctor)
router.post('/add', auth, async (req, res) => {
  try {
    const { patientId, diagnosis, medicines, notes } = req.body;
    const prescription = new Prescription({
      patient: patientId,
      doctor: req.user.id,
      diagnosis, medicines, notes
    });
    await prescription.save();
    res.status(201).json({ message: 'Prescription added successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
});

// GET MY PRESCRIPTIONS (patient)
router.get('/my', auth, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ patient: req.user.id })
      .populate('doctor', 'name specialization')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// GET PRESCRIPTIONS GIVEN BY DOCTOR
router.get('/given', auth, async (req, res) => {
  try {
    const prescriptions = await Prescription.find({ doctor: req.user.id })
      .populate('patient', 'name age')
      .sort({ createdAt: -1 });
    res.json(prescriptions);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
