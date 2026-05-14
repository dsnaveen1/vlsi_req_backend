const express = require('express');
const adminController = require('../controllers/admin.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/stats', authMiddleware, roleMiddleware(ROLES.ADMIN), adminController.platformStats);

module.exports = router;
