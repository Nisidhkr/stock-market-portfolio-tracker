const pool = require('../config/db');

const createTransaction = async ({
  portfolioId,
  stockId,
  type,
  quantity,
  price,
  transactionDate
}) => {
  const query = `
    INSERT INTO transactions (portfolio_id, stock_id, type, quantity, price, transaction_date)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
  `;
  const values = [
    portfolioId,
    stockId,
    type,
    quantity,
    price,
    transactionDate || new Date()
  ];
  const result = await pool.query(query, values);
  return result.rows[0];
};

const getTransactionsByPortfolioId = async (portfolioId) => {
  const query = `
    SELECT
      t.*,
      s.symbol,
      s.company_name
    FROM transactions t
    JOIN stocks s ON s.id = t.stock_id
    WHERE t.portfolio_id = $1
    ORDER BY t.transaction_date DESC
  `;
  const result = await pool.query(query, [portfolioId]);
  return result.rows;
};

const getTransactionsByUserId = async (userId) => {
  const query = `
    SELECT
      t.*,
      s.symbol,
      s.company_name,
      p.name AS portfolio_name
    FROM transactions t
    JOIN portfolios p ON p.id = t.portfolio_id
    JOIN stocks s ON s.id = t.stock_id
    WHERE p.user_id = $1
    ORDER BY t.transaction_date DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

const deleteTransactionById = async (id) => {
  const query = `
    DELETE FROM transactions
    WHERE id = $1
    RETURNING *
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  createTransaction,
  getTransactionsByPortfolioId,
  getTransactionsByUserId,
  deleteTransactionById
};