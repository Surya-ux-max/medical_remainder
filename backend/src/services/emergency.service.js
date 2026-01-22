const ReminderLog = require('../models/ReminderLog');
const EmergencyLog = require('../models/EmergencyLog');
const Medicine = require('../models/Medicine');

exports.evaluate = async (userId) => {
  console.log(`🚨 Checking emergency status for user ${userId}`);
  
  // Get today's date range
  const today = new Date();
  const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const currentTime = today.toTimeString().slice(0, 5);
  
  // Find critical medicines that should have been taken by now
  const criticalMeds = await Medicine.find({ 
    userId, 
    critical: true 
  });
  
  let missedCritical = 0;
  
  for (const med of criticalMeds) {
    for (const time of med.times || []) {
      if (time < currentTime) {
        // Check if this dose was taken
        const taken = await ReminderLog.findOne({
          userId,
          medicineId: med._id,
          scheduledTime: time,
          taken: true,
          createdAt: { $gte: startOfDay }
        });
        
        if (!taken) {
          missedCritical++;
          console.log(`⚠️ Missed critical: ${med.name} at ${time}`);
        }
      }
    }
  }
  
  console.log(`📈 Missed critical medications: ${missedCritical}`);
  
  if (missedCritical >= 1) {
    // Log emergency
    const existingEmergency = await EmergencyLog.findOne({
      userId,
      createdAt: { $gte: startOfDay }
    });
    
    if (!existingEmergency) {
      await EmergencyLog.create({
        userId,
        reason: `Missed ${missedCritical} critical medication(s) today`
      });
      console.log(`🚨 EMERGENCY LOGGED for user ${userId}`);
    }
    
    return true;
  }
  
  return false;
};
