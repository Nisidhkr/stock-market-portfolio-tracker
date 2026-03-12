const {
  getAllStocks,
  getStockById,
  getStockBySymbol,
  searchStocks
} = require('../models/stockModel');

const listStocks = async () => {
  return getAllStocks();
};

const findStockBySymbol = async (symbol) => {
  const stock = await getStockBySymbol(symbol);

  if (!stock) {
    const error = new Error('Stock not found');
    error.statusCode = 404;
    throw error;
  }

  return stock;
};

const findStockById = async (id) => {
  const stock = await getStockById(id);

  if (!stock) {
    const error = new Error('Stock not found');
    error.statusCode = 404;
    throw error;
  }

  return stock;
};

const searchStockList = async (query) => {
  return searchStocks(query);
};

module.exports = {
  listStocks,
  findStockBySymbol,
  findStockById,
  searchStockList
};