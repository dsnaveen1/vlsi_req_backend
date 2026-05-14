const { verifyAccessToken } = require('../utils/jwt');
const { errorResponse } = require('../utils/response');
const { User, Candidate, Recruiter } = require('../models');

const authMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

  if (!token) {
    return errorResponse(res, 'Authentication required', ['Missing bearer token'], 401);
  }

  try {
    const decoded = verifyAccessToken(token);
    const user = await User.findByPk(decoded.id, {
      attributes: { exclude: ['password'] },
      include: [
        { model: Candidate, as: 'candidate' },
        { model: Recruiter, as: 'recruiter' }
      ]
    });

    if (!user) {
      return errorResponse(res, 'Unauthorized', ['User not found'], 401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = authMiddleware;
