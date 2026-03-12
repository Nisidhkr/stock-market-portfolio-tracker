const { body } = require('express-validator');

const createTransactionValidator = [
  body('portfolio_id').isInt().withMessage('Valid portfolio_id is required'),
  body('stock_id').isInt().withMessage('Valid stock_id is required'),
  body('type')
    .isIn(['BUY', 'SELL'])
    .withMessage('Type must be BUY or SELL'),
  body('quantity').isFloat({ gt: 0 }).withMessage('Quantity must be > 0'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be > 0'),
  body('transaction_date')
    .optional()
    .isISO8601()
    .withMessage('transaction_date must be valid ISO date')
];

module.exports = {
  createTransactionValidator
};