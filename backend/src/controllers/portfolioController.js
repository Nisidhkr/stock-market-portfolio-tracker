const {
  createUserPortfolio,
  getUserPortfolios,
  getPortfolioDetails
} = require('../services/portfolioService');
const { successResponse } = require('../utils/responseFormatter');

const createPortfolioController = async (req, res, next) => {
  try {
    const portfolio = await createUserPortfolio({
      userId: req.user.id,
      name: req.body.name
    });

    return successResponse(res, 'Portfolio created successfully', portfolio, 201);
  } catch (error) {
    next(error);
  }
};

const getPortfoliosController = async (req, res, next) => {
  try {
    const portfolios = await getUserPortfolios(req.user.id);
    return successResponse(res, 'Portfolios fetched successfully', portfolios);
  } catch (error) {
    next(error);
  }
};

const getPortfolioByIdController = async (req, res, next) => {
  try {
    const data = await getPortfolioDetails(Number(req.params.id), req.user.id);
    return successResponse(res, 'Portfolio details fetched successfully', data);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createPortfolioController,
  getPortfoliosController,
  getPortfolioByIdController
};