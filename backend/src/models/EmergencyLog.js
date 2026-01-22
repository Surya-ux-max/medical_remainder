const mongoose = require('mongoose');

const EmergencyLogSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  reason: String,
  triggeredAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('EmergencyLog', EmergencyLogSchema);
