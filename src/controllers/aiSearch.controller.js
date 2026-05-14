const { searchResumes } = require('../services/aiSearch.service');
const { successResponse } = require('../utils/response');

const searchCandidateResumes = async (req, res, next) => {
  try {
    const results = await searchResumes({
      query: req.body.query,
      filters: req.body.filters,
      limit: req.body.limit || 50
    });

    return successResponse(res, 'AI resume search completed successfully', {
      query: req.body.query,
      results
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { searchCandidateResumes };
