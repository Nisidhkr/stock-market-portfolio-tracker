const pool = require('../config/db');

const createPortfolio = async ({ userId, name }) => {
  const query = `
    INSERT INTO portfolios (user_id, name)
    VALUES ($1, $2)
    RETURNING *
  `;
  const result = await pool.query(query, [userId, name]);
  return result.rows[0];
};

const getPortfoliosByUserId = async (userId) => {
  const query = `
    SELECT * FROM portfolios
    WHERE user_id = $1
    ORDER BY created_at DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

const getPortfolioById = async (id) => {
  const query = `
    SELECT * FROM portfolios
    WHERE id = $1
    LIMIT 1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  createPortfolio,
  getPortfoliosByUserId,
  getPortfolioById
};