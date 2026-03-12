const pool = require('../config/db');

const createUser = async ({ name, email, passwordHash }) => {
  const query = `
    INSERT INTO users (name, email, password_hash)
    VALUES ($1, $2, $3)
    RETURNING id, name, email, created_at
  `;
  const values = [name, email, passwordHash];
  const result = await pool.query(query, values);
  return result.rows[0];
};

const getUserByEmail = async (email) => {
  const query = `SELECT * FROM users WHERE email = $1 LIMIT 1`;
  const result = await pool.query(query, [email]);
  return result.rows[0];
};

const getUserById = async (id) => {
  const query = `
    SELECT id, name, email, created_at, updated_at
    FROM users
    WHERE id = $1
    LIMIT 1
  `;
  const result = await pool.query(query, [id]);
  return result.rows[0];
};

module.exports = {
  createUser,
  getUserByEmail,
  getUserById
};