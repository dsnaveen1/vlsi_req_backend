const express = require('express');
const aiSearchController = require('../controllers/aiSearch.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.post('/resumes', authMiddleware, roleMiddleware(ROLES.RECRUITER, ROLES.ADMIN), aiSearchController.searchCandidateResumes);

module.exports = router;
