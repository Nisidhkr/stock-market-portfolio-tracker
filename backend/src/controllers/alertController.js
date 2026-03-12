const {
  createUserAlert,
  getUserAlerts,
  updateUserAlert,
  removeUserAlert
} = require('../services/alertService');
const { successResponse } = require('../utils/responseFormatter');

const createAlertController = async (req, res, next) => {
  try {
    const alert = await createUserAlert({
      userId: req.user.id,
      stockId: Number(req.body.stock_id),
      targetPrice: Number(req.body.target_price),
      condition: req.body.condition
    });

    return successResponse(res, 'Alert created successfully', alert, 201);
  } catch (error) {
    next(error);
  }
};

const getAlertsController = async (req, res, next) => {
  try {
    const alerts = await getUserAlerts(req.user.id);
    return successResponse(res, 'Alerts fetched successfully', alerts);
  } catch (error) {
    next(error);
  }
};

const updateAlertController = async (req, res, next) => {
  try {
    const alert = await updateUserAlert({
      id: Number(req.params.id),
      targetPrice: Number(req.body.target_price),
      condition: req.body.condition,
      isActive: req.body.is_active
    });

    return successResponse(res, 'Alert updated successfully', alert);
  } catch (error) {
    next(error);
  }
};

const deleteAlertController = async (req, res, next) => {
  try {
    const alert = await removeUserAlert(Number(req.params.id));
    return successResponse(res, 'Alert deleted successfully', alert);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createAlertController,
  getAlertsController,
  updateAlertController,
  deleteAlertController
};