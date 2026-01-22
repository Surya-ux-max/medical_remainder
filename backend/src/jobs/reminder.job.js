const cron = require('node-cron');
const { run } = require('../services/reminderScheduler.service');

console.log('🕐 Starting reminder cron job - checking every minute');

cron.schedule('* * * * *', async () => {
  const now = new Date();
  const time = now.toTimeString().slice(0, 5);
  console.log(`⏰ Checking reminders at ${time}`);
  await run(time);
});
