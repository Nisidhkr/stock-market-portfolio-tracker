const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/authMiddleware');
const validateMiddleware = require('../middlewares/validateMiddleware');
const { createPortfolioValidator } = require('../validators/portfolioValidator');
const {
  createPortfolioController,
  getPortfoliosController,
  getPortfolioByIdController
} = require('../controllers/portfolioController');

router.use(authMiddleware);

router.post('/', createPortfolioValidator, validateMiddleware, createPortfolioController);
router.get('/', getPortfoliosController);
router.get('/:id', getPortfolioByIdController);

module.exports = router;