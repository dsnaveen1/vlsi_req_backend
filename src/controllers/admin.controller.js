const { User, Candidate, Recruiter, Company, Job, Application } = require('../models');
const { successResponse } = require('../utils/response');

const platformStats = async (req, res, next) => {
  try {
    const [totalUsers, totalCandidates, totalRecruiters, totalCompanies, totalJobs, totalApplications] = await Promise.all([
      User.count(),
      Candidate.count(),
      Recruiter.count(),
      Company.count(),
      Job.count(),
      Application.count()
    ]);

    return successResponse(res, 'Platform stats fetched successfully', {
      totalUsers,
      totalCandidates,
      totalRecruiters,
      totalCompanies,
      totalJobs,
      totalApplications
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { platformStats };
