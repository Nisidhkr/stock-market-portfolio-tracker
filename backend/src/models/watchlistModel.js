const pool = require('../config/db');

const createWatchlist = async ({ userId, name }) => {
  const query = `
    INSERT INTO watchlists (user_id, name)
    VALUES ($1, $2)
    RETURNING *
  `;
  const result = await pool.query(query, [userId, name]);
  return result.rows[0];
};

const getWatchlistsByUserId = async (userId) => {
  const query = `
    SELECT * FROM watchlists
    WHERE user_id = $1
    ORDER BY created_at DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

const addStockToWatchlist = async ({ watchlistId, stockId }) => {
  const query = `
    INSERT INTO watchlist_items (watchlist_id, stock_id)
    VALUES ($1, $2)
    RETURNING *
  `;
  const result = await pool.query(query, [watchlistId, stockId]);
  return result.rows[0];
};

const removeStockFromWatchlist = async ({ watchlistId, stockId }) => {
  const query = `
    DELETE FROM watchlist_items
    WHERE watchlist_id = $1 AND stock_id = $2
    RETURNING *
  `;
  const result = await pool.query(query, [watchlistId, stockId]);
  return result.rows[0];
};

const getWatchlistItems = async (watchlistId) => {
  const query = `
    SELECT wi.id, wi.watchlist_id, s.id as stock_id, s.symbol, s.company_name, s.exchange, s.sector
    FROM watchlist_items wi
    JOIN stocks s ON s.id = wi.stock_id
    WHERE wi.watchlist_id = $1
    ORDER BY s.symbol ASC
  `;
  const result = await pool.query(query, [watchlistId]);
  return result.rows;
};

module.exports = {
  createWatchlist,
  getWatchlistsByUserId,
  addStockToWatchlist,
  removeStockFromWatchlist,
  getWatchlistItems
};