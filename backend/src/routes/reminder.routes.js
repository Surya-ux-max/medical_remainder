const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const c = require('../controllers/reminder.controller');
const { run } = require('../services/reminderScheduler.service');

router.use(auth);
router.post('/taken', c.markTaken);

// Manual trigger for testing
router.post('/trigger', async (req, res) => {
  const { time } = req.body;
  const testTime = time || new Date().toTimeString().slice(0, 5);
  console.log(`🔧 Manual trigger for time: ${testTime}`);
  await run(testTime);
  res.json({ message: `Triggered reminders for ${testTime}` });
});

module.exports = router;
