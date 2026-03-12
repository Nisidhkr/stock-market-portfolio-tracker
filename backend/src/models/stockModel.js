const pool = require('../config/db');

const getAllStocks = async () => {
  const query = `SELECT * FROM stocks ORDER BY symbol ASC`;
  const result = await pool.query(query);
  return result.rows;
};

const getStockById = async (id) => {
  const query = `SELECT * FROM stocks WHERE id = $1 LIMIT 1`;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

const getStockBySymbol = async (symbol) => {
  const query = `SELECT * FROM stocks WHERE symbol = $1 LIMIT 1`;
  const result = await pool.query(query, [symbol.toUpperCase()]);
  return result.rows[0];
};

const searchStocks = async (searchTerm) => {
  const query = `
    SELECT *
    FROM stocks
    WHERE symbol ILIKE $1 OR company_name ILIKE $1
    ORDER BY symbol ASC
    LIMIT 20
  `;
  const result = await pool.query(query, [`%${searchTerm}%`]);
  return result.rows;
};

module.exports = {
  getAllStocks,
  getStockById,
  getStockBySymbol,
  searchStocks
};