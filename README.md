# VLSI Semiconductor AI Recruitment Platform Backend

Production-grade Node.js backend for a SaaS-style VLSI recruitment platform with JWT auth, role-based access, AI-ready resume search, ATS pipeline support, and Sequelize/PostgreSQL persistence.

## Stack
- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- JWT authentication
- bcrypt
- multer
- dotenv
- cors
- helmet
- express-validator
- Winston
- Nodemailer
- Swagger/OpenAPI

## Setup
1. Install dependencies.
2. Create the PostgreSQL database `vlsi_recruits`.
3. Configure `.env`.
4. Run the backend with `npm run dev`.

## Environment Variables
See `.env` for the required values:
- `PORT`
- `DB_HOST`
- `DB_PORT`
- `DB_NAME`
- `DB_USER`
- `DB_PASSWORD`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `JWT_EXPIRES_IN`
- `JWT_REFRESH_EXPIRES_IN`
- `EMAIL_USER`
- `EMAIL_PASS`

## Folder Structure
- `src/config` database, environment, logger, Swagger setup
- `src/controllers` REST controllers
- `src/models` Sequelize models and associations
- `src/routes` API routes
- `src/services` business logic layer
- `src/middlewares` auth, validation, upload, and error handling
- `src/validators` request validation rules
- `src/utils` shared helpers
- `src/uploads/resumes` file upload storage

## Core APIs
- Auth: register, login, logout, refresh, forgot/reset password, profile
- Candidates: CRUD, resume upload, profile updates
- Recruiters: CRUD, dashboard
- Jobs: CRUD, apply, filtering, search, pagination
- AI Search: ranked resume search
- Analytics: recruiter insights
- Admin: platform operations

## Database Design
A SQL schema is available in `database/schema.sql`.

## Swagger
API docs are available at `/api-docs` after the server starts.

## Production Notes
- Add migrations for controlled schema evolution.
- Configure Redis for refresh-token/session caching if required.
- Use a private object store for resumes in production instead of local disk.
- Set `NODE_ENV=production` and use strong secrets in deployed environments.
