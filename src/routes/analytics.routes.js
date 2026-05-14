const express = require('express');
const analyticsController = require('../controllers/analytics.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/recruiter', authMiddleware, roleMiddleware(ROLES.RECRUITER, ROLES.ADMIN), analyticsController.recruiterAnalytics);

module.exports = router;
