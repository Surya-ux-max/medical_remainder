const Medicine = require('../models/Medicine');

exports.addMedicine = async (req, res) => {
  const med = await Medicine.create({
    userId: req.user.id,
    ...req.body
  });
  res.status(201).json(med);
};

exports.getMedicines = async (req, res) => {
  const meds = await Medicine.find({ userId: req.user.id });
  res.json(meds);
};

exports.deleteMedicine = async (req, res) => {
  await Medicine.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};
