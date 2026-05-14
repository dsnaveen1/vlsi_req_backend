const User = require('./user.model');
const Candidate = require('./candidate.model');
const Recruiter = require('./recruiter.model');
const Company = require('./company.model');
const Job = require('./job.model');
const Resume = require('./resume.model');
const Application = require('./application.model');
const SavedSearch = require('./savedSearch.model');
const AtsPipeline = require('./atsPipeline.model');
const Analytics = require('./analytics.model');

User.hasOne(Candidate, { foreignKey: 'userId', as: 'candidate', onDelete: 'CASCADE' });
Candidate.belongsTo(User, { foreignKey: 'userId', as: 'user' });

User.hasOne(Recruiter, { foreignKey: 'userId', as: 'recruiter', onDelete: 'CASCADE' });
Recruiter.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Company.hasMany(Recruiter, { foreignKey: 'companyId', as: 'recruiters' });
Recruiter.belongsTo(Company, { foreignKey: 'companyId', as: 'company' });

Company.hasMany(Job, { foreignKey: 'companyId', as: 'jobs' });
Job.belongsTo(Company, { foreignKey: 'companyId', as: 'company' });

Recruiter.hasMany(Job, { foreignKey: 'recruiterId', as: 'jobs' });
Job.belongsTo(Recruiter, { foreignKey: 'recruiterId', as: 'recruiter' });

Candidate.hasMany(Application, { foreignKey: 'candidateId', as: 'applications' });
Application.belongsTo(Candidate, { foreignKey: 'candidateId', as: 'candidate' });

Job.hasMany(Application, { foreignKey: 'jobId', as: 'applications' });
Application.belongsTo(Job, { foreignKey: 'jobId', as: 'job' });

Candidate.hasMany(Resume, { foreignKey: 'candidateId', as: 'resumes' });
Resume.belongsTo(Candidate, { foreignKey: 'candidateId', as: 'candidate' });

Recruiter.hasMany(SavedSearch, { foreignKey: 'recruiterId', as: 'savedSearches' });
SavedSearch.belongsTo(Recruiter, { foreignKey: 'recruiterId', as: 'recruiter' });

Candidate.hasMany(AtsPipeline, { foreignKey: 'candidateId', as: 'atsRecords' });
AtsPipeline.belongsTo(Candidate, { foreignKey: 'candidateId', as: 'candidate' });

Recruiter.hasMany(AtsPipeline, { foreignKey: 'recruiterId', as: 'atsRecords' });
AtsPipeline.belongsTo(Recruiter, { foreignKey: 'recruiterId', as: 'recruiter' });

Recruiter.hasMany(Analytics, { foreignKey: 'recruiterId', as: 'analytics' });
Analytics.belongsTo(Recruiter, { foreignKey: 'recruiterId', as: 'recruiter' });

module.exports = {
  User,
  Candidate,
  Recruiter,
  Company,
  Job,
  Resume,
  Application,
  SavedSearch,
  AtsPipeline,
  Analytics
};
