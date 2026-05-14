const { getRecruiterAnalytics } = require('../services/analytics.service');
const { successResponse } = require('../utils/response');

const recruiterAnalytics = async (req, res, next) => {
  try {
    const recruiterId = req.user?.recruiter?.id || req.params.id || req.query.recruiterId;
    const data = await getRecruiterAnalytics(recruiterId);
    return successResponse(res, 'Analytics fetched successfully', data);
  } catch (error) {
    next(error);
  }
};

module.exports = { recruiterAnalytics };
