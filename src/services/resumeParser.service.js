const tokenize = (value = '') =>
  String(value)
    .toLowerCase()
    .split(/[^a-z0-9+#.-]+/)
    .filter(Boolean);

const parseResumeMetadata = async ({ file, rawText = '', profile = {} } = {}) => {
  const fileNameTokens = file ? tokenize(file.originalname) : [];
  const textTokens = tokenize(rawText);
  const profileSkills = Array.isArray(profile.skills) ? profile.skills : [];
  const uniqueSkills = Array.from(new Set([...fileNameTokens, ...textTokens, ...profileSkills].map((item) => String(item).trim()).filter(Boolean)));

  return {
    skills: uniqueSkills.slice(0, 50),
    projects: profile.projects || [],
    education: profile.education || [],
    certifications: profile.certifications || [],
    tools: profile.tools || [],
    domainExpertise: profile.domainExpertise || [],
    extractedAt: new Date().toISOString()
  };
};

const generateAiScore = ({ candidate = {}, job = null }) => {
  const candidateSkills = new Set((candidate.skills || []).map((skill) => String(skill).toLowerCase()));
  const jobSkills = new Set(((job && job.requiredSkills) || []).map((skill) => String(skill).toLowerCase()));
  const overlap = [...jobSkills].filter((skill) => candidateSkills.has(skill)).length;
  const base = candidate.aiScore ? Number(candidate.aiScore) : 0;
  const score = Math.min(100, base + overlap * 12 + Number(candidate.relevantExperience || 0) * 2);
  return Number(score.toFixed(2));
};

module.exports = {
  parseResumeMetadata,
  generateAiScore
};
