const { registerUser, loginUser, getProfile } = require('../services/authService');
const { successResponse } = require('../utils/responseFormatter');

const register = async (req, res, next) => {
  try {
    const result = await registerUser(req.body);
    return successResponse(res, 'User registered successfully', result, 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await loginUser(req.body);
    return successResponse(res, 'Login successful', result);
  } catch (error) {
    next(error);
  }
};

const profile = async (req, res, next) => {
  try {
    const user = await getProfile(req.user.id);
    return successResponse(res, 'Profile fetched successfully', user);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  profile
};