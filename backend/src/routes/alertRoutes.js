const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const {
  createAlertController,
  getAlertsController,
  updateAlertController,
  deleteAlertController
} = require('../controllers/alertController');

router.use(authMiddleware);

router.post('/', createAlertController);
router.get('/', getAlertsController);
router.put('/:id', updateAlertController);
router.delete('/:id', deleteAlertController);

module.exports = router;