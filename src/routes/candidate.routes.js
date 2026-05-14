const express = require('express');
const candidateController = require('../controllers/candidate.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const validationMiddleware = require('../middlewares/validation.middleware');
const { candidateCreateValidator, candidateIdParamValidator } = require('../validators/candidate.validator');
const { ROLES } = require('../utils/constants');

const router = express.Router();

router.get('/', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER), candidateController.listCandidates);
router.get('/:id', authMiddleware, candidateIdParamValidator, validationMiddleware, candidateController.getCandidateById);
router.post('/', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER, ROLES.CANDIDATE), candidateCreateValidator, validationMiddleware, candidateController.createCandidate);
router.put('/:id', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER, ROLES.CANDIDATE), candidateIdParamValidator, validationMiddleware, candidateController.updateCandidate);
router.delete('/:id', authMiddleware, roleMiddleware(ROLES.ADMIN), candidateIdParamValidator, validationMiddleware, candidateController.deleteCandidate);
router.patch('/:id/skills', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.CANDIDATE), candidateIdParamValidator, validationMiddleware, candidateController.updateSkills);
router.post('/:id/ai-score', authMiddleware, roleMiddleware(ROLES.ADMIN, ROLES.RECRUITER), candidateIdParamValidator, validationMiddleware, candidateController.generateCandidateAiScore);

module.exports = router;
