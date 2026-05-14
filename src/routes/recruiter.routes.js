const express = require('express');
const recruiterController = require('../controllers/recruiter.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validationMiddleware = require('../middlewares/validation.middleware');
const { recruiterCreateValidator, recruiterIdParamValidator } = require('../validators/recruiter.validator');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMIN), recruiterController.listRecruiters);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMIN), recruiterCreateValidator, validationMiddleware, recruiterController.createRecruiter);
router.get('/dashboard', authMiddleware, roleMiddleware(ROLES.RECRUITER, ROLES.ADMIN), recruiterController.getRecruiterDashboard);
router.get('/saved-searches', authMiddleware, roleMiddleware(ROLES.RECRUITER, ROLES.ADMIN), recruiterController.listSavedSearches);
router.post('/saved-searches', authMiddleware, roleMiddleware(ROLES.RECRUITER, ROLES.ADMIN), recruiterController.saveSearch);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER), recruiterIdParamValidator, validationMiddleware, recruiterController.updateRecruiter);

module.exports = router;
