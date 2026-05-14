DO $$ BEGIN
  CREATE TYPE role_enum AS ENUM ('candidate', 'recruiter', 'admin');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE user_status_enum AS ENUM ('active', 'inactive', 'suspended');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE company_type_enum AS ENUM ('Product', 'Service', 'Startup');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE job_status_enum AS ENUM ('draft', 'published', 'paused', 'closed');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
  CREATE TYPE application_status_enum AS ENUM ('Applied', 'AI Shortlisted', 'Screening', 'Interview', 'Offer', 'Joined', 'Rejected');
EXCEPTION
  WHEN duplicate_object THEN null;
END $$;

CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  email VARCHAR(191) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role role_enum NOT NULL,
  phone VARCHAR(20),
  status user_status_enum NOT NULL DEFAULT 'active',
  email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  refresh_token TEXT,
  password_reset_token VARCHAR(255),
  password_reset_expires_at TIMESTAMPTZ,
  verification_token VARCHAR(255),
  verification_token_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_users_role_status ON users (role, status);
CREATE INDEX IF NOT EXISTS idx_users_email_verified ON users (email_verified);

CREATE TABLE IF NOT EXISTS companies (
  id BIGSERIAL PRIMARY KEY,
  company_name VARCHAR(191) NOT NULL,
  company_type company_type_enum NOT NULL DEFAULT 'Product',
  website VARCHAR(255),
  location VARCHAR(150),
  logo_url VARCHAR(500),
  about TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_companies_type_location ON companies (company_type, location);

CREATE TABLE IF NOT EXISTS candidates (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  current_company VARCHAR(150),
  designation VARCHAR(150),
  total_experience NUMERIC(4,1) DEFAULT 0,
  relevant_experience NUMERIC(4,1) DEFAULT 0,
  current_ctc NUMERIC(10,2),
  expected_ctc NUMERIC(10,2),
  notice_period VARCHAR(50),
  preferred_location VARCHAR(150),
  skills JSONB,
  education JSONB,
  resume_url VARCHAR(500),
  linkedin_url VARCHAR(255),
  github_url VARCHAR(255),
  portfolio_url VARCHAR(255),
  ai_score NUMERIC(5,2) DEFAULT 0,
  parsed_resume_data JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_candidates_location_experience ON candidates (preferred_location, total_experience);
CREATE INDEX IF NOT EXISTS idx_candidates_ctc_notice ON candidates (expected_ctc, notice_period);

CREATE TABLE IF NOT EXISTS recruiters (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  company_id BIGINT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  designation VARCHAR(150),
  official_email VARCHAR(191),
  subscription_plan VARCHAR(80) DEFAULT 'free',
  trial_status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_recruiters_company ON recruiters (company_id);

CREATE TABLE IF NOT EXISTS jobs (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(191) NOT NULL,
  company_id BIGINT NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  recruiter_id BIGINT NOT NULL REFERENCES recruiters(id) ON DELETE CASCADE,
  location VARCHAR(150) NOT NULL,
  experience_required VARCHAR(50) NOT NULL,
  ctc_min NUMERIC(10,2),
  ctc_max NUMERIC(10,2),
  required_skills JSONB,
  description TEXT NOT NULL,
  employment_type VARCHAR(80) NOT NULL,
  status job_status_enum NOT NULL DEFAULT 'published',
  ai_keywords JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_jobs_company_status ON jobs (company_id, status);
CREATE INDEX IF NOT EXISTS idx_jobs_location_status ON jobs (location, status);

CREATE TABLE IF NOT EXISTS resumes (
  id BIGSERIAL PRIMARY KEY,
  candidate_id BIGINT NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  file_url VARCHAR(500) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  parsed_data JSONB,
  status VARCHAR(50) NOT NULL DEFAULT 'uploaded',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_resumes_candidate_created ON resumes (candidate_id, created_at);

CREATE TABLE IF NOT EXISTS applications (
  id BIGSERIAL PRIMARY KEY,
  candidate_id BIGINT NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
  job_id BIGINT NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  status application_status_enum NOT NULL DEFAULT 'Applied',
  applied_date TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  recruiter_feedback TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_application_candidate_job UNIQUE (candidate_id, job_id)
);
CREATE INDEX IF NOT EXISTS idx_applications_status ON applications (status);

CREATE TABLE IF NOT EXISTS saved_searches (
  id BIGSERIAL PRIMARY KEY,
  recruiter_id BIGINT NOT NULL REFERENCES recruiters(id) ON DELETE CASCADE,
  search_query VARCHAR(255) NOT NULL,
  filters JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_saved_searches_recruiter_created ON saved_searches (recruiter_id, created_at);

CREATE TABLE IF NOT EXISTS ats_pipeline (
  id BIGSERIAL PRIMARY KEY,
  candidate_id BIGINT NOT NULL REFERENCES candidates(id) ON DELETE CASCADE,
  recruiter_id BIGINT NOT NULL REFERENCES recruiters(id) ON DELETE CASCADE,
  stage VARCHAR(100) NOT NULL DEFAULT 'New',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_ats_stage ON ats_pipeline (stage);

CREATE TABLE IF NOT EXISTS analytics (
  id BIGSERIAL PRIMARY KEY,
  recruiter_id BIGINT NOT NULL REFERENCES recruiters(id) ON DELETE CASCADE,
  metric_type VARCHAR(100) NOT NULL,
  metric_value NUMERIC(12,2) NOT NULL DEFAULT 0,
  metadata JSONB,
  tracked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_analytics_recruiter_metric ON analytics (recruiter_id, metric_type);

DO $$
DECLARE
  table_name TEXT;
BEGIN
  FOR table_name IN
    SELECT unnest(ARRAY[
      'users',
      'companies',
      'candidates',
      'recruiters',
      'jobs',
      'resumes',
      'applications',
      'saved_searches',
      'ats_pipeline',
      'analytics'
    ])
  LOOP
    EXECUTE format('DROP TRIGGER IF EXISTS trg_%I_updated_at ON %I', table_name, table_name);
    EXECUTE format('CREATE TRIGGER trg_%I_updated_at BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION set_updated_at()', table_name, table_name);
  END LOOP;
END $$;
