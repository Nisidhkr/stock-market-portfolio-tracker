const {
  createTransaction,
  getTransactionsByUserId,
  deleteTransactionById
} = require('../models/transactionModel');
const { getPortfolioById } = require('../models/portfolioModel');
const { successResponse } = require('../utils/responseFormatter');

const createTransactionController = async (req, res, next) => {
  try {
    const portfolio = await getPortfolioById(Number(req.body.portfolio_id));

    if (!portfolio) {
      const error = new Error('Portfolio not found');
      error.statusCode = 404;
      throw error;
    }

    if (portfolio.user_id !== req.user.id) {
      const error = new Error('Forbidden');
      error.statusCode = 403;
      throw error;
    }

    const transaction = await createTransaction({
      portfolioId: Number(req.body.portfolio_id),
      stockId: Number(req.body.stock_id),
      type: req.body.type,
      quantity: Number(req.body.quantity),
      price: Number(req.body.price),
      transactionDate: req.body.transaction_date
    });

    return successResponse(res, 'Transaction created successfully', transaction, 201);
  } catch (error) {
    next(error);
  }
};

const getTransactionsController = async (req, res, next) => {
  try {
    const transactions = await getTransactionsByUserId(req.user.id);
    return successResponse(res, 'Transactions fetched successfully', transactions);
  } catch (error) {
    next(error);
  }
};

const deleteTransactionController = async (req, res, next) => {
  try {
    const transaction = await deleteTransactionById(Number(req.params.id));
    return successResponse(res, 'Transaction deleted successfully', transaction);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTransactionController,
  getTransactionsController,
  deleteTransactionController
};