const express = require('express');
const jobController = require('../controllers/job.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validationMiddleware = require('../middlewares/validation.middleware');
const { jobCreateValidator, jobIdParamValidator, applyJobValidator } = require('../validators/job.validator');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/', jobController.listJobs);
router.get('/:id', jobIdParamValidator, validationMiddleware, jobController.getJobById);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER), jobCreateValidator, validationMiddleware, jobController.createJob);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER), jobIdParamValidator, validationMiddleware, jobController.updateJob);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER), jobIdParamValidator, validationMiddleware, jobController.deleteJob);
router.post('/:id/apply', authMiddleware, roleMiddleware(ROLES.CANDIDATE, ROLES.ADMIN), applyJobValidator, validationMiddleware, jobController.applyToJob);

module.exports = router;
