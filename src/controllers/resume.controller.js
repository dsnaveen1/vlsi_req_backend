const path = require('path');
const { Candidate, Resume } = require('../models');
const { parseResumeMetadata, generateAiScore } = require('../services/resumeParser.service');
const { successResponse, errorResponse } = require('../utils/response');

const uploadResume = async (req, res, next) => {
  try {
    if (!req.file) {
      return errorResponse(res, 'Resume upload failed', ['Resume file is required'], 400);
    }

    const candidateId = req.body.candidateId || req.user?.candidate?.id;
    if (!candidateId) {
      return errorResponse(res, 'Candidate profile required', ['candidateId is required'], 400);
    }

    const candidate = await Candidate.findByPk(candidateId);
    if (!candidate) {
      return errorResponse(res, 'Candidate not found', [], 404);
    }

    const fileUrl = `/uploads/resumes/${req.file.filename}`;
    const parsedData = await parseResumeMetadata({ file: req.file, profile: candidate.get({ plain: true }) });
    const aiScore = generateAiScore({ candidate: { ...candidate.get({ plain: true }), parsedResumeData: parsedData } });

    const resume = await Resume.create({
      candidateId: candidate.id,
      fileName: req.file.filename,
      originalName: req.file.originalname,
      fileUrl,
      mimeType: req.file.mimetype,
      parsedData
    });

    await candidate.update({
      resumeUrl: fileUrl,
      parsedResumeData: parsedData,
      aiScore,
      skills: parsedData.skills.length ? parsedData.skills : candidate.skills
    });

    return successResponse(res, 'Resume uploaded successfully', {
      resume,
      candidateId: candidate.id,
      aiScore
    }, 201);
  } catch (error) {
    next(error);
  }
};

const listCandidateResumes = async (req, res, next) => {
  try {
    const candidateId = req.params.candidateId || req.user?.candidate?.id;
    const resumes = await Resume.findAll({ where: { candidateId }, order: [['createdAt', 'DESC']] });
    return successResponse(res, 'Resumes fetched successfully', resumes);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadResume,
  listCandidateResumes
};
