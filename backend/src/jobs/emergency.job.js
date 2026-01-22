const cron = require('node-cron');
const { evaluate } = require('../services/emergency.service');
const User = require('../models/User');

console.log('🚨 Starting emergency check job - every 5 minutes');

// Check for emergencies every 5 minutes
cron.schedule('*/5 * * * *', async () => {
  console.log('🔍 Running emergency check for all users');
  
  try {
    const users = await User.find({});
    
    for (const user of users) {
      const emergency = await evaluate(user._id);
      if (emergency) {
        console.log(`🚨 EMERGENCY DETECTED for user ${user.email}`);
      }
    }
  } catch (error) {
    console.error('Emergency check error:', error);
  }
});
