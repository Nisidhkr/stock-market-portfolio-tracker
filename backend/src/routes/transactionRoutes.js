const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');
const { createTransactionValidator } = require('../validators/transactionValidator');
const {
  createTransactionController,
  getTransactionsController,
  deleteTransactionController
} = require('../controllers/transactionController');

router.use(authMiddleware);

router.post('/', createTransactionValidator, validateMiddleware, createTransactionController);
router.get('/', getTransactionsController);
router.delete('/:id', deleteTransactionController);

module.exports = router;