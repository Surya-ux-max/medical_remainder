const ReminderLog = require('../models/ReminderLog');

exports.markTaken = async (req, res) => {
  await ReminderLog.create({
    userId: req.user.id,
    medicineId: req.body.medicineId,
    scheduledTime: req.body.time,
    taken: true
  });

  res.json({ message: 'Marked as taken' });
};