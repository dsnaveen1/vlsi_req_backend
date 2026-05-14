const { body, param } = require('express-validator');

const candidateCreateValidator = [
  body('userId').optional().isInt().withMessage('userId must be numeric'),
  body('currentCompany').optional().isString(),
  body('designation').optional().isString(),
  body('totalExperience').optional().isFloat({ min: 0 }).withMessage('totalExperience must be a valid number'),
  body('relevantExperience').optional().isFloat({ min: 0 }).withMessage('relevantExperience must be a valid number'),
  body('currentCTC').optional().isFloat({ min: 0 }).withMessage('currentCTC must be a valid number'),
  body('expectedCTC').optional().isFloat({ min: 0 }).withMessage('expectedCTC must be a valid number'),
  body('noticePeriod').optional().isString(),
  body('preferredLocation').optional().isString(),
  body('skills').optional().isArray().withMessage('skills must be an array'),
  body('education').optional().isArray().withMessage('education must be an array'),
  body('linkedinUrl').optional().isURL(),
  body('githubUrl').optional().isURL(),
  body('portfolioUrl').optional().isURL()
];

const candidateIdParamValidator = [param('id').isInt().withMessage('Candidate id must be numeric')];

module.exports = {
  candidateCreateValidator,
  candidateIdParamValidator
};
