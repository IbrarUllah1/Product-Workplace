-- Database initialization script
-- This script is automatically run when the PostgreSQL container starts

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE ai_audit_db TO audit_user;

-- Additional setup can be added here
