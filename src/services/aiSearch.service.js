const { Op } = require('sequelize');
const { Candidate, User, Resume, Recruiter, Company } = require('../models');

const parseQuery = (query = '') => {
  const normalized = String(query).toLowerCase();
  const yearsMatch = normalized.match(/(\d+(?:\.\d+)?)\s*years?/);
  const ctcMatch = normalized.match(/(?:below|under|less than)\s*(\d+(?:\.\d+)?)\s*lpa/);
  const locationMatch = normalized.match(/(?:in|at)\s+([a-z\s]+)/);
  const noticeMatch = normalized.match(/(immediate joiner|immediate|\d+\s*days?)/);

  return {
    skills: normalized.split(/[,/]|\band\b/).map((item) => item.trim()).filter(Boolean),
    location: locationMatch ? locationMatch[1].trim() : null,
    experience: yearsMatch ? Number(yearsMatch[1]) : null,
    ctcMax: ctcMatch ? Number(ctcMatch[1]) : null,
    noticePeriod: noticeMatch ? noticeMatch[1].trim() : null
  };
};

const scoreCandidate = (candidate, filters) => {
  let score = Number(candidate.aiScore || 0);
  const skills = new Set((candidate.skills || []).map((skill) => String(skill).toLowerCase()));
  const resumeSkills = new Set(((candidate.parsedResumeData || {}).skills || []).map((skill) => String(skill).toLowerCase()));
  const allSkills = new Set([...skills, ...resumeSkills]);

  filters.skills.forEach((skill) => {
    const normalized = skill.toLowerCase();
    if ([...allSkills].some((candidateSkill) => candidateSkill.includes(normalized) || normalized.includes(candidateSkill))) {
      score += 15;
    }
  });

  if (filters.location && String(candidate.preferredLocation || '').toLowerCase().includes(filters.location)) {
    score += 12;
  }

  if (filters.noticePeriod && String(candidate.noticePeriod || '').toLowerCase().includes(filters.noticePeriod)) {
    score += 10;
  }

  if (filters.experience !== null) {
    const experience = Number(candidate.totalExperience || 0);
    const gap = Math.abs(experience - filters.experience);
    score += Math.max(0, 10 - gap * 2);
  }

  if (filters.ctcMax !== null && candidate.expectedCTC !== null && candidate.expectedCTC !== undefined) {
    const expected = Number(candidate.expectedCTC);
    if (expected <= filters.ctcMax) {
      score += 12;
    }
  }

  return Number(Math.min(score, 100).toFixed(2));
};

const searchResumes = async ({ query = '', filters = {}, limit = 50 } = {}) => {
  const parsedFilters = { ...parseQuery(query), ...filters };
  const candidates = await Candidate.findAll({
    include: [
      { model: User, as: 'user', attributes: ['id', 'fullName', 'email', 'phone', 'status'] },
      { model: Resume, as: 'resumes', required: false }
    ]
  });

  const ranked = candidates.map((candidate) => {
    const plainCandidate = candidate.get({ plain: true });
    plainCandidate.matchScore = scoreCandidate(plainCandidate, parsedFilters);
    return plainCandidate;
  });

  ranked.sort((first, second) => second.matchScore - first.matchScore);

  return ranked.slice(0, Math.max(Number(limit) || 50, 1));
};

module.exports = {
  parseQuery,
  scoreCandidate,
  searchResumes
};
