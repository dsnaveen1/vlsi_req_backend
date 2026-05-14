const authService = require('../services/auth.service');
const { successResponse } = require('../utils/response');
const logger = require('../config/logger');

const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    logger.info('Auth register: %s (%s)', result.user.fullName, result.user.email);
    return successResponse(res, 'User registered successfully', result, 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    logger.info('Auth login: %s (%s)', result.user.fullName, result.user.email);
    return successResponse(res, 'Login successful', result);
  } catch (error) {
    next(error);
  }
};

const logout = async (req, res, next) => {
  try {
    const result = await authService.logout({ user: req.user });
    logger.info('Auth logout: %s (%s)', req.user.fullName, req.user.email);
    return successResponse(res, 'Logout successful', result);
  } catch (error) {
    next(error);
  }
};

const refresh = async (req, res, next) => {
  try {
    const result = await authService.refresh(req.body);
    logger.info('Auth token refresh requested');
    return successResponse(res, 'Token refreshed successfully', result);
  } catch (error) {
    next(error);
  }
};

const forgotPassword = async (req, res, next) => {
  try {
    const result = await authService.forgotPassword(req.body);
    logger.info('Auth forgot-password: %s', req.body.email);
    return successResponse(res, 'Password reset email sent', result);
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const result = await authService.resetPassword(req.body);
    logger.info('Auth reset-password completed');
    return successResponse(res, 'Password reset successfully', result);
  } catch (error) {
    next(error);
  }
};

const profile = async (req, res, next) => {
  try {
    logger.info('Auth profile fetched: %s (%s)', req.user.fullName, req.user.email);
    return successResponse(res, 'Profile fetched successfully', { user: req.user });
  } catch (error) {
    next(error);
  }
};

const verifyEmail = async (req, res, next) => {
  try {
    const result = await authService.verifyEmail(req.body);
    logger.info('Auth email verified');
    return successResponse(res, 'Email verified successfully', result);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  logout,
  refresh,
  forgotPassword,
  resetPassword,
  profile,
  verifyEmail
};
