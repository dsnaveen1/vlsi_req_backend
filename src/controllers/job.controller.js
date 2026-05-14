const { Op } = require('sequelize');
const { Job, Application, Candidate, Recruiter, Company, AtsPipeline } = require('../models');
const { buildPagination } = require('../utils/pagination');
const { successResponse, errorResponse } = require('../utils/response');
const { APPLICATION_STATUS, ATS_STAGE } = require('../utils/constants');

const buildJobWhere = (query = {}) => {
  const where = {};

  if (query.search) {
    const search = `%${query.search}%`;
    where[Op.or] = [
      { title: { [Op.like]: search } },
      { location: { [Op.like]: search } },
      { description: { [Op.like]: search } }
    ];
  }

  if (query.location) {
    where.location = { [Op.like]: `%${query.location}%` };
  }

  if (query.status) {
    where.status = query.status;
  }

  return where;
};

const listJobs = async (req, res, next) => {
  try {
    const where = buildJobWhere(req.query);
    const pagination = buildPagination(req.query);
    const order = [[req.query.sortBy || 'createdAt', req.query.sortOrder === 'ASC' ? 'ASC' : 'DESC']];

    const result = await Job.findAndCountAll({
      where,
      include: [
        { model: Company, as: 'company', required: false },
        { model: Recruiter, as: 'recruiter', required: false }
      ],
      limit: pagination.limit,
      offset: pagination.offset,
      order
    });

    return successResponse(res, 'Jobs fetched successfully', {
      items: result.rows,
      pagination: buildPagination({ ...req.query, total: result.count })
    });
  } catch (error) {
    next(error);
  }
};

const getJobById = async (req, res, next) => {
  try {
    const job = await Job.findByPk(req.params.id, {
      include: [
        { model: Company, as: 'company', required: false },
        { model: Recruiter, as: 'recruiter', required: false },
        { model: Application, as: 'applications', required: false, include: [{ model: Candidate, as: 'candidate', required: false }] }
      ]
    });

    if (!job) {
      return errorResponse(res, 'Job not found', [], 404);
    }

    return successResponse(res, 'Job fetched successfully', job);
  } catch (error) {
    next(error);
  }
};

const createJob = async (req, res, next) => {
  try {
    const job = await Job.create(req.body);
    return successResponse(res, 'Job created successfully', job, 201);
  } catch (error) {
    next(error);
  }
};

const updateJob = async (req, res, next) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) {
      return errorResponse(res, 'Job not found', [], 404);
    }

    await job.update(req.body);
    return successResponse(res, 'Job updated successfully', job);
  } catch (error) {
    next(error);
  }
};

const deleteJob = async (req, res, next) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) {
      return errorResponse(res, 'Job not found', [], 404);
    }

    await job.destroy();
    return successResponse(res, 'Job deleted successfully', { id: Number(req.params.id) });
  } catch (error) {
    next(error);
  }
};

const applyToJob = async (req, res, next) => {
  try {
    const job = await Job.findByPk(req.params.id);
    if (!job) {
      return errorResponse(res, 'Job not found', [], 404);
    }

    const candidateId = req.body.candidateId || req.user?.candidate?.id;
    if (!candidateId) {
      return errorResponse(res, 'Candidate profile required', ['candidateId is required'], 400);
    }

    const existingApplication = await Application.findOne({ where: { candidateId, jobId: job.id } });
    if (existingApplication) {
      return errorResponse(res, 'Application already exists', [], 409);
    }

    const application = await Application.create({
      candidateId,
      jobId: job.id,
      status: APPLICATION_STATUS.APPLIED,
      recruiterFeedback: null
    });

    await AtsPipeline.create({
      candidateId,
      recruiterId: job.recruiterId,
      stage: ATS_STAGE.NEW,
      notes: `Application created for job ${job.id}`
    });

    return successResponse(res, 'Application submitted successfully', application, 201);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listJobs,
  getJobById,
  createJob,
  updateJob,
  deleteJob,
  applyToJob
};
