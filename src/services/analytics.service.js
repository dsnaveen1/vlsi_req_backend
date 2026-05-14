const { Job, Application, Candidate, Recruiter, Analytics } = require('../models');

const getRecruiterAnalytics = async (recruiterId) => {
  const jobs = await Job.findAll({ where: { recruiterId }, attributes: ['id'] });
  const jobIds = jobs.map((job) => job.id);

  const [jobCount, applications, candidateRows] = await Promise.all([
    Job.count({ where: { recruiterId } }),
    Application.findAll({ where: { jobId: jobIds.length ? jobIds : null } }),
    Candidate.findAll({
      include: [{ model: Application, as: 'applications', required: true, include: [{ model: Job, as: 'job', where: { recruiterId } }] }]
    })
  ]);

  const aiShortlistedCount = applications.filter((application) => application.status === 'AI Shortlisted').length;
  const averageCandidateAiScore = candidateRows.length
    ? candidateRows.reduce((sum, candidate) => sum + Number(candidate.aiScore || 0), 0) / candidateRows.length
    : 0;

  return {
    recruiterId,
    totalJobs: jobCount,
    totalApplications: applications.length,
    aiShortlisted: aiShortlistedCount,
    averageCandidateAiScore: Number(averageCandidateAiScore.toFixed(2))
  };
};

const createMetric = async (payload) => Analytics.create(payload);

module.exports = {
  getRecruiterAnalytics,
  createMetric
};
