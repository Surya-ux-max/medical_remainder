const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const c = require('../controllers/emergency.controller');

router.use(auth);
router.get('/check', c.check);

module.exports = router;
