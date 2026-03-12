const { body } = require('express-validator');

const createPortfolioValidator = [
  body('name').trim().notEmpty().withMessage('Portfolio name is required')
];

module.exports = {
  createPortfolioValidator
};