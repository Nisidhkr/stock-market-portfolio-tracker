const pool = require('../config/db');

const createAlert = async ({ userId, stockId, targetPrice, condition }) => {
  const query = `
    INSERT INTO alerts (user_id, stock_id, target_price, condition, is_active)
    VALUES ($1, $2, $3, $4, true)
    RETURNING *
  `;
  const result = await pool.query(query, [userId, stockId, targetPrice, condition]);
  return result.rows[0];
};

const getAlertsByUserId = async (userId) => {
  const query = `
    SELECT a.*, s.symbol, s.company_name
    FROM alerts a
    JOIN stocks s ON s.id = a.stock_id
    WHERE a.user_id = $1
    ORDER BY a.created_at DESC
  `;
  const result = await pool.query(query, [userId]);
  return result.rows;
};

const updateAlert = async ({ id, targetPrice, condition, isActive }) => {
  const query = `
    UPDATE alerts
    SET target_price = $1,
        condition = $2,
        is_active = $3,
        updated_at = NOW()
    WHERE id = $4
    RETURNING *
  `;
  const result = await pool.query(query, [targetPrice, condition, isActive, id]);
  return result.rows[0];
};

const deleteAlert = async (id) => {
  const query = `
    DELETE FROM alerts
    WHERE id = $1
    RETURNING *
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  createAlert,
  getAlertsByUserId,
  updateAlert,
  deleteAlert
};