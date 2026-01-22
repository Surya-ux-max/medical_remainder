const Medicine = require('../models/Medicine');
const ReminderLog = require('../models/ReminderLog');
const { generate, sendNotification } = require('./notification.service');

exports.run = async (time) => {
  console.log(`🔍 Searching for medicines scheduled at ${time}`);
  
  // Debug: Show all medicines in database
  const allMeds = await Medicine.find({});
  console.log(`📊 Total medicines in database: ${allMeds.length}`);
  
  allMeds.forEach(med => {
    console.log(`📋 Medicine: ${med.name}, Times: [${med.times?.join(', ')}], User: ${med.userId}`);
  });
  
  const meds = await Medicine.find({ times: time });
  console.log(`💊 Found ${meds.length} medicines for ${time}`);

  for (const med of meds) {
    console.log(`🔄 Processing: ${med.name} for user ${med.userId}`);
    
    // Check if reminder already sent today
    const today = new Date();
    const startOfDay = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    
    const existing = await ReminderLog.findOne({
      userId: med.userId,
      medicineId: med._id,
      scheduledTime: time,
      createdAt: { $gte: startOfDay }
    });

    if (!existing) {
      console.log(`🆕 Generating AI reminder for ${med.name}`);
      const msg = await generate(med);
      
      // Send notification
      await sendNotification(med.userId, msg, med);
      
      // Log the reminder
      await ReminderLog.create({
        userId: med.userId,
        medicineId: med._id,
        scheduledTime: time,
        taken: false
      });
      
      console.log(`✅ Reminder sent for ${med.name}`);
    } else {
      console.log(`⏭️ Reminder already sent for ${med.name} today`);
    }
  }
};
