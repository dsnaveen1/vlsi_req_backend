const { body, param } = require('express-validator');

const recruiterCreateValidator = [
  body('userId').optional().isInt().withMessage('userId must be numeric'),
  body('companyId').optional().isInt().withMessage('companyId must be numeric'),
  body('designation').optional().isString(),
  body('officialEmail').optional().isEmail().withMessage('officialEmail must be valid'),
  body('subscriptionPlan').optional().isString(),
  body('trialStatus').optional().isString()
];

const recruiterIdParamValidator = [param('id').isInt().withMessage('Recruiter id must be numeric')];

module.exports = {
  recruiterCreateValidator,
  recruiterIdParamValidator
};
