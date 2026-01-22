const mongoose = require('mongoose');

const ReminderLogSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  medicineId: mongoose.Schema.Types.ObjectId,
  scheduledTime: String,
  taken: Boolean,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('ReminderLog', ReminderLogSchema);
