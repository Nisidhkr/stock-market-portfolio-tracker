const { createPortfolio, getPortfoliosByUserId, getPortfolioById } = require('../models/portfolioModel');
const { getTransactionsByPortfolioId } = require('../models/transactionModel');
const { calculateAverageBuyPrice, calculateHoldingQuantity } = require('../utils/helpers');

const createUserPortfolio = async ({ userId, name }) => {
  return createPortfolio({ userId, name });
};

const getUserPortfolios = async (userId) => {
  return getPortfoliosByUserId(userId);
};

const getPortfolioDetails = async (portfolioId, userId) => {
  const portfolio = await getPortfolioById(portfolioId);

  if (!portfolio) {
    const error = new Error('Portfolio not found');
    error.statusCode = 404;
    throw error;
  }

  if (portfolio.user_id !== userId) {
    const error = new Error('Forbidden');
    error.statusCode = 403;
    throw error;
  }

  const transactions = await getTransactionsByPortfolioId(portfolioId);

  const grouped = {};

  for (const tx of transactions) {
    if (!grouped[tx.stock_id]) {
      grouped[tx.stock_id] = {
        stock_id: tx.stock_id,
        symbol: tx.symbol,
        company_name: tx.company_name,
        transactions: []
      };
    }
    grouped[tx.stock_id].transactions.push(tx);
  }

  const holdings = Object.values(grouped).map((item) => {
    const quantity = calculateHoldingQuantity(item.transactions);
    const avgBuyPrice = calculateAverageBuyPrice(item.transactions);

    return {
      stock_id: item.stock_id,
      symbol: item.symbol,
      company_name: item.company_name,
      quantity,
      avgBuyPrice
    };
  }).filter((h) => h.quantity > 0);

  return {
    portfolio,
    holdings,
    transactions
  };
};

module.exports = {
  createUserPortfolio,
  getUserPortfolios,
  getPortfolioDetails
};