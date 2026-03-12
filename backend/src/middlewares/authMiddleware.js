const { verifyToken } = require('../utils/jwt');
const { errorResponse } = require('../utils/responseFormatter');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return errorResponse(res, 'Unauthorized: Token missing', 401);
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    return errorResponse(res, 'Unauthorized: Invalid or expired token', 401);
  }
};

module.exports = authMiddleware;