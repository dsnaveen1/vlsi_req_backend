const { body, param } = require('express-validator');

const jobCreateValidator = [
  body('title').notEmpty().withMessage('Title is required'),
  body('companyId').isInt().withMessage('companyId is required'),
  body('recruiterId').isInt().withMessage('recruiterId is required'),
  body('location').notEmpty().withMessage('Location is required'),
  body('experienceRequired').notEmpty().withMessage('experienceRequired is required'),
  body('ctcMin').optional().isFloat({ min: 0 }),
  body('ctcMax').optional().isFloat({ min: 0 }),
  body('requiredSkills').optional().isArray(),
  body('description').notEmpty().withMessage('Description is required'),
  body('employmentType').notEmpty().withMessage('employmentType is required'),
  body('status').optional().isString(),
  body('aiKeywords').optional().isArray()
];

const jobIdParamValidator = [param('id').isInt().withMessage('Job id must be numeric')];
const applyJobValidator = [param('id').isInt().withMessage('Job id must be numeric')];

module.exports = {
  jobCreateValidator,
  jobIdParamValidator,
  applyJobValidator
};
