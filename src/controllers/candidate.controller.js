const { Op } = require('sequelize');
const { Candidate, User, Resume, Application, Job } = require('../models');
const { buildPagination } = require('../utils/pagination');
const { successResponse, errorResponse } = require('../utils/response');
const { generateAiScore } = require('../services/resumeParser.service');

const buildCandidateWhere = (query = {}) => {
  const where = {};

  if (query.location) {
    where.preferredLocation = { [Op.like]: `%${query.location}%` };
  }

  if (query.skills) {
    const skills = String(query.skills)
      .split(',')
      .map((skill) => skill.trim())
      .filter(Boolean);

    if (skills.length) {
      where.skills = {
        [Op.or]: skills.map((skill) => ({ [Op.like]: `%${skill}%` }))
      };
    }
  }

  if (query.minExperience) {
    where.totalExperience = { [Op.gte]: Number(query.minExperience) };
  }

  return where;
};

const listCandidates = async (req, res, next) => {
  try {
    const where = buildCandidateWhere(req.query);
    const pagination = buildPagination(req.query);

    const result = await Candidate.findAndCountAll({
      where,
      include: [
        { model: User, as: 'user', attributes: ['id', 'fullName', 'email', 'phone', 'role', 'status'] },
        { model: Resume, as: 'resumes', required: false }
      ],
      limit: pagination.limit,
      offset: pagination.offset,
      order: [['updatedAt', 'DESC']]
    });

    return successResponse(res, 'Candidates fetched successfully', {
      items: result.rows,
      pagination: buildPagination({ ...req.query, total: result.count })
    });
  } catch (error) {
    next(error);
  }
};

const getCandidateById = async (req, res, next) => {
  try {
    const candidate = await Candidate.findByPk(req.params.id, {
      include: [
        { model: User, as: 'user', attributes: ['id', 'fullName', 'email', 'phone', 'role', 'status'] },
        { model: Resume, as: 'resumes', required: false },
        { model: Application, as: 'applications', required: false, include: [{ model: Job, as: 'job', required: false }] }
      ]
    });

    if (!candidate) {
      return errorResponse(res, 'Candidate not found', [], 404);
    }

    return successResponse(res, 'Candidate fetched successfully', candidate);
  } catch (error) {
    next(error);
  }
};

const createCandidate = async (req, res, next) => {
  try {
    const candidate = await Candidate.create(req.body);
    return successResponse(res, 'Candidate created successfully', candidate, 201);
  } catch (error) {
    next(error);
  }
};

const updateCandidate = async (req, res, next) => {
  try {
    const candidate = await Candidate.findByPk(req.params.id);
    if (!candidate) {
      return errorResponse(res, 'Candidate not found', [], 404);
    }

    await candidate.update(req.body);
    return successResponse(res, 'Candidate updated successfully', candidate);
  } catch (error) {
    next(error);
  }
};

const deleteCandidate = async (req, res, next) => {
  try {
    const candidate = await Candidate.findByPk(req.params.id);
    if (!candidate) {
      return errorResponse(res, 'Candidate not found', [], 404);
    }

    await candidate.destroy();
    return successResponse(res, 'Candidate deleted successfully', { id: Number(req.params.id) });
  } catch (error) {
    next(error);
  }
};

const updateSkills = async (req, res, next) => {
  try {
    const candidate = await Candidate.findByPk(req.params.id);
    if (!candidate) {
      return errorResponse(res, 'Candidate not found', [], 404);
    }

    const skills = Array.isArray(req.body.skills) ? req.body.skills : [];
    await candidate.update({ skills, aiScore: generateAiScore({ candidate: { ...candidate.get(), skills } }) });
    return successResponse(res, 'Candidate skills updated successfully', candidate);
  } catch (error) {
    next(error);
  }
};

const generateCandidateAiScore = async (req, res, next) => {
  try {
    const candidate = await Candidate.findByPk(req.params.id);
    if (!candidate) {
      return errorResponse(res, 'Candidate not found', [], 404);
    }

    const aiScore = generateAiScore({ candidate: candidate.get({ plain: true }) });
    await candidate.update({ aiScore });
    return successResponse(res, 'AI score generated successfully', { candidateId: candidate.id, aiScore });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listCandidates,
  getCandidateById,
  createCandidate,
  updateCandidate,
  deleteCandidate,
  updateSkills,
  generateCandidateAiScore
};
