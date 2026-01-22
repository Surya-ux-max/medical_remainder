const llama = require('../ai/llamaClient');
const { reminderPrompt } = require('../ai/promptTemplates');
const { clean } = require('../ai/aiFormatter');
const User = require('../models/User');

exports.generate = async (medicine) => {
  console.log(`🤖 Generating AI message for ${medicine.name}`);
  
  try {
    const raw = await llama(reminderPrompt(medicine));
    const message = clean(raw);
    console.log(`✨ AI Generated: "${message}"`);
    return message;
  } catch (error) {
    console.error('⚠️ AI generation failed:', error.message);
    const fallback = `Time to take ${medicine.name} (${medicine.dosage}). ${medicine.instructions || 'Take as prescribed.'}`;
    console.log(`🔄 Using fallback: "${fallback}"`);
    return fallback;
  }
};

exports.sendNotification = async (userId, message, medicine) => {
  try {
    const user = await User.findById(userId);
    if (user) {
      console.log(`\n🔔 MEDICINE REMINDER`);
      console.log(`📧 TO: ${user.email}`);
      console.log(`💊 MEDICINE: ${medicine.name} (${medicine.dosage})`);
      console.log(`🤖 AI MESSAGE: ${message}`);
      console.log(`⏰ TIME: ${new Date().toLocaleString()}`);
      console.log(`🚨 CRITICAL: ${medicine.critical ? 'YES' : 'NO'}`);
      console.log('━'.repeat(50));
    }
  } catch (error) {
    console.error('Notification error:', error);
  }
};
