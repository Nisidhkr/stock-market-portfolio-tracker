const {
  createWatchlist,
  getWatchlistsByUserId,
  addStockToWatchlist,
  removeStockFromWatchlist,
  getWatchlistItems
} = require('../models/watchlistModel');
const { successResponse } = require('../utils/responseFormatter');

const createWatchlistController = async (req, res, next) => {
  try {
    const watchlist = await createWatchlist({
      userId: req.user.id,
      name: req.body.name
    });

    return successResponse(res, 'Watchlist created successfully', watchlist, 201);
  } catch (error) {
    next(error);
  }
};

const getUserWatchlistsController = async (req, res, next) => {
  try {
    const watchlists = await getWatchlistsByUserId(req.user.id);

    const enriched = await Promise.all(
      watchlists.map(async (watchlist) => {
        const items = await getWatchlistItems(watchlist.id);
        return { ...watchlist, items };
      })
    );

    return successResponse(res, 'Watchlists fetched successfully', enriched);
  } catch (error) {
    next(error);
  }
};

const addWatchlistItemController = async (req, res, next) => {
  try {
    const item = await addStockToWatchlist({
      watchlistId: Number(req.params.id),
      stockId: Number(req.body.stock_id)
    });

    return successResponse(res, 'Stock added to watchlist', item, 201);
  } catch (error) {
    next(error);
  }
};

const removeWatchlistItemController = async (req, res, next) => {
  try {
    const item = await removeStockFromWatchlist({
      watchlistId: Number(req.params.id),
      stockId: Number(req.params.stockId)
    });

    return successResponse(res, 'Stock removed from watchlist', item);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createWatchlistController,
  getUserWatchlistsController,
  addWatchlistItemController,
  removeWatchlistItemController
};