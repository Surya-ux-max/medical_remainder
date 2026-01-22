const mongoose = require('mongoose');

const MedicineSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  name: String,
  dosage: String,
  times: [String],
  instructions: String,
  critical: Boolean
});

module.exports = mongoose.model('Medicine', MedicineSchema);
