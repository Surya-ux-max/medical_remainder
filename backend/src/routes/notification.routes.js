const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const c = require('../controllers/notification.controller');

router.use(auth);
router.get('/active', c.getActiveReminders);

module.exports = router;