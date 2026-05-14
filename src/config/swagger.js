const swaggerJSDoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'VLSI Semiconductor AI Recruitment Platform API',
      version: '1.0.0',
      description: 'REST API documentation for the recruitment platform backend'
    },
    servers: [{ url: 'http://localhost:5000/api' }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    },
    security: [{ bearerAuth: [] }],
    tags: [
      { name: 'Auth' },
      { name: 'Candidates' },
      { name: 'Recruiters' },
      { name: 'Jobs' },
      { name: 'AI Search' },
      { name: 'Resumes' },
      { name: 'Analytics' },
      { name: 'Admin' }
    ],
    paths: {
      '/auth/register': { post: { tags: ['Auth'], summary: 'Register a user' } },
      '/auth/login': { post: { tags: ['Auth'], summary: 'Login a user' } },
      '/auth/logout': { post: { tags: ['Auth'], summary: 'Logout a user' } },
      '/auth/refresh': { post: { tags: ['Auth'], summary: 'Refresh tokens' } },
      '/auth/forgot-password': { post: { tags: ['Auth'], summary: 'Send password reset email' } },
      '/auth/reset-password': { post: { tags: ['Auth'], summary: 'Reset password' } },
      '/auth/profile': { get: { tags: ['Auth'], summary: 'Get authenticated profile' } },
      '/candidates': { get: { tags: ['Candidates'], summary: 'List candidates' }, post: { tags: ['Candidates'], summary: 'Create candidate' } },
      '/candidates/{id}': { get: { tags: ['Candidates'], summary: 'Get candidate by id' }, put: { tags: ['Candidates'], summary: 'Update candidate' }, delete: { tags: ['Candidates'], summary: 'Delete candidate' } },
      '/candidates/{id}/skills': { patch: { tags: ['Candidates'], summary: 'Update candidate skills' } },
      '/candidates/{id}/ai-score': { post: { tags: ['Candidates'], summary: 'Generate candidate AI score' } },
      '/recruiters': { get: { tags: ['Recruiters'], summary: 'List recruiters' }, post: { tags: ['Recruiters'], summary: 'Create recruiter' } },
      '/recruiters/{id}': { put: { tags: ['Recruiters'], summary: 'Update recruiter' } },
      '/recruiters/dashboard': { get: { tags: ['Recruiters'], summary: 'Recruiter dashboard' } },
      '/jobs': { get: { tags: ['Jobs'], summary: 'List jobs' }, post: { tags: ['Jobs'], summary: 'Create job' } },
      '/jobs/{id}': { get: { tags: ['Jobs'], summary: 'Get job by id' }, put: { tags: ['Jobs'], summary: 'Update job' }, delete: { tags: ['Jobs'], summary: 'Delete job' } },
      '/jobs/{id}/apply': { post: { tags: ['Jobs'], summary: 'Apply to job' } },
      '/ai-search/resumes': { post: { tags: ['AI Search'], summary: 'Search resumes with AI-style ranking' } },
      '/resumes/upload': { post: { tags: ['Resumes'], summary: 'Upload a resume' } },
      '/resumes/candidate/{candidateId}': { get: { tags: ['Resumes'], summary: 'List resumes for a candidate' } },
      '/analytics/recruiter': { get: { tags: ['Analytics'], summary: 'Recruiter analytics' } },
      '/admin/stats': { get: { tags: ['Admin'], summary: 'Platform stats' } }
    }
  },
  apis: []
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = swaggerSpec;
