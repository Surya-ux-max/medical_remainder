const router = require('express').Router();
const auth = require('../middlewares/auth.middleware');
const ctrl = require('../controllers/medicine.controller');

router.use(auth);
router.post('/', ctrl.addMedicine);
router.get('/', ctrl.getMedicines);
router.delete('/:id', ctrl.deleteMedicine);

module.exports = router;
