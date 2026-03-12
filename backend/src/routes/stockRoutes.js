const express = require('express');
const router = express.Router();

const {
  getStocks,
  getStockBySymbolController,
  searchStocksController
} = require('../controllers/stockController');

router.get('/', getStocks);
router.get('/search', searchStocksController);
router.get('/:symbol', getStockBySymbolController);

module.exports = router;