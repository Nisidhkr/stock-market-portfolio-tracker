const {
  listStocks,
  findStockBySymbol,
  searchStockList
} = require('../services/stockService');
const { successResponse } = require('../utils/responseFormatter');

const getStocks = async (req, res, next) => {
  try {
    const stocks = await listStocks();
    return successResponse(res, 'Stocks fetched successfully', stocks);
  } catch (error) {
    next(error);
  }
};

const getStockBySymbolController = async (req, res, next) => {
  try {
    const stock = await findStockBySymbol(req.params.symbol);
    return successResponse(res, 'Stock fetched successfully', stock);
  } catch (error) {
    next(error);
  }
};

const searchStocksController = async (req, res, next) => {
  try {
    const q = req.query.q || '';
    const stocks = await searchStockList(q);
    return successResponse(res, 'Stock search results fetched successfully', stocks);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStocks,
  getStockBySymbolController,
  searchStocksController
};