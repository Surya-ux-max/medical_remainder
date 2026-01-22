const ReminderLog = require('../models/ReminderLog');
const Medicine = require('../models/Medicine');
const { generate } = require('../services/notification.service');

exports.getActiveReminders = async (req, res) => {
  const now = new Date();
  const currentTime = now.toTimeString().slice(0, 5);
  const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  
  // Find medicines scheduled for current time
  const medicines = await Medicine.find({ 
    userId: req.user.id,
    times: currentTime 
  });
  
  const activeReminders = [];
  
  for (const med of medicines) {
    // Check if not taken yet today
    const taken = await ReminderLog.findOne({
      userId: req.user.id,
      medicineId: med._id,
      scheduledTime: currentTime,
      taken: true,
      createdAt: { $gte: startOfDay }
    });
    
    if (!taken) {
      const aiMessage = await generate(med);
      activeReminders.push({
        id: med._id,
        medicine: med.name,
        dosage: med.dosage,
        instructions: med.instructions,
        critical: med.critical,
        time: currentTime,
        aiMessage
      });
    }
  }
  
  res.json({ reminders: activeReminders });
};