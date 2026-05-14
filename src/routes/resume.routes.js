const express = require('express');
const resumeController = require('../controllers/resume.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const { upload } = require('../middlewares/upload.middleware');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.post('/upload', authMiddleware, roleMiddleware(ROLES.CANDIDATE, ROLES.ADMIN), upload.single('resume'), resumeController.uploadResume);
router.get('/candidate/:candidateId', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER, ROLES.CANDIDATE), resumeController.listCandidateResumes);

module.exports = router;
