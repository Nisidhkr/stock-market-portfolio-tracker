const { createAlert, getAlertsByUserId, updateAlert, deleteAlert } = require('../models/alertModel');

const createUserAlert = async ({ userId, stockId, targetPrice, condition }) => {
  return createAlert({ userId, stockId, targetPrice, condition });
};

const getUserAlerts = async (userId) => {
  return getAlertsByUserId(userId);
};

const updateUserAlert = async ({ id, targetPrice, condition, isActive }) => {
  const alert = await updateAlert({ id, targetPrice, condition, isActive });

  if (!alert) {
    const error = new Error('Alert not found');
    error.statusCode = 404;
    throw error;
  }

  return alert;
};

const removeUserAlert = async (id) => {
  const alert = await deleteAlert(id);

  if (!alert) {
    const error = new Error('Alert not found');
    error.statusCode = 404;
    throw error;
  }

  return alert;
};

module.exports = {
  createUserAlert,
  getUserAlerts,
  updateUserAlert,
  removeUserAlert
};