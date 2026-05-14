const { Recruiter, User, Company, Job, Application, SavedSearch } = require('../models');
const { buildPagination } = require('../utils/pagination');
const { successResponse, errorResponse } = require('../utils/response');

const listRecruiters = async (req, res, next) => {
  try {
    const pagination = buildPagination(req.query);
    const result = await Recruiter.findAndCountAll({
      include: [
        { model: User, as: 'user', attributes: ['id', 'fullName', 'email', 'phone', 'role', 'status'] },
        { model: Company, as: 'company', required: false }
      ],
      limit: pagination.limit,
      offset: pagination.offset,
      order: [['updatedAt', 'DESC']]
    });

    return successResponse(res, 'Recruiters fetched successfully', {
      items: result.rows,
      pagination: buildPagination({ ...req.query, total: result.count })
    });
  } catch (error) {
    next(error);
  }
};

const createRecruiter = async (req, res, next) => {
  try {
    const recruiter = await Recruiter.create(req.body);
    return successResponse(res, 'Recruiter created successfully', recruiter, 201);
  } catch (error) {
    next(error);
  }
};

const updateRecruiter = async (req, res, next) => {
  try {
    const recruiter = await Recruiter.findByPk(req.params.id);
    if (!recruiter) {
      return errorResponse(res, 'Recruiter not found', [], 404);
    }

    await recruiter.update(req.body);
    return successResponse(res, 'Recruiter updated successfully', recruiter);
  } catch (error) {
    next(error);
  }
};

const getRecruiterDashboard = async (req, res, next) => {
  try {
    const recruiterId = req.user?.recruiter?.id || req.query.recruiterId || req.params.id;
    if (!recruiterId) {
      return errorResponse(res, 'Recruiter id is required', [], 400);
    }

    const [totalJobs, totalApplications, openJobs] = await Promise.all([
      Job.count({ where: { recruiterId } }),
      Application.count({ include: [{ model: Job, as: 'job', where: { recruiterId } }] }),
      Job.count({ where: { recruiterId, status: 'published' } })
    ]);

    return successResponse(res, 'Recruiter dashboard fetched successfully', {
      recruiterId: Number(recruiterId),
      totalJobs,
      totalApplications,
      openJobs
    });
  } catch (error) {
    next(error);
  }
};

const saveSearch = async (req, res, next) => {
  try {
    const recruiterId = req.user?.recruiter?.id || req.body.recruiterId;
    if (!recruiterId) {
      return errorResponse(res, 'Recruiter id is required', [], 400);
    }

    const search = await SavedSearch.create({
      recruiterId,
      searchQuery: req.body.searchQuery,
      filters: req.body.filters || {}
    });

    return successResponse(res, 'Search saved successfully', search, 201);
  } catch (error) {
    next(error);
  }
};

const listSavedSearches = async (req, res, next) => {
  try {
    const recruiterId = req.user?.recruiter?.id || req.query.recruiterId;
    if (!recruiterId) {
      return errorResponse(res, 'Recruiter id is required', [], 400);
    }

    const searches = await SavedSearch.findAll({ where: { recruiterId }, order: [['createdAt', 'DESC']] });
    return successResponse(res, 'Saved searches fetched successfully', searches);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listRecruiters,
  createRecruiter,
  updateRecruiter,
  getRecruiterDashboard,
  saveSearch,
  listSavedSearches
};
